import { createServer } from "node:http";
import { readFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";

const root = dirname(fileURLToPath(import.meta.url));
const publicDir = join(root, "public");
const dataDir = join(root, "data");
const port = Number(process.env.PORT || 3000);

process.on("uncaughtException", (error) => {
  console.error("uncaughtException", error);
});
process.on("unhandledRejection", (error) => {
  console.error("unhandledRejection", error);
});

if (!existsSync(dataDir)) mkdirSync(dataDir, { recursive: true });
const db = new DatabaseSync(join(dataDir, "app.db"));

db.exec(`
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS teachers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  username TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS students (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  grade TEXT,
  school TEXT,
  target_score INTEGER,
  current_score INTEGER,
  target_exam_date TEXT,
  notes TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS topics (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE,
  sort_order INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS knowledge_points (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  topic_id INTEGER NOT NULL REFERENCES topics(id),
  parent_id INTEGER REFERENCES knowledge_points(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  description TEXT
);
CREATE TABLE IF NOT EXISTS questions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  topic_id INTEGER NOT NULL REFERENCES topics(id),
  knowledge_point_id INTEGER REFERENCES knowledge_points(id) ON DELETE SET NULL,
  grade TEXT,
  theme_context TEXT,
  subtopic TEXT,
  text_type TEXT,
  primary_point TEXT,
  secondary_point TEXT,
  material TEXT,
  stem TEXT NOT NULL,
  options_json TEXT,
  answer TEXT,
  explanation TEXT,
  difficulty TEXT,
  tags_json TEXT,
  source TEXT,
  is_reviewed INTEGER DEFAULT 0,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS student_weaknesses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  topic_id INTEGER NOT NULL REFERENCES topics(id),
  knowledge_point_id INTEGER REFERENCES knowledge_points(id) ON DELETE SET NULL,
  primary_point TEXT,
  secondary_point TEXT,
  level TEXT NOT NULL,
  cause TEXT,
  consolidation_type TEXT,
  teacher_note TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS practice_sets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  weakness_ids_json TEXT,
  suggestion TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS practice_set_questions (
  practice_set_id INTEGER NOT NULL REFERENCES practice_sets(id) ON DELETE CASCADE,
  question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  sort_order INTEGER NOT NULL,
  PRIMARY KEY (practice_set_id, question_id)
);
CREATE TABLE IF NOT EXISTS practice_results (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  practice_set_id INTEGER NOT NULL REFERENCES practice_sets(id) ON DELETE CASCADE,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  score REAL,
  accuracy REAL,
  wrong_question_ids_json TEXT,
  next_suggestion TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
`);

for (const column of [
  ["theme_context", "TEXT"],
  ["subtopic", "TEXT"],
  ["text_type", "TEXT"],
  ["primary_point", "TEXT"],
  ["secondary_point", "TEXT"]
]) {
  try {
    db.exec(`ALTER TABLE questions ADD COLUMN ${column[0]} ${column[1]};`);
  } catch (error) {
    if (!String(error.message).includes("duplicate column name")) throw error;
  }
}

for (const column of [
  ["primary_point", "TEXT"],
  ["secondary_point", "TEXT"],
  ["consolidation_type", "TEXT"]
]) {
  try {
    db.exec(`ALTER TABLE student_weaknesses ADD COLUMN ${column[0]} ${column[1]};`);
  } catch (error) {
    if (!String(error.message).includes("duplicate column name")) throw error;
  }
}

seed();

function seed() {
  db.prepare("INSERT OR IGNORE INTO teachers (name, username, password) VALUES (?, ?, ?)").run("英语老师", "teacher", "teacher123");
  ["听力", "阅读理解", "七选五", "完形填空", "语法填空", "应用文写作", "读后续写"].forEach((name, index) => {
    db.prepare("INSERT OR IGNORE INTO topics (name, sort_order) VALUES (?, ?)").run(name, index + 1);
  });
}

function rows(sql, ...params) {
  return db.prepare(sql).all(...params);
}

function one(sql, ...params) {
  return db.prepare(sql).get(...params);
}

function json(value) {
  return JSON.stringify(value ?? []);
}

function nullable(value) {
  return value === undefined || value === "" ? null : value;
}

function parseJson(value, fallback = []) {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function questionShape(row) {
  return row && { ...row, options: parseJson(row.options_json), tags: parseJson(row.tags_json), is_reviewed: Boolean(row.is_reviewed) };
}

function practiceSetShape(row) {
  if (!row) return row;
  const questions = rows(`
    SELECT q.* FROM practice_set_questions psq
    JOIN questions q ON q.id = psq.question_id
    WHERE psq.practice_set_id = ?
    ORDER BY psq.sort_order
  `, row.id).map(questionShape);
  return { ...row, weakness_ids: parseJson(row.weakness_ids_json), questions };
}

function send(res, status, body, type = "application/json; charset=utf-8") {
  res.writeHead(status, { "Content-Type": type });
  res.end(type.startsWith("application/json") ? JSON.stringify(body) : body);
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const text = Buffer.concat(chunks).toString("utf8");
  return text ? JSON.parse(text) : {};
}

function getBootstrap() {
  const students = rows("SELECT * FROM students ORDER BY id DESC");
  const topics = rows("SELECT * FROM topics ORDER BY sort_order");
  const knowledgePoints = rows("SELECT * FROM knowledge_points ORDER BY topic_id, parent_id, id");
  const questions = rows("SELECT * FROM questions ORDER BY id DESC").map(questionShape);
  const weaknesses = rows("SELECT * FROM student_weaknesses ORDER BY id DESC");
  const practiceSets = rows("SELECT * FROM practice_sets ORDER BY id DESC").map(practiceSetShape);
  const results = rows("SELECT * FROM practice_results ORDER BY id DESC").map((r) => ({ ...r, wrong_question_ids: parseJson(r.wrong_question_ids_json) }));
  return { students, topics, knowledgePoints, questions, weaknesses, practiceSets, results };
}

function createStudent(body) {
  const stmt = db.prepare(`INSERT INTO students (name, grade, school, target_score, current_score, target_exam_date, notes) VALUES (?, ?, ?, ?, ?, ?, ?)`);
  const result = stmt.run(body.name, body.grade, body.school, Number(body.target_score || 0), Number(body.current_score || 0), body.target_exam_date, body.notes);
  return one("SELECT * FROM students WHERE id = ?", result.lastInsertRowid);
}

function updateStudent(id, body) {
  db.prepare(`UPDATE students SET name=?, grade=?, school=?, target_score=?, current_score=?, target_exam_date=?, notes=? WHERE id=?`)
    .run(body.name, body.grade, body.school, Number(body.target_score || 0), Number(body.current_score || 0), body.target_exam_date, body.notes, id);
  return one("SELECT * FROM students WHERE id = ?", id);
}

function createKnowledgePoint(body) {
  const result = db.prepare("INSERT INTO knowledge_points (topic_id, parent_id, name, description) VALUES (?, ?, ?, ?)")
    .run(Number(body.topic_id), body.parent_id ? Number(body.parent_id) : null, body.name, body.description);
  return one("SELECT * FROM knowledge_points WHERE id = ?", result.lastInsertRowid);
}

function updateKnowledgePoint(id, body) {
  db.prepare("UPDATE knowledge_points SET topic_id=?, parent_id=?, name=?, description=? WHERE id=?")
    .run(Number(body.topic_id), body.parent_id ? Number(body.parent_id) : null, body.name, body.description, id);
  return one("SELECT * FROM knowledge_points WHERE id = ?", id);
}

function createQuestion(body) {
  const result = db.prepare(`INSERT INTO questions
    (topic_id, knowledge_point_id, grade, theme_context, subtopic, text_type, primary_point, secondary_point, material, stem, options_json, answer, explanation, difficulty, tags_json, source, is_reviewed)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .run(Number(body.topic_id), body.knowledge_point_id ? Number(body.knowledge_point_id) : null, nullable(body.grade), nullable(body.theme_context), nullable(body.subtopic), nullable(body.text_type), nullable(body.primary_point), nullable(body.secondary_point), nullable(body.material), body.stem, json(splitLines(body.options)), nullable(body.answer), nullable(body.explanation), nullable(body.difficulty), json(splitTags(body.tags)), nullable(body.source), body.is_reviewed ? 1 : 0);
  return questionShape(one("SELECT * FROM questions WHERE id = ?", result.lastInsertRowid));
}

function updateQuestion(id, body) {
  db.prepare(`UPDATE questions SET topic_id=?, knowledge_point_id=?, grade=?, theme_context=?, subtopic=?, text_type=?, primary_point=?, secondary_point=?, material=?, stem=?, options_json=?, answer=?, explanation=?, difficulty=?, tags_json=?, source=?, is_reviewed=? WHERE id=?`)
    .run(Number(body.topic_id), body.knowledge_point_id ? Number(body.knowledge_point_id) : null, nullable(body.grade), nullable(body.theme_context), nullable(body.subtopic), nullable(body.text_type), nullable(body.primary_point), nullable(body.secondary_point), nullable(body.material), body.stem, json(splitLines(body.options)), nullable(body.answer), nullable(body.explanation), nullable(body.difficulty), json(splitTags(body.tags)), nullable(body.source), body.is_reviewed ? 1 : 0, id);
  return questionShape(one("SELECT * FROM questions WHERE id = ?", id));
}

function splitLines(value) {
  return Array.isArray(value) ? value : String(value || "").split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
}

function splitTags(value) {
  return Array.isArray(value) ? value : String(value || "").split(/[,，]/).map((x) => x.trim()).filter(Boolean);
}

function createWeakness(body) {
  const result = db.prepare(`INSERT INTO student_weaknesses (student_id, topic_id, knowledge_point_id, primary_point, secondary_point, level, cause, consolidation_type, teacher_note) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .run(Number(body.student_id), Number(body.topic_id), body.knowledge_point_id ? Number(body.knowledge_point_id) : null, nullable(body.primary_point), nullable(body.secondary_point), body.level, nullable(body.cause), nullable(body.consolidation_type), nullable(body.teacher_note));
  return one("SELECT * FROM student_weaknesses WHERE id = ?", result.lastInsertRowid);
}

function updateWeakness(id, body) {
  db.prepare(`UPDATE student_weaknesses SET student_id=?, topic_id=?, knowledge_point_id=?, primary_point=?, secondary_point=?, level=?, cause=?, consolidation_type=?, teacher_note=? WHERE id=?`)
    .run(Number(body.student_id), Number(body.topic_id), body.knowledge_point_id ? Number(body.knowledge_point_id) : null, nullable(body.primary_point), nullable(body.secondary_point), body.level, nullable(body.cause), nullable(body.consolidation_type), nullable(body.teacher_note), id);
  return one("SELECT * FROM student_weaknesses WHERE id = ?", id);
}

function createPracticeSet(body) {
  const weaknessIds = (body.weakness_ids || []).map(Number);
  const selected = weaknessIds.length
    ? rows(`SELECT * FROM student_weaknesses WHERE id IN (${weaknessIds.map(() => "?").join(",")})`, ...weaknessIds)
    : rows("SELECT * FROM student_weaknesses WHERE student_id = ?", Number(body.student_id));
  const questionCount = Number(body.question_count || 10);
  const picked = pickQuestions(selected, questionCount);
  const title = body.title || `${one("SELECT name FROM students WHERE id = ?", Number(body.student_id))?.name || "学生"}靶向训练包`;
  const suggestion = selected.length ? `围绕 ${selected.length} 个薄弱点自动组题，优先匹配已审核题目。` : "尚未选择薄弱点，请先补充学生薄弱点画像。";
  const result = db.prepare("INSERT INTO practice_sets (student_id, title, weakness_ids_json, suggestion) VALUES (?, ?, ?, ?)")
    .run(Number(body.student_id), title, json(selected.map((w) => w.id)), suggestion);
  const setId = Number(result.lastInsertRowid);
  picked.forEach((q, index) => {
    db.prepare("INSERT INTO practice_set_questions (practice_set_id, question_id, sort_order) VALUES (?, ?, ?)").run(setId, q.id, index + 1);
  });
  return practiceSetShape(one("SELECT * FROM practice_sets WHERE id = ?", setId));
}

function pickQuestions(weaknesses, count) {
  const seen = new Set();
  const picked = [];
  for (const weakness of weaknesses) {
    const exact = rows(`SELECT * FROM questions WHERE is_reviewed = 1 AND topic_id = ? AND (knowledge_point_id = ? OR ? IS NULL) ORDER BY difficulty DESC, id DESC LIMIT ?`, weakness.topic_id, weakness.knowledge_point_id, weakness.knowledge_point_id, count);
    for (const q of exact) {
      if (!seen.has(q.id) && picked.length < count) {
        picked.push(questionShape(q));
        seen.add(q.id);
      }
    }
  }
  for (const weakness of weaknesses) {
    const fallback = rows("SELECT * FROM questions WHERE is_reviewed = 1 AND topic_id = ? ORDER BY id DESC LIMIT ?", weakness.topic_id, count);
    for (const q of fallback) {
      if (!seen.has(q.id) && picked.length < count) {
        picked.push(questionShape(q));
        seen.add(q.id);
      }
    }
  }
  return picked;
}

function createResult(body) {
  const result = db.prepare(`INSERT INTO practice_results (practice_set_id, student_id, score, accuracy, wrong_question_ids_json, next_suggestion) VALUES (?, ?, ?, ?, ?, ?)`)
    .run(Number(body.practice_set_id), Number(body.student_id), Number(body.score || 0), Number(body.accuracy || 0), json(splitTags(body.wrong_question_ids).map(Number).filter(Boolean)), body.next_suggestion);
  return one("SELECT * FROM practice_results WHERE id = ?", result.lastInsertRowid);
}

function exportPracticeSet(id, type) {
  const set = practiceSetShape(one("SELECT * FROM practice_sets WHERE id = ?", id));
  if (!set) return null;
  const student = one("SELECT * FROM students WHERE id = ?", set.student_id);
  const modeName = { student: "学生版", answer: "答案版", teacher: "教师解析版" }[type] || "学生版";
  const questionHtml = set.questions.map((q, index) => `
    <section class="print-question">
      <h3>${index + 1}. ${escapeHtml(q.stem)}</h3>
      ${q.material ? `<p class="material">${escapeHtml(q.material)}</p>` : ""}
      ${q.options.length ? `<ol type="A">${q.options.map((o) => `<li>${escapeHtml(o)}</li>`).join("")}</ol>` : ""}
      ${type !== "student" ? `<p><strong>答案：</strong>${escapeHtml(q.answer || "")}</p>` : ""}
      ${type === "teacher" ? `<p><strong>解析：</strong>${escapeHtml(q.explanation || "")}</p><p><strong>标签：</strong>${q.tags.map(escapeHtml).join("，")}</p>` : ""}
    </section>
  `).join("");
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>${escapeHtml(set.title)} - ${modeName}</title><link rel="stylesheet" href="/styles.css"></head>
  <body class="print-page"><header><h1>${escapeHtml(set.title)}（${modeName}）</h1><p>学生：${escapeHtml(student?.name || "")}　生成时间：${set.created_at}</p></header>${questionHtml}<script>window.addEventListener("load",()=>setTimeout(()=>window.print(),300))</script></body></html>`;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (s) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[s]));
}

async function handleApi(req, res, url) {
  const parts = url.pathname.split("/").filter(Boolean);
  const resource = parts[1];
  const id = Number(parts[2]);
  const body = req.method === "GET" ? {} : await readBody(req);

  if (resource === "login" && req.method === "POST") {
    const teacher = one("SELECT id, name, username FROM teachers WHERE username = ? AND password = ?", body.username, body.password);
    return teacher ? send(res, 200, teacher) : send(res, 401, { error: "用户名或密码不正确" });
  }
  if (resource === "bootstrap" && req.method === "GET") return send(res, 200, getBootstrap());
  if (resource === "students") {
    if (req.method === "POST") return send(res, 200, createStudent(body));
    if (req.method === "PUT") return send(res, 200, updateStudent(id, body));
    if (req.method === "DELETE") db.prepare("DELETE FROM students WHERE id = ?").run(id);
  }
  if (resource === "knowledge-points") {
    if (req.method === "POST") return send(res, 200, createKnowledgePoint(body));
    if (req.method === "PUT") return send(res, 200, updateKnowledgePoint(id, body));
    if (req.method === "DELETE") db.prepare("DELETE FROM knowledge_points WHERE id = ?").run(id);
  }
  if (resource === "questions") {
    if (req.method === "POST") return send(res, 200, createQuestion(body));
    if (req.method === "PUT") return send(res, 200, updateQuestion(id, body));
    if (req.method === "DELETE") db.prepare("DELETE FROM questions WHERE id = ?").run(id);
  }
  if (resource === "weaknesses") {
    if (req.method === "POST") return send(res, 200, createWeakness(body));
    if (req.method === "PUT") return send(res, 200, updateWeakness(id, body));
    if (req.method === "DELETE") db.prepare("DELETE FROM student_weaknesses WHERE id = ?").run(id);
  }
  if (resource === "practice-sets") {
    if (req.method === "POST") return send(res, 200, createPracticeSet(body));
    if (req.method === "DELETE") db.prepare("DELETE FROM practice_sets WHERE id = ?").run(id);
    if (parts[3] === "export") {
      const html = exportPracticeSet(id, url.searchParams.get("type"));
      return html ? send(res, 200, html, "text/html; charset=utf-8") : send(res, 404, "Not found", "text/plain; charset=utf-8");
    }
  }
  if (resource === "practice-results" && req.method === "POST") return send(res, 200, createResult(body));
  if (req.method === "DELETE") return send(res, 200, { ok: true });
  send(res, 404, { error: "API not found" });
}

function serveStatic(res, pathname) {
  const safePath = pathname === "/" ? "/index.html" : pathname;
  const filePath = resolve(publicDir, `.${safePath}`);
  if (!filePath.startsWith(publicDir)) return send(res, 403, "Forbidden", "text/plain; charset=utf-8");
  const target = existsSync(filePath) ? filePath : join(publicDir, "index.html");
  const types = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8" };
  send(res, 200, readFileSync(target), types[extname(target)] || "application/octet-stream");
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);
    if (url.pathname.startsWith("/api/")) return await handleApi(req, res, url);
    serveStatic(res, url.pathname);
  } catch (error) {
    console.error(error);
    send(res, 500, { error: error.message });
  }
});

server.on("error", (error) => {
  console.error("server error", error);
});

server.listen(port, () => {
  console.log(`高考英语诊断训练 MVP 已启动：http://localhost:${port}`);
});
