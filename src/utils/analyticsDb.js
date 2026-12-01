// Internal Study-Stats Database & Optional Cross-Device Cloud Sync (Firebase Firestore REST)
// Tracks only study metrics (nickname, XP, lessons, accuracy, highscores, activity log).

const CLIENT_ID_KEY = 'oth_club_client_id_v1';
const DB_KEY = 'oth_club_internal_db_v1';
const CLOUD_CFG_KEY = 'oth_club_cloud_cfg_v1';

// SHA-256 hashes of admin credentials (plaintext never stored in source)
const ADMIN_USER_SHA256 = 'b9987dcb78ee4d401fd66748ece2202d18daf9c9bb0c5974308082bd2619a8be';
const ADMIN_PASS_SHA256 = '1d42b6b2a82dfe40e45009c374ab5d32ea7788cc78d34b770c3ccf1c26048cf0';

export async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  const hashBuf = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function isAdminUsername(username) {
  if (!username) return false;
  const userDigest = await sha256Hex(username.trim().toLowerCase());
  return userDigest === ADMIN_USER_SHA256;
}

export async function verifyAdminCredentials(username, password) {
  if (!username || !password) return false;
  const [userDigest, passDigest] = await Promise.all([
    sha256Hex(username.trim().toLowerCase()),
    sha256Hex(password),
  ]);
  return userDigest === ADMIN_USER_SHA256 && passDigest === ADMIN_PASS_SHA256;
}

export function getClientId() {
  try {
    let id = localStorage.getItem(CLIENT_ID_KEY);
    if (!id) {
      id = 'oth_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
      localStorage.setItem(CLIENT_ID_KEY, id);
    }
    return id;
  } catch {
    return 'oth_guest';
  }
}

export function getCloudConfig() {
  const envProj = import.meta.env.VITE_FIREBASE_PROJECT_ID || '';
  const envKey = import.meta.env.VITE_FIREBASE_API_KEY || '';
  if (envProj) {
    return { projectId: envProj, apiKey: envKey, source: 'env' };
  }
  try {
    const raw = localStorage.getItem(CLOUD_CFG_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.projectId) return { ...parsed, source: 'local' };
    }
  } catch {}
  return { projectId: '', apiKey: '', source: 'none' };
}

export function saveCloudConfig(projectId, apiKey = '') {
  try {
    localStorage.setItem(
      CLOUD_CFG_KEY,
      JSON.stringify({ projectId: projectId.trim(), apiKey: apiKey.trim() })
    );
  } catch {}
}

export function loadLocalDb() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        users: parsed.users || {},
        events: Array.isArray(parsed.events) ? parsed.events : [],
      };
    }
  } catch {}
  return { users: {}, events: [] };
}

function saveLocalDb(db) {
  try {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
  } catch {}
}

function readExtraStats() {
  let masteredCards = 0;
  let blitzBest = 0;
  try {
    const cards = JSON.parse(localStorage.getItem('oth_club_mastered_cards_v1') || '[]');
    masteredCards = Array.isArray(cards) ? cards.length : 0;
  } catch {}
  try {
    const hs = JSON.parse(localStorage.getItem('oth_club_blitz_highscores_v1') || '{}');
    blitzBest = Math.max(0, ...Object.values(hs).map((v) => Number(v) || 0));
  } catch {}
  return { masteredCards, blitzBest };
}

export function syncUserRecord(appState, activeViewLabel = 'Dashboard', eventEntry = null) {
  const clientId = getClientId();
  const nowIso = new Date().toISOString();
  const db = loadLocalDb();
  const prev = db.users[clientId] || {
    clientId,
    firstSeen: nowIso,
    exercisesTotal: 0,
    exercisesCorrect: 0,
    sessions: 1,
  };

  const { masteredCards, blitzBest } = readExtraStats();
  const exercisesTotal = prev.exercisesTotal + (eventEntry?.type === 'exercise' ? 1 : 0);
  const exercisesCorrect =
    prev.exercisesCorrect + (eventEntry?.type === 'exercise' && eventEntry?.ok ? 1 : 0);

  const record = {
    ...prev,
    clientId,
    userName: appState.userName?.trim() || 'OTH-Studi',
    xp: appState.xp || 0,
    dailyXp: appState.dailyXp || 0,
    level: Math.floor((appState.xp || 0) / 250) + 1,
    streak: appState.streak || 1,
    completedLessons: appState.completedLessons || [],
    completedCount: (appState.completedLessons || []).length,
    wrongCount: (appState.wrongIds || []).length,
    listenedPodcasts: (appState.listenedPodcasts || []).length,
    masteredCards,
    blitzBest,
    exercisesTotal,
    exercisesCorrect,
    accuracyPct: exercisesTotal > 0 ? Math.round((exercisesCorrect / exercisesTotal) * 100) : 0,
    activeView: activeViewLabel,
    lastSeen: nowIso,
  };

  db.users[clientId] = record;

  if (eventEntry) {
    db.events = [
      {
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        ts: nowIso,
        clientId,
        userName: record.userName,
        ...eventEntry,
      },
      ...db.events,
    ].slice(0, 120);
  }

  saveLocalDb(db);

  // Fire-and-forget push to Firebase Firestore REST if configured
  const cfg = getCloudConfig();
  if (cfg.projectId) {
    pushRecordToFirestore(cfg, record).catch(() => {});
  }

  return record;
}

