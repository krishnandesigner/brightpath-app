import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'brightpath.db');

fs.mkdirSync(DATA_DIR, { recursive: true });

export const db = new DatabaseSync(DB_PATH);
db.exec('PRAGMA foreign_keys = ON;');
db.exec('PRAGMA journal_mode = WAL;');

export function initSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS app_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS roles (
      code TEXT PRIMARY KEY,
      label TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS academic_years (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL UNIQUE,
      start_date TEXT,
      end_date TEXT,
      is_active INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS classes (
      id TEXT PRIMARY KEY,
      level INTEGER NOT NULL CHECK (level BETWEEN 1 AND 12),
      name TEXT NOT NULL,
      section TEXT NOT NULL DEFAULT 'A',
      academic_year_id TEXT REFERENCES academic_years(id) ON DELETE SET NULL,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE (level, section, academic_year_id)
    );

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT,
      role TEXT NOT NULL REFERENCES roles(code),
      status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'pending', 'rejected', 'inactive')),
      avatar_emoji TEXT NOT NULL DEFAULT '🦄',
      class_id TEXT REFERENCES classes(id) ON DELETE SET NULL,
      points INTEGER NOT NULL DEFAULT 0 CHECK (points >= 0),
      streak INTEGER NOT NULL DEFAULT 0 CHECK (streak >= 0),
      challenges_won INTEGER NOT NULL DEFAULT 0 CHECK (challenges_won >= 0),
      must_set_password INTEGER NOT NULL DEFAULT 0,
      created_by TEXT REFERENCES users(id) ON DELETE SET NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_users_role_status ON users(role, status);
    CREATE INDEX IF NOT EXISTS idx_users_class_id ON users(class_id);

    CREATE TABLE IF NOT EXISTS user_invitations (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      token_hash TEXT NOT NULL UNIQUE,
      purpose TEXT NOT NULL DEFAULT 'invite' CHECK (purpose IN ('invite', 'reset')),
      expires_at TEXT NOT NULL,
      used_at TEXT,
      created_by TEXT REFERENCES users(id) ON DELETE SET NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS registration_requests (
      id TEXT PRIMARY KEY,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      requested_role TEXT NOT NULL DEFAULT 'student' REFERENCES roles(code),
      class_id TEXT REFERENCES classes(id) ON DELETE SET NULL,
      avatar_emoji TEXT NOT NULL DEFAULT '🦄',
      status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
      review_note TEXT,
      reviewed_by TEXT REFERENCES users(id) ON DELETE SET NULL,
      reviewed_at TEXT,
      created_user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_reg_requests_status ON registration_requests(status, created_at);

    CREATE TABLE IF NOT EXISTS parent_student_links (
      parent_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      student_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      relationship TEXT NOT NULL DEFAULT 'Parent',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (parent_id, student_id)
    );

    CREATE TABLE IF NOT EXISTS subjects (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      emoji TEXT NOT NULL DEFAULT '📘',
      bg_color TEXT NOT NULL DEFAULT '#EEF6F1',
      accent_color TEXT NOT NULL DEFAULT '#4E8A6E',
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS textbooks (
      id TEXT PRIMARY KEY,
      subject_id TEXT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
      class_id TEXT REFERENCES classes(id) ON DELETE SET NULL,
      title TEXT NOT NULL,
      publisher TEXT NOT NULL DEFAULT '',
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS textbook_editions (
      id TEXT PRIMARY KEY,
      textbook_id TEXT NOT NULL REFERENCES textbooks(id) ON DELETE CASCADE,
      edition_label TEXT NOT NULL,
      published_year INTEGER,
      is_current INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS chapters (
      id TEXT PRIMARY KEY,
      textbook_id TEXT NOT NULL REFERENCES textbooks(id) ON DELETE CASCADE,
      term TEXT,
      chapter_number REAL NOT NULL DEFAULT 1,
      kind TEXT NOT NULL DEFAULT 'chapter' CHECK (kind IN ('chapter', 'poem')),
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL DEFAULT '',
      emoji TEXT NOT NULL DEFAULT '📖',
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );`);

  // Safe additive migrations for Easy Chapter Creation (images, ribbon, targets)
  const chapterCols = db
    .prepare(`PRAGMA table_info(chapters)`)
    .all()
    .map((c) => c.name);
  const addCol = (name, def) => {
    if (!chapterCols.includes(name)) {
      db.exec(`ALTER TABLE chapters ADD COLUMN ${name} ${def};`);
    }
  };
  addCol('subject_id', 'TEXT');
  addCol('class_level', 'INTEGER NOT NULL DEFAULT 4');
  addCol('ribbon', 'TEXT');
  addCol('image_urls_json', "TEXT NOT NULL DEFAULT '[]'");
  addCol('story_text', "TEXT NOT NULL DEFAULT ''");
  addCol(
    'target_modules_json',
    `TEXT NOT NULL DEFAULT '["learn","practice","challenge","exam","ai-tutor"]'`
  );

  db.exec(`
    CREATE TABLE IF NOT EXISTS topics (
      id TEXT PRIMARY KEY,
      chapter_id TEXT NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      summary TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS lessons (
      id TEXT PRIMARY KEY,
      chapter_id TEXT NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
      topic_id TEXT REFERENCES topics(id) ON DELETE SET NULL,
      title TEXT NOT NULL,
      content_json TEXT NOT NULL DEFAULT '{}',
      duration_min INTEGER NOT NULL DEFAULT 5,
      xp_reward INTEGER NOT NULL DEFAULT 30,
      is_published INTEGER NOT NULL DEFAULT 1,
      created_by TEXT REFERENCES users(id) ON DELETE SET NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS learning_resources (
      id TEXT PRIMARY KEY,
      lesson_id TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
      resource_type TEXT NOT NULL CHECK (resource_type IN ('image', 'audio', 'pdf', 'link')),
      url TEXT NOT NULL,
      label TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS quizzes (
      id TEXT PRIMARY KEY,
      chapter_id TEXT NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
      badge TEXT NOT NULL DEFAULT 'A',
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL DEFAULT '',
      quiz_type TEXT NOT NULL DEFAULT 'mcq' CHECK (quiz_type IN ('mcq', 'match', 'order')),
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS quiz_questions (
      id TEXT PRIMARY KEY,
      quiz_id TEXT NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
      prompt TEXT NOT NULL,
      options_json TEXT NOT NULL DEFAULT '[]',
      correct_index INTEGER NOT NULL DEFAULT 0,
      explanation TEXT NOT NULL DEFAULT '',
      image_url TEXT,
      xp INTEGER NOT NULL DEFAULT 15,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS exams (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      school_name TEXT NOT NULL DEFAULT 'BrightPath ICSE',
      subject_id TEXT REFERENCES subjects(id) ON DELETE SET NULL,
      class_id TEXT REFERENCES classes(id) ON DELETE SET NULL,
      term TEXT NOT NULL DEFAULT 'Term 1',
      total_marks INTEGER NOT NULL DEFAULT 25,
      duration_minutes INTEGER NOT NULL DEFAULT 60,
      instructions_json TEXT NOT NULL DEFAULT '[]',
      is_published INTEGER NOT NULL DEFAULT 1,
      created_by TEXT REFERENCES users(id) ON DELETE SET NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS exam_questions (
      id TEXT PRIMARY KEY,
      exam_id TEXT NOT NULL REFERENCES exams(id) ON DELETE CASCADE,
      section TEXT NOT NULL DEFAULT 'A',
      question_type TEXT NOT NULL DEFAULT 'written',
      prompt TEXT NOT NULL,
      options_json TEXT NOT NULL DEFAULT '[]',
      answer_json TEXT NOT NULL DEFAULT '{}',
      marks REAL NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS student_chapter_progress (
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      chapter_id TEXT NOT NULL,
      subject_id TEXT NOT NULL,
      xp_earned INTEGER NOT NULL DEFAULT 0,
      completed_at TEXT NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (user_id, chapter_id)
    );

    CREATE TABLE IF NOT EXISTS student_results (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      result_type TEXT NOT NULL CHECK (result_type IN ('quiz', 'exam', 'challenge')),
      source_id TEXT NOT NULL DEFAULT '',
      subject_id TEXT NOT NULL DEFAULT 'english',
      score INTEGER NOT NULL,
      total INTEGER NOT NULL,
      xp_earned INTEGER NOT NULL DEFAULT 0,
      details_json TEXT NOT NULL DEFAULT '{}',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_student_results_user ON student_results(user_id, created_at);

    CREATE TABLE IF NOT EXISTS student_notes (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      chapter_id TEXT NOT NULL,
      chapter_title TEXT NOT NULL,
      content TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS challenges (
      id TEXT PRIMARY KEY,
      code TEXT NOT NULL UNIQUE,
      created_by TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      status TEXT NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'active', 'finished')),
      filter_summary TEXT NOT NULL DEFAULT 'Ribbon 1 · All chapters',
      question_ids_json TEXT NOT NULL DEFAULT '[]',
      current_index INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS challenge_participants (
      challenge_id TEXT NOT NULL REFERENCES challenges(id) ON DELETE CASCADE,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      participant_role TEXT NOT NULL DEFAULT 'guest' CHECK (participant_role IN ('host', 'guest')),
      score INTEGER NOT NULL DEFAULT 0,
      last_pick INTEGER,
      joined_at TEXT NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (challenge_id, user_id)
    );

    CREATE TABLE IF NOT EXISTS notifications (
      id TEXT PRIMARY KEY,
      user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
      recipient_email TEXT,
      title TEXT NOT NULL,
      body TEXT NOT NULL,
      notification_type TEXT NOT NULL DEFAULT 'info',
      is_read INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS audit_logs (
      id TEXT PRIMARY KEY,
      actor_id TEXT REFERENCES users(id) ON DELETE SET NULL,
      action TEXT NOT NULL,
      entity_type TEXT NOT NULL,
      entity_id TEXT,
      metadata_json TEXT NOT NULL DEFAULT '{}',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
}

export function getDbPath() {
  return DB_PATH;
}
