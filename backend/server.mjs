import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import https from 'node:https';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  generateInviteToken,
  hashPassword,
  hashToken,
  signJwt,
  verifyJwt,
  verifyPassword,
} from './auth.mjs';
import { db } from './db.mjs';
import { seedDatabase } from './seed.mjs';

seedDatabase();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const UPLOADS_DIR = path.join(__dirname, '..', 'public', 'images', 'uploads');
const DIST_DIR = path.join(__dirname, '..', 'dist');
const DIST_INDEX = path.join(DIST_DIR, 'index.html');
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const STATIC_MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
};

function serveDistFile(res, filePath, isIndex = false) {
  const ext = path.extname(filePath).toLowerCase();
  const mime = STATIC_MIME[ext] || 'application/octet-stream';
  const cacheControl =
    isIndex || filePath.endsWith('sw.js') || filePath.endsWith('registerSW.js')
      ? 'no-cache'
      : filePath.includes(`${path.sep}assets${path.sep}`)
        ? 'public, max-age=31536000, immutable'
        : 'public, max-age=86400';
  res.writeHead(200, {
    'Content-Type': mime,
    'Cache-Control': cacheControl,
  });
  return fs.createReadStream(filePath).pipe(res);
}

// Zero-dep .env loader for backend/.env (e.g. GEMINI_API_KEY, GEMINI_MODEL)
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq <= 0) continue;
    const k = trimmed.slice(0, eq).trim();
    const v = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
    if (!(k in process.env)) process.env[k] = v;
  }
}

const PORT = Number(process.env.PORT || 4000);
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
const APP_URL = (process.env.APP_URL || 'http://localhost:5173').replace(/\/+$/, '');

/* -------------------- TTS MP3 CACHE (90-DAY / 1 GB AUTO CLEANUP) -------------------- */
const TTS_CACHE_DIR = path.join(__dirname, 'data', 'tts-cache');
const TTS_MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000;
const TTS_MAX_BYTES = 1024 * 1024 * 1024;
fs.mkdirSync(TTS_CACHE_DIR, { recursive: true });

function cleanupTtsCache() {
  try {
    const now = Date.now();
    const entries = fs
      .readdirSync(TTS_CACHE_DIR)
      .filter((f) => f.endsWith('.mp3'))
      .map((name) => {
        const full = path.join(TTS_CACHE_DIR, name);
        const st = fs.statSync(full);
        return { full, size: st.size, mtimeMs: st.mtimeMs };
      });

    let remaining = [];
    let totalBytes = 0;
    for (const item of entries) {
      if (now - item.mtimeMs > TTS_MAX_AGE_MS) {
        fs.unlinkSync(item.full);
      } else {
        remaining.push(item);
        totalBytes += item.size;
      }
    }
    if (totalBytes > TTS_MAX_BYTES) {
      remaining.sort((a, b) => a.mtimeMs - b.mtimeMs);
      for (const item of remaining) {
        if (totalBytes <= TTS_MAX_BYTES) break;
        fs.unlinkSync(item.full);
        totalBytes -= item.size;
      }
    }
  } catch (err) {
    console.warn('[tts-cache cleanup]', err instanceof Error ? err.message : err);
  }
}

cleanupTtsCache();
setInterval(cleanupTtsCache, 24 * 60 * 60 * 1000).unref();