// Convert JS object -> Firestore REST fields (minimal flat schema)
function toFirestoreDoc(record) {
  return {
    fields: {
      clientId: { stringValue: String(record.clientId) },
      userName: { stringValue: String(record.userName) },
      xp: { integerValue: String(record.xp || 0) },
      dailyXp: { integerValue: String(record.dailyXp || 0) },
      level: { integerValue: String(record.level || 1) },
      streak: { integerValue: String(record.streak || 1) },
      completedCount: { integerValue: String(record.completedCount || 0) },
      completedLessonsJson: { stringValue: JSON.stringify(record.completedLessons || []) },
      wrongCount: { integerValue: String(record.wrongCount || 0) },
      listenedPodcasts: { integerValue: String(record.listenedPodcasts || 0) },
      masteredCards: { integerValue: String(record.masteredCards || 0) },
      blitzBest: { integerValue: String(record.blitzBest || 0) },
      exercisesTotal: { integerValue: String(record.exercisesTotal || 0) },
      exercisesCorrect: { integerValue: String(record.exercisesCorrect || 0) },
      accuracyPct: { integerValue: String(record.accuracyPct || 0) },
      activeView: { stringValue: String(record.activeView || 'Dashboard') },
      firstSeen: { stringValue: String(record.firstSeen || '') },
      lastSeen: { stringValue: String(record.lastSeen || '') },
    },
  };
}

function fromFirestoreDoc(doc) {
  const f = doc.fields || {};
  const str = (k, def = '') => f[k]?.stringValue ?? def;
  const num = (k, def = 0) => Number(f[k]?.integerValue ?? f[k]?.doubleValue ?? def);
  let completedLessons = [];
  try {
    completedLessons = JSON.parse(str('completedLessonsJson', '[]'));
  } catch {}
  return {
    clientId: str('clientId', doc.name?.split('/').pop() || 'unknown'),
    userName: str('userName', 'OTH-Studi'),
    xp: num('xp'),
    dailyXp: num('dailyXp'),
    level: num('level', 1),
    streak: num('streak', 1),
    completedCount: num('completedCount'),
    completedLessons,
    wrongCount: num('wrongCount'),
    listenedPodcasts: num('listenedPodcasts'),
    masteredCards: num('masteredCards'),
    blitzBest: num('blitzBest'),
    exercisesTotal: num('exercisesTotal'),
    exercisesCorrect: num('exercisesCorrect'),
    accuracyPct: num('accuracyPct'),
    activeView: str('activeView', 'Dashboard'),
    firstSeen: str('firstSeen'),
    lastSeen: str('lastSeen'),
    source: 'cloud',
  };
}

async function pushRecordToFirestore(cfg, record) {
  const keyParam = cfg.apiKey ? `?key=${encodeURIComponent(cfg.apiKey)}` : '';
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(cfg.projectId)}/databases/(default)/documents/oth_club_stats/${encodeURIComponent(record.clientId)}${keyParam}`;
  await fetch(url, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(toFirestoreDoc(record)),
  });
}

export async function fetchAllCloudRecords() {
  const cfg = getCloudConfig();
  if (!cfg.projectId) return { ok: false, records: [], error: 'Keine Cloud-Datenbank konfiguriert' };
  const keyParam = cfg.apiKey ? `?key=${encodeURIComponent(cfg.apiKey)}` : '';
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(cfg.projectId)}/databases/(default)/documents/oth_club_stats${keyParam}`;
  const res = await fetch(url);
  if (!res.ok) {
    return { ok: false, records: [], error: `HTTP ${res.status} – prüfe Project-ID & Firestore-Regeln` };
  }
  const json = await res.json();
  const docs = Array.isArray(json.documents) ? json.documents : [];
  return { ok: true, records: docs.map(fromFirestoreDoc), error: null };
}

export function exportUsersToCsv(users) {
  const headers = [
    'Name', 'ClientID', 'XP', 'TagesXP', 'Level', 'Streak', 'Lektionen',
    'Aufgaben', 'Richtig', 'Quote%', 'BlitzHighscore', 'Karteikarten',
    'Podcasts', 'AktiveAnsicht', 'ZuletztAktiv'
  ];
  const rows = users.map((u) => [
    `"${String(u.userName || '').replace(/"/g, '""')}"`,
    u.clientId,
    u.xp,
    u.dailyXp,
    u.level,
    u.streak,
    u.completedCount,
    u.exercisesTotal,
    u.exercisesCorrect,
    u.accuracyPct,
    u.blitzBest,
    u.masteredCards,
    u.listenedPodcasts,
    `"${String(u.activeView || '').replace(/"/g, '""')}"`,
    u.lastSeen,
  ].join(';'));
  return [headers.join(';'), ...rows].join('\n');
}
