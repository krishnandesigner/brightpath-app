import crypto from 'node:crypto';
import { hashPassword } from './auth.mjs';
import { db, initSchema } from './db.mjs';

export function seedDatabase() {
  initSchema();

  // 1. Default App Settings — Public Registration DISABLED initially!
  db.prepare(
    `INSERT OR IGNORE INTO app_settings (key, value) VALUES ('public_registration_enabled', 'false')`
  ).run();

  // 2. Five Required Roles
  const roles = [
    ['super_admin', 'Super Admin', 'Full platform control including Admin management and system settings'],
    ['admin', 'Admin', 'User management, registration approvals, and academic management'],
    ['teacher', 'Teacher', 'Academic content management (lessons, quizzes, exams, challenges)'],
    ['parent', 'Parent', 'View linked student progress and insights'],
    ['student', 'Student', 'Access learning, practice quizzes, exams, AI tutor, and challenges'],
  ];
  const insertRole = db.prepare(
    `INSERT OR IGNORE INTO roles (code, label, description) VALUES (?, ?, ?)`
  );
  for (const r of roles) insertRole.run(...r);

  // 3. Initial Academic Year (2026–27)
  const existingYear = db
    .prepare(`SELECT id FROM academic_years WHERE name = '2026–27'`)
    .get();
  const yearId = existingYear?.id ?? 'ay-2026-27';
  if (!existingYear) {
    db.prepare(
      `INSERT INTO academic_years (id, name, start_date, end_date, is_active) VALUES (?, '2026–27', '2026-06-01', '2027-03-31', 1)`
    ).run(yearId);
  }

  // 4. Classes 1–5 ICSE (single-school ICSE, expandable)
  const insertClass = db.prepare(
    `INSERT OR IGNORE INTO classes (id, level, name, section, academic_year_id, is_active) VALUES (?, ?, ?, 'A', ?, 1)`
  );
  for (let lvl = 1; lvl <= 5; lvl += 1) {
    insertClass.run(`cls-c${lvl}-a`, lvl, `Class ${lvl}`, yearId);
  }

  // 5. Core Subjects
  const subjects = [
    ['sub-english', 'english', 'English', '📖', '#EEF6F1', '#4E8A6E'],
    ['sub-hindi', 'hindi', 'Hindi', '🪔', '#FEF2E8', '#C46A2C'],
    ['sub-malayalam', 'malayalam', 'Malayalam', '🌺', '#F4F1FC', '#7A739C'],
    ['sub-maths', 'maths', 'Maths', '🔢', '#ECF4FD', '#567996'],
    ['sub-science', 'science', 'Science', '🔬', '#EFF7F6', '#4D8E88'],
    ['sub-social', 'social', 'Social Studies', '🌍', '#FEF9E6', '#9A884A'],
    ['sub-computer', 'computer', 'Computer', '💻', '#F5F7FA', '#4B5563'],
    ['sub-evs', 'evs', '(EVS) Environmental Studies', '🌱', '#EEF6EC', '#4E8A6E'],
  ];
  const insertSubject = db.prepare(
    `INSERT OR IGNORE INTO subjects (id, slug, name, emoji, bg_color, accent_color, is_active) VALUES (?, ?, ?, ?, ?, ?, 1)`
  );
  for (const s of subjects) insertSubject.run(...s);

  // 6. Core Prescribed Textbooks & Editions (Class 4 ICSE)
  const textbooks = [
    ['tb-eng-c4-r1', 'sub-english', 'cls-c4-a', 'Ribbon English – Term 1', 'Oxford / ICSE'],
    ['tb-eng-c4-r2', 'sub-english', 'cls-c4-a', 'Ribbon English – Term 2', 'Oxford / ICSE'],
    ['tb-eng-c4-r3', 'sub-english', 'cls-c4-a', 'Ribbon English – Term 3', 'Oxford / ICSE'],
    ['tb-hi-c4', 'sub-hindi', 'cls-c4-a', 'चाँदनी (Chandni Hindi Class 4)', 'ICSE'],
    ['tb-ml-c4', 'sub-malayalam', 'cls-c4-a', 'മലയാളം പാഠപുസ്തകം (Class 4)', 'ICSE'],
  ];
  const insertTb = db.prepare(
    `INSERT OR IGNORE INTO textbooks (id, subject_id, class_id, title, publisher, is_active) VALUES (?, ?, ?, ?, ?, 1)`
  );
  const insertEd = db.prepare(
    `INSERT OR IGNORE INTO textbook_editions (id, textbook_id, edition_label, published_year, is_current) VALUES (?, ?, ?, ?, 1)`
  );
  for (const tb of textbooks) {
    insertTb.run(...tb);
    insertEd.run(`ed-${tb[0]}-2026`, tb[0], '2026–27 Edition', 2026);
  }

  // 7. Initial Super Admin Account ONLY (zero fake demo students!)
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@brightpath.local').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123';
  const existingAdmin = db
    .prepare(`SELECT id FROM users WHERE role = 'super_admin' LIMIT 1`)
    .get();

  if (!existingAdmin) {
    const adminId = crypto.randomUUID();
    db.prepare(
      `INSERT INTO users (id, full_name, email, password_hash, role, status, avatar_emoji, must_set_password)
       VALUES (?, 'BrightPath Super Admin', ?, ?, 'super_admin', 'active', '🛡️', 0)`
    ).run(adminId, adminEmail, hashPassword(adminPassword));

    db.prepare(
      `INSERT INTO audit_logs (id, actor_id, action, entity_type, entity_id, metadata_json)
       VALUES (?, ?, 'SEED_SUPER_ADMIN', 'users', ?, ?)`
    ).run(
      crypto.randomUUID(),
      adminId,
      adminId,
      JSON.stringify({ email: adminEmail })
    );
    console.log(`[seed] Created initial Super Admin: ${adminEmail} (change password after first login)`);
  }
}

// Allow running directly: node backend/seed.mjs
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase();
  console.log('[seed] Database initialized successfully.');
}