function fetchOfficialGoogleTts(lang, text, apiKey) {
  return new Promise((resolve, reject) => {
    const languageCode = lang.startsWith('hi')
      ? 'hi-IN'
      : lang.startsWith('ml')
        ? 'ml-IN'
        : 'en-IN';
    const body = JSON.stringify({
      input: { text: text.slice(0, 4500) },
      voice: { languageCode, ssmlGender: 'FEMALE' },
      audioConfig: { audioEncoding: 'MP3', speakingRate: 0.92 },
    });
    const req = https.request(
      `https://texttospeech.googleapis.com/v1/text:synthesize?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(body),
        },
        timeout: 15000,
      },
      (upRes) => {
        const chunks = [];
        upRes.on('data', (c) => chunks.push(c));
        upRes.on('end', () => {
          if ((upRes.statusCode || 500) >= 400) {
            return reject(new Error(`Google Cloud TTS HTTP ${upRes.statusCode}`));
          }
          try {
            const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
            if (!parsed.audioContent) return reject(new Error('Missing audioContent'));
            resolve(Buffer.from(parsed.audioContent, 'base64'));
          } catch (e) {
            reject(e);
          }
        });
      }
    );
    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Google Cloud TTS timeout'));
    });
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

function fetchFreeGoogleTts(lang, text) {
  return new Promise((resolve, reject) => {
    const targetUrl =
      `https://translate.google.com/translate_tts?ie=UTF-8&tl=${encodeURIComponent(lang)}` +
      `&client=tw-ob&ttsspeed=0.92&q=${encodeURIComponent(text.slice(0, 190))}`;
    const req = https.get(
      targetUrl,
      { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 12000 },
      (upRes) => {
        if ((upRes.statusCode || 500) >= 400) {
          upRes.resume();
          return reject(new Error(`TTS upstream HTTP ${upRes.statusCode}`));
        }
        const chunks = [];
        upRes.on('data', (c) => chunks.push(c));
        upRes.on('end', () => resolve(Buffer.concat(chunks)));
      }
    );
    req.on('timeout', () => {
      req.destroy();
      reject(new Error('TTS timeout'));
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': process.env.CORS_ORIGIN || '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, PUT, DELETE, OPTIONS',
  });
  res.end(body);
}

async function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 18 * 1024 * 1024) {
        reject(new Error('Payload too large (max 18MB)'));
      }
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function getSetting(key, fallback = '') {
  const row = db.prepare(`SELECT value FROM app_settings WHERE key = ?`).get(key);
  return row ? row.value : fallback;
}

function logAudit(actorId, action, entityType, entityId, metadata = {}) {
  db.prepare(
    `INSERT INTO audit_logs (id, actor_id, action, entity_type, entity_id, metadata_json)
     VALUES (?, ?, ?, ?, ?, ?)`
  ).run(
    crypto.randomUUID(),
    actorId || null,
    action,
    entityType,
    entityId ? String(entityId) : null,
    JSON.stringify(metadata)
  );
}

function createNotification({ userId = null, email = null, title, body, type = 'info' }) {
  db.prepare(
    `INSERT INTO notifications (id, user_id, recipient_email, title, body, notification_type)
     VALUES (?, ?, ?, ?, ?, ?)`
  ).run(crypto.randomUUID(), userId, email, title, body, type);
}

function formatUser(row) {
  if (!row) return null;
  let classLevel = 4;
  let className = null;
  if (row.class_id) {
    const cls = db
      .prepare(`SELECT level, name, section FROM classes WHERE id = ?`)
      .get(row.class_id);
    if (cls) {
      classLevel = cls.level;
      className = `${cls.name} ${cls.section}`;
    }
  }
  return {
    id: row.id,
    fullName: row.full_name,
    email: row.email,
    role: row.role,
    status: row.status,
    avatarEmoji: row.avatar_emoji,
    classId: row.class_id,
    classLevel,
    className,
    points: row.points,
    streak: row.streak,
    challengesWon: row.challenges_won,
    mustSetPassword: Boolean(row.must_set_password),
    createdAt: row.created_at,
  };
}

function getAuthUser(req) {
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) return null;
  const decoded = verifyJwt(auth.slice(7));
  if (!decoded?.sub) return null;
  const row = db.prepare(`SELECT * FROM users WHERE id = ?`).get(decoded.sub);
  if (!row || row.status !== 'active') return null;
  return row;
}

function requireAuth(req, res) {
  const user = getAuthUser(req);
  if (!user) {
    sendJson(res, 401, { message: 'Authentication required. Please sign in.' });
    return null;
  }
  return user;
}

function requireRoles(user, allowed, res) {
  if (!allowed.includes(user.role)) {
    sendJson(res, 403, { message: 'Forbidden: insufficient permissions for this action.' });
    return false;
  }
  return true;
}

function issueInvitation(userId, purpose, actorId) {
  const token = generateInviteToken();
  const tokenHash = hashToken(token);
  const hours = purpose === 'invite' ? 72 : 24;
  const expiresAt = new Date(Date.now() + hours * 3600 * 1000).toISOString();
  db.prepare(
    `INSERT INTO user_invitations (id, user_id, token_hash, purpose, expires_at, created_by)
     VALUES (?, ?, ?, ?, ?, ?)`
  ).run(crypto.randomUUID(), userId, tokenHash, purpose, expiresAt, actorId || null);
  return {
    token,
    setupUrl: `${APP_URL}/?setup=${encodeURIComponent(token)}`,
    expiresAt,
  };
}

function getStudentDashboard(userId) {
  const userRow = db.prepare(`SELECT * FROM users WHERE id = ?`).get(userId);
  if (!userRow) return null;
  const completedRows = db
    .prepare(`SELECT chapter_id, subject_id, xp_earned, completed_at FROM student_chapter_progress WHERE user_id = ?`)
    .all(userId);
  const resultRows = db
    .prepare(`SELECT id, result_type, source_id, subject_id, score, total, xp_earned, details_json, created_at FROM student_results WHERE user_id = ? ORDER BY created_at DESC LIMIT 50`)
    .all(userId);
  const noteRows = db
    .prepare(`SELECT id, chapter_id, chapter_title, content, created_at FROM student_notes WHERE user_id = ? ORDER BY created_at DESC LIMIT 50`)
    .all(userId);

  const subjectMastery = {
    english: 0,
    hindi: 0,
    malayalam: 0,
    evs: 0,
    maths: 0,
    science: 0,
    social: 0,
    computer: 0,
    gk: 0,
  };
  for (const c of completedRows) {
    if (c.subject_id in subjectMastery) {
      subjectMastery[c.subject_id] = Math.min(100, subjectMastery[c.subject_id] + 6);
    }
  }
  for (const r of resultRows) {
    if (r.subject_id in subjectMastery && r.total > 0) {
      subjectMastery[r.subject_id] = Math.min(
        100,
        subjectMastery[r.subject_id] + Math.round((r.score / r.total) * 8)
      );
    }
  }

  return {
    user: formatUser(userRow),
    completedChapterIds: completedRows.map((r) => r.chapter_id),
    quizHistory: resultRows.map((r) => {
      let details;
      try {
        const parsed = JSON.parse(r.details_json || '{}');
        if (parsed && typeof parsed === 'object' && Object.keys(parsed).length > 0) {
          details = parsed;
        }
      } catch {
        details = undefined;
      }
      return {
        id: r.id,
        subjectId: r.subject_id,
        resultType: r.result_type,
        sourceId: r.source_id,
        score: r.score,
        total: r.total,
        xpEarned: r.xp_earned,
        date: r.created_at,
        ...(details ? { details } : {}),
      };
    }),
    notes: noteRows.map((n) => ({
      id: n.id,
      chapterId: n.chapter_id,
      chapterTitle: n.chapter_title,
      content: n.content,
      updatedAt: n.created_at,
    })),
    subjectMastery,
  };
}

// Allowed Academic CRUD entities for Admin / Teacher management
const ACADEMIC_ENTITIES = {
  academic_years: ['name', 'start_date', 'end_date', 'is_active'],
  classes: ['level', 'name', 'section', 'academic_year_id', 'is_active'],
  subjects: ['slug', 'name', 'emoji', 'bg_color', 'accent_color', 'is_active'],
  textbooks: ['subject_id', 'class_id', 'title', 'publisher', 'is_active'],
  textbook_editions: ['textbook_id', 'edition_label', 'published_year', 'is_current'],
  chapters: ['textbook_id', 'subject_id', 'class_level', 'term', 'ribbon', 'chapter_number', 'kind', 'title', 'subtitle', 'emoji', 'story_text', 'image_urls_json', 'target_modules_json', 'sort_order', 'is_published'],
  topics: ['chapter_id', 'title', 'summary', 'sort_order'],
  lessons: ['chapter_id', 'topic_id', 'title', 'content_json', 'duration_min', 'xp_reward', 'is_published'],
  learning_resources: ['lesson_id', 'resource_type', 'url', 'label', 'sort_order'],
  quizzes: ['chapter_id', 'badge', 'title', 'subtitle', 'quiz_type', 'sort_order', 'is_published'],
  quiz_questions: ['quiz_id', 'prompt', 'options_json', 'correct_index', 'explanation', 'image_url', 'xp', 'sort_order'],
  exams: ['title', 'school_name', 'subject_id', 'class_id', 'term', 'total_marks', 'duration_minutes', 'instructions_json', 'is_published'],
  exam_questions: ['exam_id', 'section', 'question_type', 'prompt', 'options_json', 'answer_json', 'marks', 'sort_order'],
};

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    return sendJson(res, 204, {});
  }

  const url = new URL(req.url || '/', `http://localhost:${PORT}`);
  const pathname = url.pathname;
  const method = req.method || 'GET';

  try {
    /* -------------------- ROOT (SERVE BUILT FRONTEND IF PRESENT) -------------------- */
    if ((method === 'GET' || method === 'HEAD') && pathname === '/') {
      const accept = String(req.headers.accept || '');
      if (accept.includes('application/json') && !accept.includes('text/html')) {
        return sendJson(res, 200, {
          ok: true,
          service: 'BrightPath API',
          appUrl: APP_URL,
          health: '/api/health',
          publicSettings: '/api/settings/public',
        });
      }
      if (fs.existsSync(DIST_INDEX)) {
        return serveDistFile(res, DIST_INDEX, true);
      }
      const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>BrightPath API Server</title>
  <style>
    body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;background:#F5F9FC;color:#1F2937;margin:0;display:flex;min-height:100vh;align-items:center;justify-content:center;padding:20px}
    .card{max-width:460px;width:100%;background:#fff;border:1px solid #E6EDF5;border-radius:24px;padding:28px;box-shadow:0 12px 36px rgba(31,41,55,.06);text-align:center}
    .badge{display:inline-flex;align-items:center;gap:6px;background:#EEF8F1;color:#2A6340;font-weight:700;font-size:12px;padding:6px 12px;border-radius:999px}
    h1{font-size:22px;margin:14px 0 6px}
    p{font-size:13px;line-height:1.55;color:#4B5563;margin:0 0 18px}
    .btn{display:inline-block;background:#3B7FA6;color:#fff;text-decoration:none;font-weight:700;font-size:13px;padding:11px 22px;border-radius:14px}
    .links{margin-top:18px;padding-top:14px;border-top:1px solid #EEF2F6;font-size:12px;color:#6B7280;display:flex;justify-content:center;gap:14px}
    .links a{color:#3B7FA6;text-decoration:none;font-weight:600}
  </style>
</head>
<body>
  <div class="card">
    <span class="badge">&#9679; API Running on Port ${PORT}</span>
    <h1>BrightPath Backend Server</h1>
    <p>This port serves the BrightPath REST API and database. To use the BrightPath app and Admin Dashboard, open the web app below.</p>
    <a class="btn" href="${APP_URL}">Open BrightPath App (${APP_URL})</a>
    <div class="links">
      <a href="/api/health">/api/health</a>
      <a href="/api/settings/public">/api/settings/public</a>
    </div>
  </div>
</body>
</html>`;
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Access-Control-Allow-Origin': process.env.CORS_ORIGIN || '*',
      });
      return res.end(html);
    }

    if (method === 'GET' && pathname === '/favicon.ico') {
      res.writeHead(204);
      return res.end();
    }

    /* -------------------- HEALTH, TTS & PUBLIC SETTINGS -------------------- */
    if (method === 'GET' && pathname === '/api/health') {
      return sendJson(res, 200, { ok: true, db: 'sqlite-local (postgres-schema ready)' });
    }

    if (method === 'GET' && pathname === '/api/tts') {
      const lang = String(url.searchParams.get('lang') || 'en-IN').replace(/[^a-zA-Z-]/g, '');
      const text = String(url.searchParams.get('text') || '').trim();
      if (!text) return sendJson(res, 400, { message: 'Missing text query parameter' });

      const officialKey = process.env.GOOGLE_TTS_API_KEY || '';
      const mode = officialKey ? 'cloud' : 'free';
      const cacheKey = crypto
        .createHash('sha256')
        .update(`${mode}|${lang.toLowerCase()}|${text.slice(0, officialKey ? 4500 : 190)}`)
        .digest('hex');
      const cachePath = path.join(TTS_CACHE_DIR, `${cacheKey}.mp3`);

      const sendMp3 = (buf) => {
        res.writeHead(200, {
          'Content-Type': 'audio/mpeg',
          'Cache-Control': 'public, max-age=86400',
          'Access-Control-Allow-Origin': process.env.CORS_ORIGIN || '*',
          'Content-Length': String(buf.length),
        });
        return res.end(buf);
      };

      if (fs.existsSync(cachePath)) {
        try {
          const now = new Date();
          fs.utimesSync(cachePath, now, now);
          return sendMp3(fs.readFileSync(cachePath));
        } catch {
          // fall through and regenerate
        }
      }

      const buf = officialKey
        ? await fetchOfficialGoogleTts(lang, text, officialKey)
        : await fetchFreeGoogleTts(lang, text);
      if (buf && buf.length > 100) {
        try {
          fs.writeFileSync(cachePath, buf);
        } catch {
          // serve even if disk write fails
        }
      }
      return sendMp3(buf);
    }

    if (method === 'GET' && pathname === '/api/settings/public') {
      return sendJson(res, 200, {
        publicRegistrationEnabled: getSetting('public_registration_enabled', 'false') === 'true',
        classes: db
          .prepare(`SELECT id, level, name, section FROM classes WHERE is_active = 1 ORDER BY level, section`)
          .all(),
      });
    }

    /* -------------------- AUTHENTICATION -------------------- */
    if (method === 'POST' && pathname === '/api/auth/login') {
      const { email, password, loginRole } = await readBody(req);
      const cleanEmail = String(email || '').trim().toLowerCase();
      if (!cleanEmail || !password) {
        return sendJson(res, 400, { message: 'Email and password are required.' });
      }
      const user = db.prepare(`SELECT * FROM users WHERE lower(email) = ?`).get(cleanEmail);
      if (!user) {
        // Check pending/rejected registration requests to return helpful status
        const reqRow = db
          .prepare(`SELECT status, review_note FROM registration_requests WHERE lower(email) = ? ORDER BY created_at DESC LIMIT 1`)
          .get(cleanEmail);
        if (reqRow?.status === 'pending') {
          return sendJson(res, 403, {
            message: 'Your registration is pending Admin approval. Please wait for approval before signing in.',
          });
        }
        if (reqRow?.status === 'rejected') {
          return sendJson(res, 403, {
            message: `Your registration request was rejected.${reqRow.review_note ? ` Reason: ${reqRow.review_note}` : ''}`,
          });
        }
        return sendJson(res, 401, { message: 'Invalid email or password.' });
      }

      if (user.status === 'pending') {
        return sendJson(res, 403, { message: 'Your account is pending Admin approval.' });
      }
      if (user.status === 'rejected') {
        return sendJson(res, 403, { message: 'Your account request was rejected by the Admin.' });
      }
      if (user.status === 'inactive') {
        return sendJson(res, 403, { message: 'Your account has been deactivated by the Admin.' });
      }
      if (!user.password_hash) {
        return sendJson(res, 403, {
          message: 'Please complete your password setup using the invitation link sent by the Admin.',
        });
      }
      if (!verifyPassword(String(password), user.password_hash)) {
        return sendJson(res, 401, { message: 'Invalid email or password.' });
      }

      // Verify selected login role matches the account role (Admin covers both admin & super_admin)
      if (loginRole) {
        const expected = String(loginRole).toLowerCase();
        const roleMatches =
          expected === 'admin'
            ? user.role === 'admin' || user.role === 'super_admin'
            : user.role === expected;
        if (!roleMatches) {
          return sendJson(res, 403, {
            message: `This account is not registered as ${expected.charAt(0).toUpperCase() + expected.slice(1)}. Please select the correct role.`,
          });
        }
      }

      // Students sign in with email + password and are placed directly in their Admin-assigned class
      if (user.role === 'student') {
        const assignedCls = user.class_id
          ? db.prepare(`SELECT level, name FROM classes WHERE id = ?`).get(user.class_id)
          : null;
        if (!assignedCls) {
          return sendJson(res, 403, {
            message: 'No class is assigned to your account yet. Please contact the BrightPath Admin.',
          });
        }
      }

      const accessToken = signJwt({ sub: user.id, role: user.role });
      logAudit(user.id, 'LOGIN', 'users', user.id, { email: user.email });
      return sendJson(res, 200, {
        accessToken,
        user: formatUser(user),
      });
    }

    if (method === 'POST' && pathname === '/api/auth/register') {
      const enabled = getSetting('public_registration_enabled', 'false') === 'true';
      if (!enabled) {
        return sendJson(res, 403, {
          message:
            'Public registration is currently disabled. Please ask the BrightPath Admin to create your account.',
        });
      }
      const { fullName, email, password, classLevel, avatarEmoji, requestedRole } =
        await readBody(req);
      const cleanName = String(fullName || '').trim();
      const cleanEmail = String(email || '').trim().toLowerCase();
      if (cleanName.length < 2 || !cleanEmail.includes('@') || String(password || '').length < 6) {
        return sendJson(res, 400, {
          message: 'Please enter a valid full name, email, and password (min 6 characters).',
        });
      }
      const dupUser = db.prepare(`SELECT id FROM users WHERE lower(email) = ?`).get(cleanEmail);
      const dupPending = db
        .prepare(`SELECT id FROM registration_requests WHERE lower(email) = ? AND status = 'pending'`)
        .get(cleanEmail);
      if (dupUser || dupPending) {
        return sendJson(res, 409, {
          message: 'An account or pending request already exists for this email.',
        });
      }

      const safeRole = requestedRole === 'parent' ? 'parent' : 'student';
      const cls = db
        .prepare(`SELECT id FROM classes WHERE level = ? ORDER BY section LIMIT 1`)
        .get(Number(classLevel) || 4);
      const reqId = crypto.randomUUID();

      db.prepare(
        `INSERT INTO registration_requests (id, full_name, email, password_hash, requested_role, class_id, avatar_emoji, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')`
      ).run(
        reqId,
        cleanName,
        cleanEmail,
        hashPassword(String(password)),
        safeRole,
        cls?.id || null,
        String(avatarEmoji || '🦄')
      );

      // Notify admins
      const admins = db
        .prepare(`SELECT id FROM users WHERE role IN ('super_admin', 'admin') AND status = 'active'`)
        .all();
      for (const adm of admins) {
        createNotification({
          userId: adm.id,
          title: 'New Registration Request',
          body: `${cleanName} (${cleanEmail}) requested a ${safeRole} account and awaits approval.`,
          type: 'registration_pending',
        });
      }
      logAudit(null, 'PUBLIC_REGISTRATION_SUBMITTED', 'registration_requests', reqId, {
        email: cleanEmail,
        requestedRole: safeRole,
      });

      return sendJson(res, 201, {
        status: 'pending',
        message:
          'Registration request submitted! Your account is Pending Approval by the Admin before you can sign in.',
      });
    }

    if (method === 'POST' && pathname === '/api/auth/setup-password') {
      const { token, password } = await readBody(req);
      if (!token || String(password || '').length < 6) {
        return sendJson(res, 400, {
          message: 'Valid setup token and password (min 6 characters) are required.',
        });
      }
      const tokenHash = hashToken(String(token));
      const inv = db
        .prepare(`SELECT * FROM user_invitations WHERE token_hash = ? AND used_at IS NULL`)
        .get(tokenHash);
      if (!inv) {
        return sendJson(res, 400, { message: 'This invitation link is invalid or already used.' });
      }
      if (new Date(inv.expires_at).getTime() < Date.now()) {
        return sendJson(res, 400, { message: 'This invitation link has expired. Ask the Admin to resend.' });
      }

      db.prepare(
        `UPDATE users SET password_hash = ?, must_set_password = 0, updated_at = datetime('now') WHERE id = ?`
      ).run(hashPassword(String(password)), inv.user_id);
      db.prepare(`UPDATE user_invitations SET used_at = datetime('now') WHERE id = ?`).run(inv.id);
      logAudit(inv.user_id, 'PASSWORD_SETUP_COMPLETED', 'users', inv.user_id, {
        purpose: inv.purpose,
      });

      const user = db.prepare(`SELECT * FROM users WHERE id = ?`).get(inv.user_id);
      const accessToken = signJwt({ sub: user.id, role: user.role });
      return sendJson(res, 200, {
        accessToken,
        user: formatUser(user),
      });
    }

    if (method === 'GET' && pathname === '/api/auth/me') {
      const user = requireAuth(req, res);
      if (!user) return;
      return sendJson(res, 200, getStudentDashboard(user.id));
    }

    /* -------------------- AUTHENTICATED STUDENT / LEARNING -------------------- */
    if (method === 'GET' && pathname === '/api/dashboard/me') {
      const user = requireAuth(req, res);
      if (!user) return;
      return sendJson(res, 200, getStudentDashboard(user.id));
    }

    if (method === 'GET' && pathname === '/api/students') {
      const user = requireAuth(req, res);
      if (!user) return;
      // Challenges directory: strictly approved & active students ONLY.
      // Students only see classmates from their own assigned class!
      const rows =
        user.role === 'student' && user.class_id
          ? db
              .prepare(
                `SELECT id, full_name, email, role, status, avatar_emoji, class_id, points, streak, challenges_won, created_at
                 FROM users
                 WHERE role = 'student' AND status = 'active' AND class_id = ?
                 ORDER BY full_name COLLATE NOCASE ASC`
              )
              .all(user.class_id)
          : db
              .prepare(
                `SELECT id, full_name, email, role, status, avatar_emoji, class_id, points, streak, challenges_won, created_at
                 FROM users
                 WHERE role = 'student' AND status = 'active'
                 ORDER BY full_name COLLATE NOCASE ASC`
              )
              .all();
      return sendJson(res, 200, { users: rows.map(formatUser) });
    }

    if (method === 'PATCH' && pathname === '/api/profiles/me') {
      const user = requireAuth(req, res);
      if (!user) return;
      const { avatarEmoji, classLevel } = await readBody(req);
      let nextClassId = user.class_id;
      // Students are strictly locked to their Admin-assigned class and cannot self-switch
      if (classLevel && user.role !== 'student') {
        const cls = db
          .prepare(`SELECT id FROM classes WHERE level = ? ORDER BY section LIMIT 1`)
          .get(Number(classLevel));
        if (cls) nextClassId = cls.id;
      }
      db.prepare(
        `UPDATE users SET avatar_emoji = ?, class_id = ?, updated_at = datetime('now') WHERE id = ?`
      ).run(avatarEmoji || user.avatar_emoji, nextClassId, user.id);
      const updated = db.prepare(`SELECT * FROM users WHERE id = ?`).get(user.id);
      return sendJson(res, 200, { user: formatUser(updated) });
    }

    if (method === 'POST' && pathname === '/api/progress/chapters/complete') {
      const user = requireAuth(req, res);
      if (!user) return;
      const { chapterId, subjectId, xpReward } = await readBody(req);
      if (!chapterId) return sendJson(res, 400, { message: 'chapterId required' });
      // Enforce class-level access control for DB chapters
      if (user.role === 'student' && user.class_id) {
        const studentCls = db.prepare(`SELECT level FROM classes WHERE id = ?`).get(user.class_id);
        const chRow = db.prepare(`SELECT class_level FROM chapters WHERE id = ?`).get(String(chapterId));
        if (studentCls && chRow && Number(chRow.class_level) !== Number(studentCls.level)) {
          return sendJson(res, 403, { message: 'Access denied: this chapter belongs to a different class.' });
        }
      }
      const existing = db
        .prepare(`SELECT chapter_id FROM student_chapter_progress WHERE user_id = ? AND chapter_id = ?`)
        .get(user.id, String(chapterId));
      if (!existing) {
        const xp = Math.max(0, Number(xpReward) || 0);
        db.prepare(
          `INSERT INTO student_chapter_progress (user_id, chapter_id, subject_id, xp_earned) VALUES (?, ?, ?, ?)`
        ).run(user.id, String(chapterId), String(subjectId || 'english'), xp);
        db.prepare(
          `UPDATE users SET points = points + ?, updated_at = datetime('now') WHERE id = ?`
        ).run(xp, user.id);
      }
      return sendJson(res, 200, getStudentDashboard(user.id));
    }

    if (method === 'POST' && pathname === '/api/results') {
      const user = requireAuth(req, res);
      if (!user) return;
      const { resultType, sourceId, subjectId, score, total, xpEarned, targetUserId, details } =
        await readBody(req);
      // Security: students can ONLY write to their own records (unless recording a valid challenge winner)
      let ownerId = user.id;
      if (targetUserId && targetUserId !== user.id) {
        if (resultType === 'challenge' || ['super_admin', 'admin', 'teacher'].includes(user.role)) {
          const target = db
            .prepare(`SELECT id FROM users WHERE id = ? AND status = 'active'`)
            .get(String(targetUserId));
          if (!target) return sendJson(res, 404, { message: 'Target user not found.' });
          ownerId = target.id;
        } else {
          return sendJson(res, 403, { message: 'Forbidden: cannot modify another student record.' });
        }
      }
      const xp = Math.max(0, Number(xpEarned) || 0);
      db.prepare(
        `INSERT INTO student_results (id, user_id, result_type, source_id, subject_id, score, total, xp_earned, details_json)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).run(
        crypto.randomUUID(),
        ownerId,
        ['quiz', 'exam', 'challenge'].includes(resultType) ? resultType : 'quiz',
        String(sourceId || ''),
        String(subjectId || 'english'),
        Math.max(0, Number(score) || 0),
        Math.max(0, Number(total) || 0),
        xp,
        JSON.stringify(details || {})
      );
      if (resultType === 'challenge') {
        db.prepare(
          `UPDATE users SET points = points + ?, challenges_won = challenges_won + 1, updated_at = datetime('now') WHERE id = ?`
        ).run(xp, ownerId);
      } else {
        db.prepare(
          `UPDATE users SET points = points + ?, updated_at = datetime('now') WHERE id = ?`
        ).run(xp, ownerId);
      }
      return sendJson(res, 201, getStudentDashboard(user.id));
    }

    if (method === 'POST' && pathname === '/api/notes') {
      const user = requireAuth(req, res);
      if (!user) return;
      const { chapterId, chapterTitle, content } = await readBody(req);
      if (!String(content || '').trim()) {
        return sendJson(res, 400, { message: 'Note content required.' });
      }
      if (user.role === 'student' && user.class_id && chapterId) {
        const studentCls = db.prepare(`SELECT level FROM classes WHERE id = ?`).get(user.class_id);
        const chRow = db.prepare(`SELECT class_level FROM chapters WHERE id = ?`).get(String(chapterId));
        if (studentCls && chRow && Number(chRow.class_level) !== Number(studentCls.level)) {
          return sendJson(res, 403, { message: 'Access denied: cannot save notes for another class.' });
        }
      }
      db.prepare(
        `INSERT INTO student_notes (id, user_id, chapter_id, chapter_title, content) VALUES (?, ?, ?, ?, ?)`
      ).run(
        crypto.randomUUID(),
        user.id,
        String(chapterId || ''),
        String(chapterTitle || ''),
        String(content).trim()
      );
      return sendJson(res, 201, getStudentDashboard(user.id));
    }

    if (method === 'DELETE' && pathname.startsWith('/api/notes/')) {
      const user = requireAuth(req, res);
      if (!user) return;
      const noteId = pathname.split('/').pop();
      db.prepare(`DELETE FROM student_notes WHERE id = ? AND user_id = ?`).run(noteId, user.id);
      return sendJson(res, 200, getStudentDashboard(user.id));
    }

    if (method === 'GET' && pathname === '/api/notifications') {
      const user = requireAuth(req, res);
      if (!user) return;
      const rows = db
        .prepare(`SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 30`)
        .all(user.id);
      return sendJson(res, 200, { notifications: rows });
    }

    if (method === 'PATCH' && /^\/api\/notifications\/[^/]+\/read$/.test(pathname)) {
      const user = requireAuth(req, res);
      if (!user) return;
      const id = pathname.split('/')[3];
      db.prepare(`UPDATE notifications SET is_read = 1 WHERE id = ? AND user_id = ?`).run(
        id,
        user.id
      );
      return sendJson(res, 200, { ok: true });
    }

    if (method === 'GET' && pathname === '/api/parent/students') {
      const user = requireAuth(req, res);
      if (!user) return;
      if (!requireRoles(user, ['parent', 'admin', 'super_admin'], res)) return;
      const rows = db
        .prepare(
          `SELECT u.* FROM users u
           JOIN parent_student_links p ON p.student_id = u.id
           WHERE p.parent_id = ? AND u.status = 'active'`
        )
        .all(user.id);
      return sendJson(res, 200, {
        students: rows.map((r) => getStudentDashboard(r.id)),
      });
    }

    if (method === 'GET' && pathname === '/api/academic/catalog') {
      const user = requireAuth(req, res);
      if (!user) return;
      return sendJson(res, 200, {
        academicYears: db.prepare(`SELECT * FROM academic_years ORDER BY name DESC`).all(),
        classes: db.prepare(`SELECT * FROM classes ORDER BY level, section`).all(),
        subjects: db.prepare(`SELECT * FROM subjects ORDER BY name`).all(),
        textbooks: db.prepare(`SELECT * FROM textbooks ORDER BY title`).all(),
        textbookEditions: db.prepare(`SELECT * FROM textbook_editions ORDER BY published_year DESC`).all(),
        chapters: db.prepare(`SELECT * FROM chapters ORDER BY sort_order, chapter_number`).all(),
        topics: db.prepare(`SELECT * FROM topics ORDER BY sort_order`).all(),
        lessons: db.prepare(`SELECT * FROM lessons ORDER BY created_at DESC`).all(),
        learningResources: db.prepare(`SELECT * FROM learning_resources ORDER BY sort_order`).all(),
        quizzes: db.prepare(`SELECT * FROM quizzes ORDER BY sort_order`).all(),
        quizQuestions: db.prepare(`SELECT * FROM quiz_questions ORDER BY sort_order`).all(),
        exams: db.prepare(`SELECT * FROM exams ORDER BY created_at DESC`).all(),
        examQuestions: db.prepare(`SELECT * FROM exam_questions ORDER BY section, sort_order`).all(),
        challenges: db.prepare(`SELECT * FROM challenges ORDER BY created_at DESC LIMIT 50`).all(),
      });
    }

    /* -------------------- ADMIN & TEACHER MANAGEMENT -------------------- */
    if (method === 'GET' && pathname === '/api/admin/overview') {
      const user = requireAuth(req, res);
      if (!user) return;
      if (!requireRoles(user, ['super_admin', 'admin', 'teacher'], res)) return;
      return sendJson(res, 200, {
        counts: {
          users: db.prepare(`SELECT COUNT(*) AS c FROM users`).get().c,
          students: db.prepare(`SELECT COUNT(*) AS c FROM users WHERE role = 'student' AND status = 'active'`).get().c,
          pendingRegistrations: db.prepare(`SELECT COUNT(*) AS c FROM registration_requests WHERE status = 'pending'`).get().c,
          chapters: db.prepare(`SELECT COUNT(*) AS c FROM chapters`).get().c,
          quizzes: db.prepare(`SELECT COUNT(*) AS c FROM quizzes`).get().c,
          exams: db.prepare(`SELECT COUNT(*) AS c FROM exams`).get().c,
          challenges: db.prepare(`SELECT COUNT(*) AS c FROM challenges`).get().c,
        },
        publicRegistrationEnabled: getSetting('public_registration_enabled', 'false') === 'true',
      });
    }

    if (method === 'GET' && pathname === '/api/admin/users') {
      const user = requireAuth(req, res);
      if (!user) return;
      if (!requireRoles(user, ['super_admin', 'admin'], res)) return;
      const rows = db.prepare(`SELECT * FROM users ORDER BY created_at DESC`).all();
      const parentLinks = db.prepare(`SELECT * FROM parent_student_links`).all();
      return sendJson(res, 200, {
        users: rows.map(formatUser),
        parentLinks,
      });
    }

    if (method === 'POST' && pathname === '/api/admin/users') {
      const actor = requireAuth(req, res);
      if (!actor) return;
      if (!requireRoles(actor, ['super_admin', 'admin'], res)) return;
      const { fullName, email, role, classId, avatarEmoji, tempPassword, confirmPassword } =
        await readBody(req);
      const cleanName = String(fullName || '').trim();
      const cleanEmail = String(email || '').trim().toLowerCase();
      const safeRole = ['super_admin', 'admin', 'teacher', 'parent', 'student'].includes(role)
        ? role
        : 'student';
      if (safeRole === 'super_admin' && actor.role !== 'super_admin') {
        return sendJson(res, 403, { message: 'Only Super Admin can create Super Admin accounts.' });
      }
      if (cleanName.length < 2 || !cleanEmail.includes('@')) {
        return sendJson(res, 400, { message: 'Valid full name and email are required.' });
      }
      if (safeRole === 'student') {
        if (!classId) {
          return sendJson(res, 400, { message: 'Please select a Class (Class 1–5) for the student.' });
        }
        const clsExists = db.prepare(`SELECT id FROM classes WHERE id = ?`).get(String(classId));
        if (!clsExists) {
          return sendJson(res, 400, { message: 'Selected class is invalid.' });
        }
        if (String(tempPassword || '').length < 6) {
          return sendJson(res, 400, {
            message: 'Password is mandatory for student accounts (minimum 6 characters).',
          });
        }
        if (String(tempPassword) !== String(confirmPassword || '')) {
          return sendJson(res, 400, { message: 'Password and Confirm Password do not match.' });
        }
      }
      const dup = db.prepare(`SELECT id FROM users WHERE lower(email) = ?`).get(cleanEmail);
      if (dup) return sendJson(res, 409, { message: 'A user with this email already exists.' });

      const userId = crypto.randomUUID();
      const hasTemp = String(tempPassword || '').length >= 6;
      db.prepare(
        `INSERT INTO users (id, full_name, email, password_hash, role, status, avatar_emoji, class_id, must_set_password, created_by)
         VALUES (?, ?, ?, ?, ?, 'active', ?, ?, ?, ?)`
      ).run(
        userId,
        cleanName,
        cleanEmail,
        hasTemp ? hashPassword(String(tempPassword)) : null,
        safeRole,
        String(avatarEmoji || '🦄'),
        classId || null,
        hasTemp ? 0 : 1,
        actor.id
      );

      const invite = hasTemp ? null : issueInvitation(userId, 'invite', actor.id);
      createNotification({
        userId,
        email: cleanEmail,
        title: 'Welcome to BrightPath!',
        body: hasTemp
          ? `Your ${safeRole} account has been created by the Admin. Sign in using your email, assigned class, and password.`
          : `Your ${safeRole} account has been created by the Admin. Use your setup link to set your password.`,
        type: 'invite',
      });
      logAudit(actor.id, 'CREATE_USER', 'users', userId, {
        email: cleanEmail,
        role: safeRole,
        classId: classId || null,
      });

      const created = db.prepare(`SELECT * FROM users WHERE id = ?`).get(userId);
      return sendJson(res, 201, { user: formatUser(created), invitation: invite });
    }

    if (method === 'PATCH' && /^\/api\/admin\/users\/[^/]+$/.test(pathname)) {
      const actor = requireAuth(req, res);
      if (!actor) return;
      if (!requireRoles(actor, ['super_admin', 'admin'], res)) return;
      const targetId = pathname.split('/').pop();
      const existing = db.prepare(`SELECT * FROM users WHERE id = ?`).get(targetId);
      if (!existing) return sendJson(res, 404, { message: 'User not found.' });

      const { fullName, role, classId, status, avatarEmoji, password, confirmPassword } =
        await readBody(req);
      if (existing.role === 'super_admin' && actor.role !== 'super_admin') {
        return sendJson(res, 403, { message: 'Only Super Admin can edit Super Admin accounts.' });
      }
      if (role === 'super_admin' && actor.role !== 'super_admin') {
        return sendJson(res, 403, { message: 'Only Super Admin can assign Super Admin role.' });
      }
      const wantsPasswordChange =
        password !== undefined && String(password).length > 0;
      if (wantsPasswordChange) {
        if (String(password).length < 6) {
          return sendJson(res, 400, { message: 'New password must be at least 6 characters.' });
        }
        if (String(password) !== String(confirmPassword ?? '')) {
          return sendJson(res, 400, { message: 'New password and Confirm Password do not match.' });
        }
      }
      const nextRole =
        role && ['super_admin', 'admin', 'teacher', 'parent', 'student'].includes(role)
          ? role
          : existing.role;
      const nextStatus =
        status && ['active', 'pending', 'rejected', 'inactive'].includes(status)
          ? status
          : existing.status;
      if (nextRole === 'student' && classId !== undefined && !classId) {
        return sendJson(res, 400, { message: 'Please select a Class (Class 1–5) for the student.' });
      }

      if (wantsPasswordChange) {
        db.prepare(
          `UPDATE users
           SET full_name = ?, role = ?, class_id = ?, status = ?, avatar_emoji = ?,
               password_hash = ?, must_set_password = 0, updated_at = datetime('now')
           WHERE id = ?`
        ).run(
          fullName ? String(fullName).trim() : existing.full_name,
          nextRole,
          classId === undefined ? existing.class_id : classId || null,
          nextStatus,
          avatarEmoji || existing.avatar_emoji,
          hashPassword(String(password)),
          targetId
        );
      } else {
        db.prepare(
          `UPDATE users SET full_name = ?, role = ?, class_id = ?, status = ?, avatar_emoji = ?, updated_at = datetime('now')
           WHERE id = ?`
        ).run(
          fullName ? String(fullName).trim() : existing.full_name,
          nextRole,
          classId === undefined ? existing.class_id : classId || null,
          nextStatus,
          avatarEmoji || existing.avatar_emoji,
          targetId
        );
      }
      logAudit(actor.id, 'UPDATE_USER', 'users', targetId, {
        role: nextRole,
        status: nextStatus,
        classId,
        passwordUpdated: wantsPasswordChange,
      });
      const updated = db.prepare(`SELECT * FROM users WHERE id = ?`).get(targetId);
      return sendJson(res, 200, { user: formatUser(updated) });
    }

    if (method === 'DELETE' && /^\/api\/admin\/users\/[^/]+$/.test(pathname)) {
      const actor = requireAuth(req, res);
      if (!actor) return;
      if (!requireRoles(actor, ['super_admin', 'admin'], res)) return;
      const targetId = pathname.split('/').pop();
      const existing = db.prepare(`SELECT * FROM users WHERE id = ?`).get(targetId);
      if (!existing) return sendJson(res, 404, { message: 'User not found.' });
      if (existing.id === actor.id) {
        return sendJson(res, 400, { message: 'You cannot delete your own account.' });
      }
      if (existing.role === 'super_admin' && actor.role !== 'super_admin') {
        return sendJson(res, 403, { message: 'Only Super Admin can delete Super Admin accounts.' });
      }
      if (existing.status !== 'inactive') {
        return sendJson(res, 400, {
          message: 'Only deactivated (inactive) users can be deleted. Deactivate the user first.',
        });
      }
      db.prepare(`DELETE FROM users WHERE id = ?`).run(targetId);
      logAudit(actor.id, 'DELETE_USER', 'users', targetId, {
        email: existing.email,
        role: existing.role,
        fullName: existing.full_name,
      });
      return sendJson(res, 200, { ok: true, deletedId: targetId });
    }

    if (method === 'POST' && /^\/api\/admin\/users\/[^/]+\/reset-access$/.test(pathname)) {
      const actor = requireAuth(req, res);
      if (!actor) return;
      if (!requireRoles(actor, ['super_admin', 'admin'], res)) return;
      const targetId = pathname.split('/')[4];
      const existing = db.prepare(`SELECT * FROM users WHERE id = ?`).get(targetId);
      if (!existing) return sendJson(res, 404, { message: 'User not found.' });
      const invite = issueInvitation(targetId, 'reset', actor.id);
      logAudit(actor.id, 'RESET_ACCESS_LINK', 'users', targetId, { email: existing.email });
      return sendJson(res, 200, { invitation: invite });
    }

    if (method === 'POST' && pathname === '/api/admin/parent-links') {
      const actor = requireAuth(req, res);
      if (!actor) return;
      if (!requireRoles(actor, ['super_admin', 'admin'], res)) return;
      const { parentId, studentId, relationship } = await readBody(req);
      if (!parentId || !studentId) {
        return sendJson(res, 400, { message: 'parentId and studentId are required.' });
      }
      db.prepare(
        `INSERT OR REPLACE INTO parent_student_links (parent_id, student_id, relationship) VALUES (?, ?, ?)`
      ).run(parentId, studentId, String(relationship || 'Parent'));
      logAudit(actor.id, 'LINK_PARENT_STUDENT', 'parent_student_links', `${parentId}:${studentId}`);
      return sendJson(res, 201, { ok: true });
    }

    if (method === 'GET' && pathname === '/api/admin/registrations') {
      const actor = requireAuth(req, res);
      if (!actor) return;
      if (!requireRoles(actor, ['super_admin', 'admin'], res)) return;
      const rows = db
        .prepare(`SELECT id, full_name, email, requested_role, class_id, avatar_emoji, status, review_note, reviewed_by, reviewed_at, created_user_id, created_at FROM registration_requests ORDER BY created_at DESC`)
        .all();
      return sendJson(res, 200, { registrations: rows });
    }

    if (method === 'POST' && /^\/api\/admin\/registrations\/[^/]+\/review$/.test(pathname)) {
      const actor = requireAuth(req, res);
      if (!actor) return;
      if (!requireRoles(actor, ['super_admin', 'admin'], res)) return;
      const reqId = pathname.split('/')[4];
      const reg = db.prepare(`SELECT * FROM registration_requests WHERE id = ?`).get(reqId);
      if (!reg) return sendJson(res, 404, { message: 'Registration request not found.' });
      if (reg.status !== 'pending') {
        return sendJson(res, 400, { message: `Request already ${reg.status}.` });
      }
      const { decision, note } = await readBody(req);
      if (decision !== 'approve' && decision !== 'reject') {
        return sendJson(res, 400, { message: 'Decision must be "approve" or "reject".' });
      }

      if (decision === 'approve') {
        const userId = crypto.randomUUID();
        db.prepare(
          `INSERT INTO users (id, full_name, email, password_hash, role, status, avatar_emoji, class_id, created_by)
           VALUES (?, ?, ?, ?, ?, 'active', ?, ?, ?)`
        ).run(
          userId,
          reg.full_name,
          reg.email,
          reg.password_hash,
          reg.requested_role,
          reg.avatar_emoji,
          reg.class_id,
          actor.id
        );
        db.prepare(
          `UPDATE registration_requests SET status = 'approved', review_note = ?, reviewed_by = ?, reviewed_at = datetime('now'), created_user_id = ? WHERE id = ?`
        ).run(note || null, actor.id, userId, reqId);
        createNotification({
          userId,
          email: reg.email,
          title: 'Account Approved!',
          body: 'Your BrightPath registration has been approved. You can now sign in and start learning!',
          type: 'registration_approved',
        });
        logAudit(actor.id, 'APPROVE_REGISTRATION', 'registration_requests', reqId, {
          createdUserId: userId,
          email: reg.email,
        });
      } else {
        db.prepare(
          `UPDATE registration_requests SET status = 'rejected', review_note = ?, reviewed_by = ?, reviewed_at = datetime('now') WHERE id = ?`
        ).run(note || null, actor.id, reqId);
        createNotification({
          email: reg.email,
          title: 'Registration Update',
          body: `Your registration request was not approved.${note ? ` Note: ${note}` : ''}`,
          type: 'registration_rejected',
        });
        logAudit(actor.id, 'REJECT_REGISTRATION', 'registration_requests', reqId, {
          email: reg.email,
          note: note || null,
        });
      }

      return sendJson(res, 200, {
        ok: true,
        status: decision === 'approve' ? 'approved' : 'rejected',
      });
    }

    if (method === 'PATCH' && pathname === '/api/admin/settings') {
      const actor = requireAuth(req, res);
      if (!actor) return;
      if (!requireRoles(actor, ['super_admin', 'admin'], res)) return;
      const { publicRegistrationEnabled } = await readBody(req);
      const val = publicRegistrationEnabled ? 'true' : 'false';
      db.prepare(
        `INSERT OR REPLACE INTO app_settings (key, value, updated_at) VALUES ('public_registration_enabled', ?, datetime('now'))`
      ).run(val);
      logAudit(actor.id, 'UPDATE_SETTINGS', 'app_settings', 'public_registration_enabled', {
        publicRegistrationEnabled: Boolean(publicRegistrationEnabled),
      });
      return sendJson(res, 200, { publicRegistrationEnabled: Boolean(publicRegistrationEnabled) });
    }

    if (method === 'GET' && pathname === '/api/admin/audit-logs') {
      const actor = requireAuth(req, res);
      if (!actor) return;
      if (!requireRoles(actor, ['super_admin', 'admin'], res)) return;
      const rows = db
        .prepare(
          `SELECT a.*, u.full_name AS actor_name, u.email AS actor_email
           FROM audit_logs a
           LEFT JOIN users u ON u.id = a.actor_id
           ORDER BY a.created_at DESC
           LIMIT 100`
        )
        .all();
      return sendJson(res, 200, { logs: rows });
    }

    /* -------------------- PUBLIC PUBLISHED CHAPTERS (WITH QUIZZES & EXAMS) -------------------- */
    if (method === 'GET' && pathname === '/api/chapters/published') {
      const requester = getAuthUser(req);
      let studentClassLevel = null;
      if (requester && requester.role === 'student') {
        const cls = requester.class_id
          ? db.prepare(`SELECT level FROM classes WHERE id = ?`).get(requester.class_id)
          : null;
        studentClassLevel = cls ? Number(cls.level) : -1;
      }
      const rows =
        studentClassLevel !== null
          ? db
              .prepare(
                `SELECT c.*, s.slug AS subject_slug, s.name AS subject_name
                 FROM chapters c
                 LEFT JOIN textbooks t ON t.id = c.textbook_id
                 LEFT JOIN subjects s ON s.id = COALESCE(c.subject_id, t.subject_id)
                 WHERE c.is_published = 1 AND c.class_level = ?
                 ORDER BY c.sort_order ASC, c.chapter_number ASC, c.created_at DESC`
              )
              .all(studentClassLevel)
          : db
              .prepare(
                `SELECT c.*, s.slug AS subject_slug, s.name AS subject_name
                 FROM chapters c
                 LEFT JOIN textbooks t ON t.id = c.textbook_id
                 LEFT JOIN subjects s ON s.id = COALESCE(c.subject_id, t.subject_id)
                 WHERE c.is_published = 1
                 ORDER BY c.sort_order ASC, c.chapter_number ASC, c.created_at DESC`
              )
              .all();
      const chapters = rows.map((r) => {
        let imageUrls = [];
        let targetModules = ['learn', 'practice', 'challenge', 'exam', 'ai-tutor'];
        let wordMeanings = [];
        let croppedIllustrations = [];
        try {
          imageUrls = JSON.parse(r.image_urls_json || '[]');
        } catch {
          imageUrls = [];
        }
        try {
          const parsed = JSON.parse(r.target_modules_json || '[]');
          if (Array.isArray(parsed)) targetModules = parsed;
        } catch {
          // keep default
        }

        const lessonRow = db
          .prepare(`SELECT content_json FROM lessons WHERE chapter_id = ? ORDER BY created_at DESC LIMIT 1`)
          .get(r.id);
        if (lessonRow?.content_json) {
          try {
            const cJson = JSON.parse(lessonRow.content_json);
            if (Array.isArray(cJson.wordMeanings)) wordMeanings = cJson.wordMeanings;
            if (Array.isArray(cJson.croppedIllustrations)) {
              croppedIllustrations = cJson.croppedIllustrations;
            }
          } catch {
            // ignore
          }
        }

        const quizRows = db
          .prepare(`SELECT * FROM quizzes WHERE chapter_id = ? AND is_published = 1 ORDER BY sort_order ASC`)
          .all(r.id);
        const activities = quizRows.map((q) => {
          const qRows = db
            .prepare(`SELECT * FROM quiz_questions WHERE quiz_id = ? ORDER BY sort_order ASC`)
            .all(q.id);
          return {
            id: q.id,
            badge: q.badge || 'A',
            title: q.title,
            subtitle: q.subtitle || '',
            quizType: q.quiz_type || 'mcq',
            questions: qRows.map((qq) => {
              let options = [];
              try {
                options = JSON.parse(qq.options_json || '[]');
              } catch {
                options = [];
              }
              return {
                id: qq.id,
                prompt: qq.prompt,
                options: Array.isArray(options) ? options : [],
                correctIndex: Number(qq.correct_index) || 0,
                explanation: qq.explanation || '',
                imageUrl: qq.image_url || undefined,
                xp: Number(qq.xp) || 15,
              };
            }),
          };
        });

        // Attach exam questions linked by exam id convention
        const examRow = db
          .prepare(`SELECT id FROM exams WHERE id = ? LIMIT 1`)
          .get(`exam-${r.id}`);
        const examQuestions = examRow
          ? db
              .prepare(`SELECT * FROM exam_questions WHERE exam_id = ? ORDER BY section ASC, sort_order ASC`)
              .all(examRow.id)
              .map((eq) => {
                let modelAnswer = '';
                let correctIndex;
                try {
                  const ans = JSON.parse(eq.answer_json || '{}');
                  modelAnswer = ans.modelAnswer || '';
                  if (typeof ans.correctIndex === 'number') correctIndex = ans.correctIndex;
                } catch {
                  modelAnswer = '';
                }
                let options = [];
                try {
                  const parsedOpts = JSON.parse(eq.options_json || '[]');
                  if (Array.isArray(parsedOpts)) options = parsedOpts.map(String).filter(Boolean);
                } catch {
                  options = [];
                }
                return {
                  id: eq.id,
                  section: eq.section || 'A',
                  questionType: eq.question_type || (options.length >= 2 ? 'mcq' : 'written'),
                  prompt: eq.prompt,
                  modelAnswer,
                  options: options.length >= 2 ? options : undefined,
                  correctIndex: options.length >= 2 ? (correctIndex ?? 0) : undefined,
                  marks: Number(eq.marks) || 1,
                };
              })
          : [];

        return {
          id: r.id,
          textbookId: r.textbook_id,
          subjectId: r.subject_id || null,
          subjectSlug: r.subject_slug || 'english',
          subjectName: r.subject_name || 'English',
          classLevel: Number(r.class_level) || 4,
          term: r.term || 'Term 1',
          ribbon: r.ribbon || null,
          chapterNumber: Number(r.chapter_number) || 1,
          kind: r.kind || 'chapter',
          title: r.title,
          subtitle: r.subtitle || '',
          emoji: r.emoji || '📖',
          storyText: r.story_text || '',
          imageUrls: Array.isArray(imageUrls) ? imageUrls : [],
          croppedIllustrations,
          wordMeanings,
          activities,
          examQuestions,
          targetModules,
          sortOrder: Number(r.sort_order) || 0,
          isPublished: Boolean(r.is_published),
          createdAt: r.created_at,
        };
      });
      let hiddenBuiltinIds = [];
      try {
        const parsedHidden = JSON.parse(getSetting('hidden_builtin_chapter_ids', '[]'));
        if (Array.isArray(parsedHidden)) hiddenBuiltinIds = parsedHidden.map(String);
      } catch {}
      return sendJson(res, 200, { chapters, hiddenBuiltinIds });
    }

    if (method === 'POST' && pathname === '/api/admin/builtin-chapters/hide') {
      const actor = requireAuth(req, res);
      if (!actor) return;
      if (!requireRoles(actor, ['super_admin', 'admin', 'teacher'], res)) return;
      const body = await readBody(req);
      const builtinId = String(body.id || '').trim();
      if (!builtinId) return sendJson(res, 400, { message: 'Chapter ID is required.' });
      let hidden = [];
      try {
        const parsed = JSON.parse(getSetting('hidden_builtin_chapter_ids', '[]'));
        if (Array.isArray(parsed)) hidden = parsed.map(String);
      } catch {}
      if (!hidden.includes(builtinId)) hidden.push(builtinId);
      db.prepare(
        `INSERT OR REPLACE INTO app_settings (key, value, updated_at) VALUES ('hidden_builtin_chapter_ids', ?, datetime('now'))`
      ).run(JSON.stringify(hidden));
      logAudit(actor.id, 'DELETE_BUILTIN_CHAPTER', 'chapters', builtinId, {});
      return sendJson(res, 200, { ok: true, hiddenBuiltinIds: hidden });
    }

    /* -------------------- GEMINI AI STATUS, CONFIG & TEXTBOOK EXTRACTION -------------------- */
    if (method === 'GET' && pathname === '/api/admin/ai-status') {
      const actor = requireAuth(req, res);
      if (!actor) return;
      if (!requireRoles(actor, ['super_admin', 'admin', 'teacher'], res)) return;
      return sendJson(res, 200, {
        configured: Boolean(process.env.GEMINI_API_KEY),
        model: process.env.GEMINI_MODEL || GEMINI_MODEL,
      });
    }

    if (method === 'POST' && pathname === '/api/admin/ai-config') {
      const actor = requireAuth(req, res);
      if (!actor) return;
      if (!requireRoles(actor, ['super_admin', 'admin'], res)) return;
      const { apiKey, model } = await readBody(req);
      const cleanKey = String(apiKey || '').trim();
      if (!cleanKey || cleanKey.length < 15) {
        return sendJson(res, 400, { message: 'Please enter a valid Gemini API key.' });
      }
      const cleanModel = String(model || process.env.GEMINI_MODEL || GEMINI_MODEL).trim();
      // Save safely to backend/.env & activate immediately in memory
      const existingLines = fs.existsSync(envPath)
        ? fs.readFileSync(envPath, 'utf8').split(/\r?\n/)
        : [];
      const filtered = existingLines.filter(
        (l) => !l.trim().startsWith('GEMINI_API_KEY=') && !l.trim().startsWith('GEMINI_MODEL=')
      );
      filtered.push(`GEMINI_API_KEY=${cleanKey}`, `GEMINI_MODEL=${cleanModel}`);
      fs.writeFileSync(envPath, filtered.filter((l, i, arr) => l || i < arr.length - 1).join('\n') + '\n', 'utf8');
      process.env.GEMINI_API_KEY = cleanKey;
      process.env.GEMINI_MODEL = cleanModel;
      logAudit(actor.id, 'UPDATE_AI_CONFIG', 'app_settings', 'GEMINI_API_KEY', { model: cleanModel });
      return sendJson(res, 200, { ok: true, configured: true, model: cleanModel });
    }

    if (method === 'POST' && pathname === '/api/admin/chapters/extract-ai') {
      const actor = requireAuth(req, res);
      if (!actor) return;
      if (!requireRoles(actor, ['super_admin', 'admin', 'teacher'], res)) return;
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return sendJson(res, 400, {
          message:
            'GEMINI_API_KEY is not configured yet. Add GEMINI_API_KEY=your_key to backend/.env and restart the backend server.',
        });
      }

      const body = await readBody(req);
      const imageUrls = Array.isArray(body.imageUrls)
        ? body.imageUrls.map(String).filter(Boolean)
        : [];
      const activityImageUrls = Array.isArray(body.activityImageUrls)
        ? body.activityImageUrls.map(String).filter(Boolean)
        : [];
      if (imageUrls.length === 0 && activityImageUrls.length === 0) {
        return sendJson(res, 400, {
          message: 'Please upload at least one chapter page or activity page image first.',
        });
      }

      const loadImagePart = (imgUrl) => {
        const safeName = path.basename(imgUrl);
        const filePath = path.join(UPLOADS_DIR, safeName);
        if (!fs.existsSync(filePath)) return null;
        const ext = path.extname(safeName).toLowerCase();
        const mimeType =
          ext === '.png'
            ? 'image/png'
            : ext === '.webp'
              ? 'image/webp'
              : 'image/jpeg';
        return {
          inline_data: {
            mime_type: mimeType,
            data: fs.readFileSync(filePath).toString('base64'),
          },
        };
      };

      const chapterParts = imageUrls.slice(0, 8).map(loadImagePart).filter(Boolean);
      const activityParts = activityImageUrls.slice(0, 8).map(loadImagePart).filter(Boolean);
      const inlineParts = [...chapterParts, ...activityParts];
      if (inlineParts.length === 0) {
        return sendJson(res, 400, { message: 'Uploaded image files could not be read from server.' });
      }

      const subjectNameStr = String(body.subjectName || 'General');
      const isIndicLanguage = /hindi|malayalam|हिन्दी|മലയാളം/i.test(subjectNameStr);
      const indicExamRule = isIndicLanguage
        ? `\n- IMPORTANT FOR ${subjectNameStr.toUpperCase()} (NO KEYBOARD TYPING RULE): Do NOT create typing-only exam questions. For EVERY item in "examQuestions", include "options" and "correctIndex":
  • For meanings, grammar, fill-in-the-blanks, and Q&A: provide 4 options (1 accurate answer + 3 plausible wrong distractors in the same script).
  • For creative writing items (make a sentence, complete poem lines, short essay / 5 sentences): provide 2 options (1 correct sentence/verse/paragraph + 1 clearly wrong one) so the student can click the correct one instead of typing.`
        : '';

      const prompt = `You are a textbook digitization assistant for an Indian ICSE school app (Class ${Number(body.classLevel) || 4}, Subject: ${subjectNameStr}, Term: ${String(body.term || 'Term 1')}${body.ribbon ? `, ${String(body.ribbon)}` : ''}).
You are given ${chapterParts.length} CHAPTER READING page image(s) (imageIndex 0 to ${Math.max(0, chapterParts.length - 1)}) followed by ${activityParts.length} ACTIVITY/EXERCISE page image(s).
Extract EVERYTHING accurately in the original script/language (English, Hindi, Malayalam, etc.) into strict JSON with this exact shape:
{
  "title": "Chapter or Poem title",
  "subtitle": "Short description or author name",
  "kind": "chapter" or "poem",
  "storyText": "Complete reading passage or poem lines from the CHAPTER READING pages only, separated by blank lines between paragraphs/stanzas.",
  "wordMeanings": [{ "term": "word", "meaning": "meaning" }],
  "illustrations": [{ "imageIndex": 0, "label": "short label", "box": [ymin, xmin, ymax, xmax] }],
  "activities": [
    {
      "badge": "A",
      "title": "Activity section title",
      "subtitle": "Short instruction",
      "questions": [
        {
          "prompt": "Clear MCQ question derived from the ACTIVITY/EXERCISE pages (or chapter if no separate activity pages)",
          "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
          "correctIndex": 0,
          "explanation": "Brief answer explanation"
        }
      ]
    }
  ],
  "examQuestions": [
    { "section": "A", "prompt": "Exam question", "modelAnswer": "Short accurate answer", "options": ["Option 1", "Option 2"], "correctIndex": 0, "marks": 2 }
  ]
}
Rules:
- For "illustrations", use normalized bounding boxes [ymin, xmin, ymax, xmax] from 0 to 1000 tightly wrapping distinct story pictures/diagrams from the CHAPTER READING pages.
- Turn ALL exercises/activities on the ACTIVITY/EXERCISE pages into interactive MCQs in "activities" (aim for 4 options each, accurate correctIndex).
- Also include 4-6 comprehension/exam questions in "examQuestions".${indicExamRule}
- Return ONLY valid JSON.`;

      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(process.env.GEMINI_MODEL || GEMINI_MODEL)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const contentParts = [{ text: prompt }];
      if (chapterParts.length > 0) {
        contentParts.push({ text: '--- CHAPTER READING PAGES ---' }, ...chapterParts);
      }
      if (activityParts.length > 0) {
        contentParts.push({ text: '--- ACTIVITY / EXERCISE PAGES ---' }, ...activityParts);
      }
      const parseAiJson = (text) => {
        let s = String(text || '').trim();
        s = s.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
        const start = s.indexOf('{');
        const end = s.lastIndexOf('}');
        if (start >= 0 && end > start) s = s.slice(start, end + 1);
        try {
          return JSON.parse(s);
        } catch {
          // Repair common LLM JSON glitches: trailing commas & unquoted keys
          let repaired = s
            .replace(/,\s*([}\]])/g, '$1')
            .replace(/([{,]\s*)([a-zA-Z_][a-zA-Z0-9_]*)\s*:/g, '$1"$2":');
          return JSON.parse(repaired);
        }
      };

      const callGemini = async (temp = 0.1) => {
        const gRes = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: contentParts }],
            generationConfig: {
              responseMimeType: 'application/json',
              temperature: temp,
              maxOutputTokens: 8192,
            },
          }),
        });
        const gJson = await gRes.json().catch(() => ({}));
        if (!gRes.ok) {
          throw new Error(gJson?.error?.message || `Gemini API request failed (${gRes.status}).`);
        }
        const candidate = gJson?.candidates?.[0];
        const rawText = candidate?.content?.parts?.[0]?.text || '';
        return { rawText, finishReason: candidate?.finishReason };
      };

      let extracted;
      let lastParseErr = null;
      for (const temp of [0.1, 0]) {
        const { rawText, finishReason } = await callGemini(temp);
        if (!rawText) {
          return sendJson(res, 502, { message: 'Gemini returned an empty response.' });
        }
        try {
          extracted = parseAiJson(rawText);
          lastParseErr = null;
          break;
        } catch (err) {
          lastParseErr = err;
          if (finishReason === 'MAX_TOKENS') {
            return sendJson(res, 502, {
              message:
                'The chapter had too many pages for a single AI pass. Please upload fewer pages at a time (e.g. 2–3 pages) and retry.',
            });
          }
        }
      }

      if (!extracted) {
        return sendJson(res, 502, {
          message: `AI returned invalid JSON (${lastParseErr?.message || 'parse error'}). Please click retry once.`,
        });
      }

      logAudit(actor.id, 'AI_EXTRACT_CHAPTER', 'chapters', null, {
        model: GEMINI_MODEL,
        imagesCount: inlineParts.length,
        title: extracted?.title || '',
      });

      return sendJson(res, 200, { extracted });
    }

    /* -------------------- SERVE UPLOADED CHAPTER IMAGES -------------------- */
    if (method === 'GET' && pathname.startsWith('/images/uploads/')) {
      const safeName = path.basename(pathname);
      const filePath = path.join(UPLOADS_DIR, safeName);
      if (!fs.existsSync(filePath)) {
        return sendJson(res, 404, { message: 'Image not found' });
      }
      const ext = path.extname(safeName).toLowerCase();
      const mime =
        ext === '.png'
          ? 'image/png'
          : ext === '.webp'
            ? 'image/webp'
            : ext === '.gif'
              ? 'image/gif'
              : 'image/jpeg';
      res.writeHead(200, {
        'Content-Type': mime,
        'Cache-Control': 'public, max-age=31536000',
        'Access-Control-Allow-Origin': process.env.CORS_ORIGIN || '*',
      });
      return fs.createReadStream(filePath).pipe(res);
    }

    /* -------------------- ADMIN IMAGE UPLOAD (SAVED TO public/images/uploads/) -------------------- */
    if (method === 'POST' && pathname === '/api/admin/upload-image') {
      const actor = requireAuth(req, res);
      if (!actor) return;
      if (!requireRoles(actor, ['super_admin', 'admin', 'teacher'], res)) return;
      const { filename, dataUrl } = await readBody(req);
      if (!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) {
        return sendJson(res, 400, { message: 'Please provide a valid image file (PNG, JPG, WebP).' });
      }
      const match = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp|gif);base64,(.+)$/i);
      if (!match) {
        return sendJson(res, 400, { message: 'Unsupported image format. Use PNG, JPG, or WebP.' });
      }
      const ext = match[1].toLowerCase() === 'jpeg' ? 'jpg' : match[1].toLowerCase();
      const buffer = Buffer.from(match[2], 'base64');
      if (buffer.length > 8 * 1024 * 1024) {
        return sendJson(res, 400, { message: 'Image exceeds 8 MB limit.' });
      }
      const baseSlug = String(filename || 'chapter-page')
        .replace(/\.[^.]+$/, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 40) || 'chapter-page';
      const savedName = `${Date.now()}-${crypto.randomBytes(3).toString('hex')}-${baseSlug}.${ext}`;
      fs.writeFileSync(path.join(UPLOADS_DIR, savedName), buffer);
      const url = `/images/uploads/${savedName}`;
      logAudit(actor.id, 'UPLOAD_CHAPTER_IMAGE', 'learning_resources', savedName, { url, bytes: buffer.length });
      return sendJson(res, 201, { url, filename: savedName });
    }

    /* -------------------- EASY CHAPTER CREATE / UPDATE -------------------- */
    if (method === 'POST' && pathname === '/api/admin/chapters/easy') {
      const actor = requireAuth(req, res);
      if (!actor) return;
      if (!requireRoles(actor, ['super_admin', 'admin', 'teacher'], res)) return;
      const body = await readBody(req);
      const imageUrls = Array.isArray(body.imageUrls)
        ? body.imageUrls.map(String).filter(Boolean)
        : [];
      let title = String(body.title || '').trim();
      const subjectId = String(body.subjectId || '').trim();
      if (!subjectId) {
        return sendJson(res, 400, { message: 'Subject is required.' });
      }
      if (!title) {
        if (imageUrls[0]) {
          const base = path
            .basename(imageUrls[0], path.extname(imageUrls[0]))
            .replace(/^\d+-[a-f0-9]+-/, '')
            .replace(/[-_]+/g, ' ')
            .trim();
          title = base ? base.replace(/\b\w/g, (c) => c.toUpperCase()) : `Chapter ${Number(body.chapterNumber) || 1}`;
        } else {
          title = `Chapter ${Number(body.chapterNumber) || 1}`;
        }
      }
      const classLevel = Math.max(1, Math.min(12, Number(body.classLevel) || 4));
      const chapterNumber = Number(body.chapterNumber) || 1;
      const term = String(body.term || 'Term 1').trim();
      const ribbon = body.ribbon ? String(body.ribbon).trim() : null;
      const kind = body.kind === 'poem' ? 'poem' : 'chapter';
      const subtitle = String(body.subtitle || '').trim();
      const emoji = String(body.emoji || '').trim();
      const storyText = String(body.storyText || '').trim();
      const allowedTargets = ['learn', 'practice', 'challenge', 'exam', 'ai-tutor'];
      const targetModules = Array.isArray(body.targetModules)
        ? body.targetModules.map(String).filter((t) => allowedTargets.includes(t))
        : ['learn'];
      const isPublished = body.isPublished === false ? 0 : 1;

      const subRow = db.prepare(`SELECT id, slug, name FROM subjects WHERE id = ? OR slug = ?`).get(subjectId, subjectId);
      if (!subRow) {
        return sendJson(res, 400, { message: 'Selected subject not found.' });
      }
      const clsRow = db.prepare(`SELECT id FROM classes WHERE level = ? ORDER BY section LIMIT 1`).get(classLevel);
      const classId = clsRow?.id || null;

      // Auto-resolve or create matching textbook (e.g. Ribbon English – Term 1)
      let tbTitle = ribbon
        ? `${ribbon} ${subRow.name} – ${term}`
        : `${subRow.name} – Class ${classLevel} (${term})`;
      let tbRow = db
        .prepare(`SELECT id FROM textbooks WHERE subject_id = ? AND lower(title) = lower(?) LIMIT 1`)
        .get(subRow.id, tbTitle);
      if (!tbRow && ribbon) {
        // Match existing seeded Ribbon English – Term X textbooks
        const ribbonNum = ribbon.replace(/\D+/g, '');
        tbRow = db
          .prepare(`SELECT id FROM textbooks WHERE subject_id = ? AND title LIKE ? LIMIT 1`)
          .get(subRow.id, `%Ribbon%Term ${ribbonNum}%`);
      }
      if (!tbRow) {
        tbRow = db
          .prepare(`SELECT id FROM textbooks WHERE subject_id = ? AND (class_id = ? OR class_id IS NULL) LIMIT 1`)
          .get(subRow.id, classId);
      }
      const textbookId = tbRow ? tbRow.id : crypto.randomUUID();
      if (!tbRow) {
        db.prepare(
          `INSERT INTO textbooks (id, subject_id, class_id, title, is_active) VALUES (?, ?, ?, ?, 1)`
        ).run(textbookId, subRow.id, classId, tbTitle);
      }

      const requestedId =
        typeof body.id === 'string' && /^[a-zA-Z0-9_-]{3,80}$/.test(body.id.trim())
          ? body.id.trim()
          : '';
      const chapterId =
        requestedId || `ch-${subRow.slug}-c${classLevel}-${chapterNumber}-${Date.now().toString(36)}`;
      // Remove from hidden built-in list if re-imported/edited into DB
      if (requestedId) {
        try {
          const parsedHidden = JSON.parse(getSetting('hidden_builtin_chapter_ids', '[]'));
          if (Array.isArray(parsedHidden) && parsedHidden.includes(requestedId)) {
            const nextHidden = parsedHidden.map(String).filter((x) => x !== requestedId);
            db.prepare(
              `INSERT OR REPLACE INTO app_settings (key, value, updated_at) VALUES ('hidden_builtin_chapter_ids', ?, datetime('now'))`
            ).run(JSON.stringify(nextHidden));
          }
        } catch {}
        // Clear any prior row with same ID before re-inserting cleanly
        db.prepare(`DELETE FROM chapters WHERE id = ?`).run(requestedId);
      }
      db.prepare(
        `INSERT INTO chapters (id, textbook_id, subject_id, class_level, term, ribbon, chapter_number, kind, title, subtitle, emoji, story_text, image_urls_json, target_modules_json, sort_order, is_published)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).run(
        chapterId,
        textbookId,
        subRow.id,
        classLevel,
        term,
        ribbon,
        chapterNumber,
        kind,
        title,
        subtitle,
        emoji,
        storyText,
        JSON.stringify(imageUrls),
        JSON.stringify(targetModules),
        Math.round(chapterNumber),
        isPublished
      );

      // Sync corresponding Lesson + Learning Resources + Word Meanings + Quizzes + Exam Questions
      const wordMeanings = Array.isArray(body.wordMeanings) ? body.wordMeanings : [];
      const croppedIllustrations = Array.isArray(body.croppedIllustrations)
        ? body.croppedIllustrations
        : [];
      const activities = Array.isArray(body.activities) ? body.activities : [];
      const examQuestions = Array.isArray(body.examQuestions) ? body.examQuestions : [];

      const lessonId = `les-${chapterId}`;
      db.prepare(
        `INSERT INTO lessons (id, chapter_id, title, content_json, duration_min, xp_reward, is_published, created_by)
         VALUES (?, ?, ?, ?, 10, 30, ?, ?)`
      ).run(
        lessonId,
        chapterId,
        title,
        JSON.stringify({
          storyText,
          imageUrls,
          croppedIllustrations,
          wordMeanings,
          ribbon,
          term,
          targetModules,
        }),
        isPublished,
        actor.id
      );
      imageUrls.forEach((url, idx) => {
        db.prepare(
          `INSERT INTO learning_resources (id, lesson_id, resource_type, url, label, sort_order)
           VALUES (?, ?, 'image', ?, ?, ?)`
        ).run(crypto.randomUUID(), lessonId, url, `${title} — Page ${idx + 1}`, idx + 1);
      });

      // Save extracted / custom interactive Quiz Activities -> quizzes + quiz_questions
      activities.forEach((act, aIdx) => {
        const qs = Array.isArray(act?.questions) ? act.questions : [];
        if (qs.length === 0) return;
        const quizId = `qz-${chapterId}-${aIdx + 1}`;
        db.prepare(
          `INSERT INTO quizzes (id, chapter_id, badge, title, subtitle, quiz_type, sort_order, is_published)
           VALUES (?, ?, ?, ?, ?, 'mcq', ?, ?)`
        ).run(
          quizId,
          chapterId,
          String(act.badge || String.fromCharCode(65 + aIdx)),
          String(act.title || `Activity ${aIdx + 1}`),
          String(act.subtitle || ''),
          aIdx + 1,
          isPublished
        );
        qs.forEach((qq, qIdx) => {
          const opts = Array.isArray(qq?.options) ? qq.options.map(String).filter(Boolean) : [];
          if (!qq?.prompt || opts.length < 2) return;
          db.prepare(
            `INSERT INTO quiz_questions (id, quiz_id, prompt, options_json, correct_index, explanation, image_url, xp, sort_order)
             VALUES (?, ?, ?, ?, ?, ?, ?, 15, ?)`
          ).run(
            crypto.randomUUID(),
            quizId,
            String(qq.prompt),
            JSON.stringify(opts),
            Math.max(0, Math.min(opts.length - 1, Number(qq.correctIndex) || 0)),
            String(qq.explanation || ''),
            qq.imageUrl ? String(qq.imageUrl) : null,
            qIdx + 1
          );
        });
      });

      // Save extracted / custom written Exam Questions -> exams + exam_questions
      if (examQuestions.length > 0) {
        const examId = `exam-${chapterId}`;
        const totalMarks = examQuestions.reduce((sum, eq) => sum + (Number(eq?.marks) || 1), 0);
        db.prepare(
          `INSERT INTO exams (id, title, school_name, subject_id, class_id, term, total_marks, duration_minutes, instructions_json, is_published, created_by)
           VALUES (?, ?, 'BrightPath ICSE', ?, ?, ?, ?, 30, '[]', ?, ?)`
        ).run(examId, `${title} — Practice Paper`, subRow.id, classId, term, totalMarks, isPublished, actor.id);
        examQuestions.forEach((eq, idx) => {
          if (!eq?.prompt) return;
          const eqOpts = Array.isArray(eq.options)
            ? eq.options.map(String).filter(Boolean)
            : [];
          const hasMcqOpts = eqOpts.length >= 2;
          const eqCorrect = hasMcqOpts
            ? Math.max(0, Math.min(eqOpts.length - 1, Number(eq.correctIndex) || 0))
            : undefined;
          db.prepare(
            `INSERT INTO exam_questions (id, exam_id, section, question_type, prompt, options_json, answer_json, marks, sort_order)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
          ).run(
            crypto.randomUUID(),
            examId,
            String(eq.section || 'A'),
            hasMcqOpts ? 'mcq' : 'written',
            String(eq.prompt),
            JSON.stringify(hasMcqOpts ? eqOpts : []),
            JSON.stringify({
              modelAnswer: String(eq.modelAnswer || (hasMcqOpts ? eqOpts[eqCorrect] : '')),
              ...(hasMcqOpts ? { correctIndex: eqCorrect } : {}),
            }),
            Number(eq.marks) || 1,
            idx + 1
          );
        });
      }

      logAudit(actor.id, 'CREATE_EASY_CHAPTER', 'chapters', chapterId, {
        title,
        subject: subRow.name,
        chapterNumber,
        term,
        ribbon,
        imagesCount: imageUrls.length,
        quizCount: activities.length,
        examQuestionsCount: examQuestions.length,
        targetModules,
      });

      const created = db.prepare(`SELECT * FROM chapters WHERE id = ?`).get(chapterId);
      return sendJson(res, 201, { item: created });
    }

    if (method === 'PATCH' && /^\/api\/admin\/chapters\/easy\/[^/]+$/.test(pathname)) {
      const actor = requireAuth(req, res);
      if (!actor) return;
      if (!requireRoles(actor, ['super_admin', 'admin', 'teacher'], res)) return;
      const chapterId = pathname.split('/').pop();
      const existing = db.prepare(`SELECT * FROM chapters WHERE id = ?`).get(chapterId);
      if (!existing) return sendJson(res, 404, { message: 'Chapter not found.' });

      const body = await readBody(req);
      const imageUrls = Array.isArray(body.imageUrls)
        ? body.imageUrls.map(String).filter(Boolean)
        : undefined;
      const allowedTargets = ['learn', 'practice', 'challenge', 'exam', 'ai-tutor'];
      const targetModules = Array.isArray(body.targetModules)
        ? body.targetModules.map(String).filter((t) => allowedTargets.includes(t))
        : undefined;

      const nextSubjectId = body.subjectId ?? existing.subject_id;
      const nextClassLevel =
        body.classLevel !== undefined ? Number(body.classLevel) : Number(existing.class_level) || 4;
      const nextTerm = body.term ?? existing.term;
      const nextRibbon = body.ribbon === undefined ? existing.ribbon : body.ribbon || null;

      // Keep textbook_id aligned when classLevel, subjectId, term, or ribbon changes
      let nextTextbookId = existing.textbook_id;
      const subRow = db
        .prepare(`SELECT id, slug, name FROM subjects WHERE id = ? OR slug = ?`)
        .get(nextSubjectId, nextSubjectId);
      const clsRow = db
        .prepare(`SELECT id FROM classes WHERE level = ? ORDER BY section LIMIT 1`)
        .get(nextClassLevel);
      if (subRow && (nextClassLevel !== Number(existing.class_level) || nextSubjectId !== existing.subject_id || nextTerm !== existing.term || nextRibbon !== existing.ribbon)) {
        const classId = clsRow?.id || null;
        const tbTitle = nextRibbon
          ? `${nextRibbon} ${subRow.name} – ${nextTerm}`
          : `${subRow.name} – Class ${nextClassLevel} (${nextTerm})`;
        let tbRow = db
          .prepare(`SELECT id FROM textbooks WHERE subject_id = ? AND class_id IS ? AND lower(title) = lower(?) LIMIT 1`)
          .get(subRow.id, classId, tbTitle);
        if (!tbRow && nextRibbon && nextClassLevel === 4) {
          const ribbonNum = String(nextRibbon).replace(/\D+/g, '');
          tbRow = db
            .prepare(`SELECT id FROM textbooks WHERE subject_id = ? AND class_id IS ? AND title LIKE ? LIMIT 1`)
            .get(subRow.id, classId, `%Ribbon%Term ${ribbonNum}%`);
        }
        if (!tbRow) {
          tbRow = db
            .prepare(`SELECT id FROM textbooks WHERE subject_id = ? AND class_id IS ? LIMIT 1`)
            .get(subRow.id, classId);
        }
        if (tbRow) {
          nextTextbookId = tbRow.id;
        } else {
          nextTextbookId = crypto.randomUUID();
          db.prepare(
            `INSERT INTO textbooks (id, subject_id, class_id, title, is_active) VALUES (?, ?, ?, ?, 1)`
          ).run(nextTextbookId, subRow.id, classId, tbTitle);
        }
      }

      db.prepare(
        `UPDATE chapters
         SET textbook_id = ?, subject_id = ?, class_level = ?, term = ?, ribbon = ?, chapter_number = ?, kind = ?,
             title = ?, subtitle = ?, emoji = ?, story_text = ?, image_urls_json = ?, target_modules_json = ?, is_published = ?
         WHERE id = ?`
      ).run(
        nextTextbookId,
        subRow ? subRow.id : nextSubjectId,
        nextClassLevel,
        nextTerm,
        nextRibbon,
        body.chapterNumber !== undefined ? Number(body.chapterNumber) : existing.chapter_number,
        body.kind ?? existing.kind,
        body.title ? String(body.title).trim() : existing.title,
        body.subtitle !== undefined ? String(body.subtitle).trim() : existing.subtitle,
        body.emoji ?? existing.emoji,
        body.storyText !== undefined ? String(body.storyText).trim() : existing.story_text,
        imageUrls ? JSON.stringify(imageUrls) : existing.image_urls_json,
        targetModules ? JSON.stringify(targetModules) : existing.target_modules_json,
        body.isPublished !== undefined ? (body.isPublished ? 1 : 0) : existing.is_published,
        chapterId
      );

      logAudit(actor.id, 'UPDATE_EASY_CHAPTER', 'chapters', chapterId, { title: body.title ?? existing.title });
      const updated = db.prepare(`SELECT * FROM chapters WHERE id = ?`).get(chapterId);
      return sendJson(res, 200, { item: updated });
    }

    /* -------------------- ACADEMIC MANAGEMENT CRUD -------------------- */
    const acadMatch = pathname.match(/^\/api\/admin\/academic\/([a-z_]+)(?:\/([^/]+))?$/);
    if (acadMatch) {
      const actor = requireAuth(req, res);
      if (!actor) return;
      if (!requireRoles(actor, ['super_admin', 'admin', 'teacher'], res)) return;
      const [, entity, itemId] = acadMatch;
      const allowedCols = ACADEMIC_ENTITIES[entity];
      if (!allowedCols) return sendJson(res, 404, { message: `Unknown entity: ${entity}` });

      if (method === 'POST' && !itemId) {
        const payload = await readBody(req);
        const id = payload.id || crypto.randomUUID();
        const cols = ['id', ...allowedCols.filter((c) => c in payload)];
        const vals = cols.map((c) => {
          if (c === 'id') return id;
          const v = payload[c];
          if (typeof v === 'boolean') return v ? 1 : 0;
          if (v && typeof v === 'object') return JSON.stringify(v);
          return v ?? null;
        });
        const placeholders = cols.map(() => '?').join(', ');
        db.prepare(`INSERT INTO ${entity} (${cols.join(', ')}) VALUES (${placeholders})`).run(...vals);
        logAudit(actor.id, `CREATE_${entity.toUpperCase()}`, entity, id, payload);
        const created = db.prepare(`SELECT * FROM ${entity} WHERE id = ?`).get(id);
        return sendJson(res, 201, { item: created });
      }

      if (method === 'PATCH' && itemId) {
        const payload = await readBody(req);
        const cols = allowedCols.filter((c) => c in payload);
        if (cols.length === 0) return sendJson(res, 400, { message: 'No updatable fields provided.' });
        const setSql = cols.map((c) => `${c} = ?`).join(', ');
        const vals = cols.map((c) => {
          const v = payload[c];
          if (typeof v === 'boolean') return v ? 1 : 0;
          if (v && typeof v === 'object') return JSON.stringify(v);
          return v ?? null;
        });
        db.prepare(`UPDATE ${entity} SET ${setSql} WHERE id = ?`).run(...vals, itemId);
        logAudit(actor.id, `UPDATE_${entity.toUpperCase()}`, entity, itemId, payload);
        const updated = db.prepare(`SELECT * FROM ${entity} WHERE id = ?`).get(itemId);
        return sendJson(res, 200, { item: updated });
      }

      if (method === 'DELETE' && itemId) {
        db.prepare(`DELETE FROM ${entity} WHERE id = ?`).run(itemId);
        logAudit(actor.id, `DELETE_${entity.toUpperCase()}`, entity, itemId);
        return sendJson(res, 200, { ok: true });
      }
    }

    /* -------------------- SPA STATIC ASSETS FALLBACK (ALL-IN-ONE HOSTING) -------------------- */
    if ((method === 'GET' || method === 'HEAD') && !pathname.startsWith('/api/') && fs.existsSync(DIST_INDEX)) {
      let decodedPath = pathname;
      try {
        decodedPath = decodeURIComponent(pathname);
      } catch {
        return sendJson(res, 400, { message: 'Invalid URL path.' });
      }
      const relative = decodedPath.replace(/^\/+/, '');
      const candidate = path.resolve(DIST_DIR, relative);
      const distRootWithSep = DIST_DIR.endsWith(path.sep) ? DIST_DIR : DIST_DIR + path.sep;
      if (candidate.startsWith(distRootWithSep) && fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        return serveDistFile(res, candidate, false);
      }
      return serveDistFile(res, DIST_INDEX, true);
    }

    return sendJson(res, 404, { message: `Endpoint not found: ${method} ${pathname}` });
  } catch (err) {
    console.error('[api error]', err);
    return sendJson(res, 500, { message: err instanceof Error ? err.message : 'Internal server error' });
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[BrightPath API] Listening on http://0.0.0.0:${PORT}`);
});
