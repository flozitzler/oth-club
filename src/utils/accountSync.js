// Cross-Platform User Accounts, Safe Progress Merge, Cloud Sync (Firestore REST)
// & Zero-Config Magic Sync-Link / Sync-Code (Handy <-> Laptop <-> PC <-> Tablet)

import { getCloudConfig, saveCloudConfig, sha256Hex, verifyAdminCredentials, isAdminUsername } from './analyticsDb';
import { exportAllProgress, mergeAndImportAllProgress } from './progressStore.jsx';

const ACCOUNTS_KEY = 'oth_club_accounts_v1';
const ACTIVE_ACCOUNT_KEY = 'oth_club_active_account_v1';

// Privater Basis-Stand (wird ausschließlich nach verifiziertem Admin-Login geladen)
const ADMIN_BASELINE_STATE = {
  xp: 120,
  dailyXp: 60,
  streak: 2,
  lastActiveDate: '2026-12-01',
  completedLessons: ['wp-1'],
  wrongIds: [],
  listenedPodcasts: [],
};

function loadAccountsMap() {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '{}');
  } catch {
    return {};
  }
}

function saveAccountsMap(map) {
  try {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(map));
  } catch {}
}

export function getActiveAccount() {
  try {
    const raw = localStorage.getItem(ACTIVE_ACCOUNT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setActiveAccount(acc) {
  try {
    if (!acc) localStorage.removeItem(ACTIVE_ACCOUNT_KEY);
    else localStorage.setItem(ACTIVE_ACCOUNT_KEY, JSON.stringify(acc));
  } catch {}
}

// Merge two progress states safely so progress from Handy + Laptop never gets lost!
export function mergeProgressStates(localState, remoteState) {
  if (!remoteState) return localState;
  if (!localState) return remoteState;
  const completedSet = new Set([
    ...(localState.completedLessons || []),
    ...(remoteState.completedLessons || []),
  ]);
  const listenedSet = new Set([
    ...(localState.listenedPodcasts || []),
    ...(remoteState.listenedPodcasts || []),
  ]);
  const wrongSet = new Set([
    ...(localState.wrongIds || []),
    ...(remoteState.wrongIds || []),
  ]);
  return {
    ...localState,
    userName: remoteState.userName || localState.userName || '',
    xp: Math.max(Number(localState.xp) || 0, Number(remoteState.xp) || 0),
    dailyXp: Math.max(Number(localState.dailyXp) || 0, Number(remoteState.dailyXp) || 0),
    streak: Math.max(Number(localState.streak) || 1, Number(remoteState.streak) || 1),
    lastActiveDate:
      (remoteState.lastActiveDate || '') > (localState.lastActiveDate || '')
        ? remoteState.lastActiveDate
        : localState.lastActiveDate,
    completedLessons: Array.from(completedSet),
    wrongIds: Array.from(wrongSet),
    listenedPodcasts: Array.from(listenedSet),
  };
}

// Compute deterministic cross-device account ID from username + password
export async function deriveAccountId(username, password) {
  const norm = `${username.trim().toLowerCase()}::${password}`;
  const full = await sha256Hex(norm);
  return `acc_${full.slice(0, 24)}`;
}

// Push full account progress to Firestore REST if configured
export async function pushAccountToCloud(account, state) {
  const cfg = getCloudConfig();
  if (!cfg.projectId || !account?.accountId) return { ok: false, reason: 'no-cloud' };
  try {
    const mastered = JSON.parse(localStorage.getItem('oth_club_mastered_cards_v1') || '[]');
    const blitz = JSON.parse(localStorage.getItem('oth_club_blitz_highscores_v1') || '{}');
    const progressBars = exportAllProgress();
    const payload = {
      accountId: account.accountId,
      username: account.username,
      state,
      mastered,
      blitz,
      progressBars,
      updatedAt: new Date().toISOString(),
    };
    const keyParam = cfg.apiKey ? `?key=${encodeURIComponent(cfg.apiKey)}` : '';
    const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(cfg.projectId)}/databases/(default)/documents/oth_club_accounts/${encodeURIComponent(account.accountId)}${keyParam}`;
    const res = await fetch(url, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fields: {
          username: { stringValue: String(account.username) },
          payloadJson: { stringValue: JSON.stringify(payload) },
          updatedAt: { stringValue: payload.updatedAt },
        },
      }),
    });
    return { ok: res.ok, updatedAt: payload.updatedAt };
  } catch (e) {
    return { ok: false, reason: e.message };
  }
}

export async function pullAccountFromCloud(accountId) {
  const cfg = getCloudConfig();
  if (!cfg.projectId || !accountId) return { ok: false, data: null };
  try {
    const keyParam = cfg.apiKey ? `?key=${encodeURIComponent(cfg.apiKey)}` : '';
    const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(cfg.projectId)}/databases/(default)/documents/oth_club_accounts/${encodeURIComponent(accountId)}${keyParam}`;
    const res = await fetch(url);
    if (!res.ok) return { ok: false, data: null };
    const doc = await res.json();
    const raw = doc?.fields?.payloadJson?.stringValue;
    if (!raw) return { ok: false, data: null };
    return { ok: true, data: JSON.parse(raw) };
  } catch {
    return { ok: false, data: null };
  }
}

export async function loginOrRegisterAccount(username, password, currentState, mode = 'login') {
  const cleanUser = username.trim();
  if (!cleanUser || cleanUser.length < 2) {
    return { ok: false, error: 'Bitte gib einen Benutzernamen mit mind. 2 Zeichen ein.' };
  }
  if (!password || password.length < 4) {
    return { ok: false, error: 'Bitte wähle ein Passwort mit mindestens 4 Zeichen.' };
  }

  const isReservedAdmin = await isAdminUsername(cleanUser);
  const isAdmin = await verifyAdminCredentials(cleanUser, password);
  if (isReservedAdmin && !isAdmin) {
    return { ok: false, error: 'Dieser Benutzername ist bereits vergeben oder das Passwort ist falsch.' };
  }

  const accountId = await deriveAccountId(cleanUser, password);
  const accounts = loadAccountsMap();

  // Check cloud first if configured
  const cloudRes = await pullAccountFromCloud(accountId);
  const localAcc = accounts[accountId];

  // Prevent registering an existing username on this device
  const usernameTakenLocally = Object.values(accounts).some(
    (a) => a?.username?.toLowerCase() === cleanUser.toLowerCase() && a.accountId !== accountId
  );
  if (mode === 'register' && (localAcc || isAdmin || usernameTakenLocally)) {
    return { ok: false, error: 'Dieser Benutzername existiert bereits – bitte wähle einen anderen Namen oder logge dich ein.' };
  }
  if (mode === 'login' && !localAcc && !isAdmin && !cloudRes.ok) {
    return { ok: false, error: 'Account nicht gefunden oder Passwort falsch. Erstelle bitte zuerst einen eigenen Account.' };
  }

  const accountMeta = {
    accountId,
    username: cleanUser,
    isAdmin,
    createdAt: localAcc?.createdAt || new Date().toISOString(),
  };

  if (isAdmin) {
    try {
      sessionStorage.setItem('oth_club_admin_unlocked_v1', '1');
    } catch {}
  }

  // Brand-new non-admin accounts start fresh (never inherit another user's local progress)
  const freshBase = {
    userName: cleanUser,
    xp: 0,
    dailyXp: 0,
    lastActiveDate: new Date().toISOString().slice(0, 10),
    streak: 1,
    completedLessons: [],
    wrongIds: [],
    listenedPodcasts: [],
  };

  let mergedState = mode === 'register' && !isAdmin
    ? freshBase
    : { ...currentState, userName: cleanUser };

  if (isAdmin) {
    mergedState = mergeProgressStates(mergedState, { ...ADMIN_BASELINE_STATE, userName: cleanUser });
  }
  if (localAcc?.state) {
    mergedState = mergeProgressStates(mergedState, localAcc.state);
  }
  if (localAcc?.progressBars) {
    mergeAndImportAllProgress(localAcc.progressBars);
  }
  if (cloudRes.ok && cloudRes.data?.state) {
    mergedState = mergeProgressStates(mergedState, cloudRes.data.state);
    if (Array.isArray(cloudRes.data.mastered)) {
      try {
        const prevM = JSON.parse(localStorage.getItem('oth_club_mastered_cards_v1') || '[]');
        const nextM = Array.from(new Set([...prevM, ...cloudRes.data.mastered]));
        localStorage.setItem('oth_club_mastered_cards_v1', JSON.stringify(nextM));
      } catch {}
    }
    if (cloudRes.data.progressBars) {
      mergeAndImportAllProgress(cloudRes.data.progressBars);
    }
  }

  accounts[accountId] = {
    ...accountMeta,
    state: mergedState,
    progressBars: exportAllProgress(),
    updatedAt: new Date().toISOString(),
  };
  saveAccountsMap(accounts);
  setActiveAccount(accountMeta);

  // Fire-and-forget cloud push
  const cloudPush = await pushAccountToCloud(accountMeta, mergedState);

  return {
    ok: true,
    account: accountMeta,
    state: mergedState,
    syncedCloud: cloudPush.ok,
  };
}

export function saveAccountLocalSnapshot(account, state) {
  if (!account?.accountId) return;
  const accounts = loadAccountsMap();
  accounts[account.accountId] = {
    ...account,
    state,
    progressBars: exportAllProgress(),
    updatedAt: new Date().toISOString(),
  };
  saveAccountsMap(accounts);
  pushAccountToCloud(account, state).catch(() => {});
}

// Compact Base64URL Sync-Code & Magic Sync-Link (works 100% zero-config across Handy <-> Laptop!)
export function encodeSyncBundle(state, account = null) {
  let mastered = [];
  let blitz = {};
  try {
    mastered = JSON.parse(localStorage.getItem('oth_club_mastered_cards_v1') || '[]');
    blitz = JSON.parse(localStorage.getItem('oth_club_blitz_highscores_v1') || '{}');
  } catch {}
  const progressBars = exportAllProgress();

  const compact = {
    v: 2,
    u: account?.username || state.userName || 'OTH-Studi',
    a: account?.accountId || '',
    x: state.xp || 0,
    dx: state.dailyXp || 0,
    s: state.streak || 1,
    d: state.lastActiveDate || '',
    c: state.completedLessons || [],
    w: state.wrongIds || [],
    p: state.listenedPodcasts || [],
    m: mastered,
    b: blitz,
    pb: progressBars,
  };
  const json = JSON.stringify(compact);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return 'OTH2-' + btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeSyncBundle(code) {
  try {
    const cleaned = code.trim().replace(/^.*sync=/, '').split('&')[0].split('#')[0];
    if (!cleaned.startsWith('OTH2-')) return null;
    const b64 = cleaned.slice(5).replace(/-/g, '+').replace(/_/g, '/');
    const pad = b64.length % 4 === 0 ? '' : '='.repeat(4 - (b64.length % 4));
    const bin = atob(b64 + pad);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const obj = JSON.parse(new TextDecoder().decode(bytes));
    if (obj?.v !== 2) return null;
    return {
      username: obj.u || 'OTH-Studi',
      accountId: obj.a || '',
      state: {
        userName: obj.u || 'OTH-Studi',
        xp: Number(obj.x) || 0,
        dailyXp: Number(obj.dx) || 0,
        streak: Number(obj.s) || 1,
        lastActiveDate: obj.d || new Date().toISOString().slice(0, 10),
        completedLessons: Array.isArray(obj.c) ? obj.c : [],
        wrongIds: Array.isArray(obj.w) ? obj.w : [],
        listenedPodcasts: Array.isArray(obj.p) ? obj.p : [],
      },
      mastered: Array.isArray(obj.m) ? obj.m : [],
      blitz: obj.b && typeof obj.b === 'object' ? obj.b : {},
      progressBars: obj.pb && typeof obj.pb === 'object' ? obj.pb : {},
    };
  } catch {
    return null;
  }
}

export function buildMagicSyncUrl(state, account = null) {
  const code = encodeSyncBundle(state, account);
  const base = window.location.href.split('?')[0].split('#')[0];
  return `${base}?sync=${encodeURIComponent(code)}`;
}

export function applyDecodedSync(decoded, currentState) {
  const merged = mergeProgressStates(currentState, decoded.state);
  try {
    if (decoded.mastered?.length) {
      const prevM = JSON.parse(localStorage.getItem('oth_club_mastered_cards_v1') || '[]');
      localStorage.setItem('oth_club_mastered_cards_v1', JSON.stringify(Array.from(new Set([...prevM, ...decoded.mastered]))));
    }
    if (decoded.blitz && Object.keys(decoded.blitz).length) {
      const prevB = JSON.parse(localStorage.getItem('oth_club_blitz_highscores_v1') || '{}');
      const nextB = { ...prevB };
      for (const [k, v] of Object.entries(decoded.blitz)) {
        nextB[k] = Math.max(Number(nextB[k]) || 0, Number(v) || 0);
      }
      localStorage.setItem('oth_club_blitz_highscores_v1', JSON.stringify(nextB));
    }
    if (decoded.progressBars && Object.keys(decoded.progressBars).length) {
      mergeAndImportAllProgress(decoded.progressBars);
    }
  } catch {}
  return merged;
}

export { getCloudConfig, saveCloudConfig };
