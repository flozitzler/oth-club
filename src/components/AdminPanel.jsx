import React, { useEffect, useMemo, useState } from 'react';
import {
  Shield, Lock, LogOut, Users, Trophy, Activity, Download, RefreshCw,
  Cloud, Database, CheckCircle2, AlertTriangle, Search, Trash2, Flame
} from 'lucide-react';
import { SUBJECTS, getAllLessons } from '../data';
import {
  verifyAdminCredentials,
  loadLocalDb,
  getCloudConfig,
  saveCloudConfig,
  fetchAllCloudRecords,
  exportUsersToCsv,
} from '../utils/analyticsDb';

const SESSION_KEY = 'oth_club_admin_unlocked_v1';

export default function AdminPanel({ account = null }) {
  const [unlocked, setUnlocked] = useState(() => {
    if (account?.isAdmin) return true;
    try {
      return sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (account?.isAdmin) {
      setUnlocked(true);
      try { sessionStorage.setItem(SESSION_KEY, '1'); } catch {}
    }
  }, [account]);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [checking, setChecking] = useState(false);

  // Dashboard Data State
  const [localDb, setLocalDb] = useState(() => loadLocalDb());
  const [cloudUsers, setCloudUsers] = useState([]);
  const [cloudStatus, setCloudStatus] = useState({ state: 'idle', msg: '' });
  const [cloudCfg, setCloudCfg] = useState(() => getCloudConfig());
  const [projInput, setProjInput] = useState(() => getCloudConfig().projectId || '');
  const [keyInput, setKeyInput] = useState(() => getCloudConfig().apiKey || '');
  const [search, setSearch] = useState('');
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [tab, setTab] = useState('users'); // users | events | subjects | cloud

  const totalLessonsCount = useMemo(() => getAllLessons().length, []);

  const refreshData = async () => {
    setLocalDb(loadLocalDb());
    const cfg = getCloudConfig();
    setCloudCfg(cfg);
    if (cfg.projectId) {
      setCloudStatus({ state: 'loading', msg: 'Lade Live-Daten aus Cloud-DB…' });
      const res = await fetchAllCloudRecords();
      if (res.ok) {
        setCloudUsers(res.records);
        setCloudStatus({ state: 'ok', msg: `Verbunden mit „${cfg.projectId}“ (${res.records.length} Profile)` });
      } else {
        setCloudStatus({ state: 'error', msg: res.error || 'Fehler beim Abruf' });
      }
    } else {
      setCloudStatus({ state: 'local', msg: 'Lokal-Modus aktiv (Cloud-DB noch nicht verbunden)' });
    }
  };

  useEffect(() => {
    if (unlocked) refreshData();
  }, [unlocked]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setChecking(true);
    setAuthError('');
    const ok = await verifyAdminCredentials(username, password);
    setChecking(false);
    if (ok) {
      try {
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {}
      setUnlocked(true);
      setPassword('');
    } else {
      setAuthError('Benutzername oder Passwort falsch.');
    }
  };

  const handleLogout = () => {
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch {}
    setUnlocked(false);
    setPassword('');
  };

  const handleSaveCloud = (e) => {
    e.preventDefault();
    saveCloudConfig(projInput, keyInput);
    refreshData();
  };

  // Merge local + cloud users cleanly (prefer newest lastSeen per clientId)
  const mergedUsers = useMemo(() => {
    const map = {};
    for (const u of Object.values(localDb.users || {})) {
      map[u.clientId] = { ...u, source: 'local' };
    }
    for (const cu of cloudUsers) {
      const existing = map[cu.clientId];
      if (!existing || (cu.lastSeen || '') >= (existing.lastSeen || '')) {
        map[cu.clientId] = { ...cu, source: 'cloud' };
      }
    }
    return Object.values(map).sort((a, b) => (b.xp || 0) - (a.xp || 0));
  }, [localDb, cloudUsers]);

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return mergedUsers;
    return mergedUsers.filter(
      (u) =>
        (u.userName || '').toLowerCase().includes(q) ||
        (u.clientId || '').toLowerCase().includes(q) ||
        (u.activeView || '').toLowerCase().includes(q)
    );
  }, [mergedUsers, search]);

  const totalXp = mergedUsers.reduce((s, u) => s + (u.xp || 0), 0);
  const avgAccuracy = mergedUsers.length
    ? Math.round(mergedUsers.reduce((s, u) => s + (u.accuracyPct || 0), 0) / mergedUsers.length)
    : 0;
  const totalCompleted = mergedUsers.reduce((s, u) => s + (u.completedCount || 0), 0);

  const subjectPopularity = useMemo(() => {
    return SUBJECTS.map((s) => {
      const lessonIds = new Set(s.lessons.map((l) => l.id));
      let completions = 0;
      for (const u of mergedUsers) {
        for (const lid of u.completedLessons || []) {
          if (lessonIds.has(lid)) completions += 1;
        }
      }
      return { ...s, completions };
    });
  }, [mergedUsers]);

  const downloadFile = (content, filename, mime) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const fmtTime = (iso) => {
    if (!iso) return '–';
    try {
      const d = new Date(iso);
      return d.toLocaleString('de-DE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
    } catch {
      return iso;
    }
  };

  // LOCKED SCREEN
  if (!unlocked) {
    return (
      <div className="max-w-md mx-auto py-10">
        <div className="p-7 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center">
              <Lock className="w-7 h-7 text-indigo-400" />
            </div>
            <h1 className="text-xl font-extrabold text-white">StudyFlow · Admin-Bereich</h1>
            <p className="text-xs text-slate-400">
              Geschützte interne Datenbank &amp; Lern-Statistiken. Nur für autorisierte Administratoren.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">Benutzername</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-indigo-500"
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">Passwort</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                placeholder="••••••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-indigo-500"
                required
              />
            </div>

            {authError && (
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs text-rose-300 font-semibold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" /> {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={checking}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-sm cursor-pointer transition shadow-lg"
            >
              {checking ? 'Prüfe Zugang…' : 'Admin-Datenbank entsperren'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const selectedUser = mergedUsers.find((u) => u.clientId === selectedUserId) || null;

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Admin Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-400">
            <Shield className="w-4 h-4" /> Admin-Konsole · Angemeldet als {account?.username || 'Admin'}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
            Interne Datenbank &amp; Kommilitonen-Stats
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            {cloudStatus.msg}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={refreshData}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Aktualisieren
          </button>
          <button
            onClick={() => downloadFile(exportUsersToCsv(mergedUsers), 'oth-club-stats.csv', 'text/csv;charset=utf-8')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-xs font-bold text-emerald-300 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Excel CSV
          </button>
          <button
            onClick={() => downloadFile(JSON.stringify({ exportedAt: new Date().toISOString(), users: mergedUsers, events: localDb.events }, null, 2), 'oth-club-db.json', 'application/json')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-300 cursor-pointer"
          >
            <Database className="w-3.5 h-3.5" /> JSON
          </button>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/40 text-xs font-bold text-rose-300 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" /> Sperren
          </button>
        </div>
      </div>

      {/* Cloud Sync Alert Banner if local-only */}
      {!cloudCfg.projectId && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-amber-200 space-y-0.5">
            <div className="font-extrabold">📡 Aktuell im Lokal-Modus (dieser Browser)</div>
            <div className="text-amber-100/80">
              Auf GitHub Pages werden Daten zunächst lokal pro Gerät gespeichert. Verbinde im Tab <strong>„Cloud-DB“</strong> in 60 Sekunden ein kostenloses Firebase-Projekt, damit die Stats aller Kommilitonen-Handys automatisch live hier einlaufen!
            </div>
          </div>
          <button
            onClick={() => setTab('cloud')}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shrink-0 cursor-pointer"
          >
            Cloud-DB verbinden →
          </button>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Profile in DB</span>
            <Users className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-2xl font-extrabold text-white mt-1">{mergedUsers.length}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">{cloudUsers.length} aus Cloud · {Object.keys(localDb.users || {}).length} lokal</div>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Gesamt-XP</span>
            <Trophy className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-extrabold text-white mt-1">{totalXp.toLocaleString('de-DE')}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Über alle Nutzer</div>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Ø Quiz-Quote</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-extrabold text-white mt-1">{avgAccuracy} %</div>
          <div className="text-[11px] text-slate-500 mt-0.5">{totalCompleted} Lektionen erledigt</div>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Aktivitäts-Events</span>
            <Activity className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-extrabold text-white mt-1">{localDb.events.length}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Live protokolliert</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
        {[
          { id: 'users', label: `👥 Nutzer-Datenbank (${mergedUsers.length})` },
          { id: 'events', label: `📜 Live-Aktivitäten (${localDb.events.length})` },
          { id: 'subjects', label: '📊 Fächer-Auswertung' },
          { id: 'cloud', label: cloudCfg.projectId ? '☁️ Cloud-DB (Aktiv)' : '☁️ Cloud-DB verbinden' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
              tab === t.id ? 'bg-indigo-600 text-white' : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: USERS TABLE */}
      {tab === 'users' && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 max-w-sm">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Name, ID oder Fach suchen…"
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 uppercase text-[10px]">
                <tr>
                  <th className="p-3.5">Nutzer</th>
                  <th className="p-3.5">XP / Level</th>
                  <th className="p-3.5">Streak</th>
                  <th className="p-3.5">Lektionen</th>
                  <th className="p-3.5">Quiz-Quote</th>
                  <th className="p-3.5">Blitz-Best</th>
                  <th className="p-3.5">Karten</th>
                  <th className="p-3.5">Zuletzt gesehen</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredUsers.map((u) => (
                  <tr
                    key={u.clientId}
                    onClick={() => setSelectedUserId(u.clientId === selectedUserId ? null : u.clientId)}
                    className={`hover:bg-slate-800/50 cursor-pointer transition ${
                      selectedUserId === u.clientId ? 'bg-indigo-500/10' : ''
                    }`}
                  >
                    <td className="p-3.5">
                      <div className="font-bold text-white flex items-center gap-1.5">
                        {u.userName}
                        <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold ${
                          u.source === 'cloud' ? 'bg-cyan-500/20 text-cyan-300' : 'bg-slate-800 text-slate-400'
                        }`}>
                          {u.source === 'cloud' ? 'CLOUD' : 'LOKAL'}
                        </span>
                      </div>
                      <div className="text-[10px] font-mono text-slate-500">{u.clientId} · {u.activeView}</div>
                    </td>
                    <td className="p-3.5 font-mono">
                      <span className="text-amber-300 font-bold">{u.xp} XP</span>
                      <span className="text-slate-500"> · Lvl {u.level}</span>
                    </td>
                    <td className="p-3.5">
                      <span className="inline-flex items-center gap-1 text-orange-300 font-bold">
                        <Flame className="w-3.5 h-3.5" /> {u.streak}d
                      </span>
                    </td>
                    <td className="p-3.5 font-mono text-white">
                      {u.completedCount}/{totalLessonsCount}
                    </td>
                    <td className="p-3.5 font-mono">
                      <span className={u.accuracyPct >= 75 ? 'text-emerald-300 font-bold' : 'text-slate-300'}>
                        {u.accuracyPct} %
                      </span>
                      <span className="text-slate-500"> ({u.exercisesCorrect}/{u.exercisesTotal})</span>
                    </td>
                    <td className="p-3.5 font-mono text-rose-300 font-bold">{u.blitzBest} P.</td>
                    <td className="p-3.5 font-mono text-violet-300">{u.masteredCards}</td>
                    <td className="p-3.5 text-slate-400">{fmtTime(u.lastSeen)}</td>
                  </tr>
                ))}
                {filteredUsers.length === 0 && (
                  <tr>
                    <td colSpan="8" className="p-6 text-center text-slate-500">
                      Noch keine Nutzerdaten gefunden.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {selectedUser && (
            <div className="p-5 rounded-2xl bg-slate-900 border border-indigo-500/40 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-sm text-white">
                  Detail-Akte: {selectedUser.userName} ({selectedUser.clientId})
                </h3>
                <span className="text-xs text-slate-400">Erster Besuch: {fmtTime(selectedUser.firstSeen)}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(selectedUser.completedLessons || []).length > 0 ? (
                  selectedUser.completedLessons.map((lid) => (
                    <span key={lid} className="px-2 py-0.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] font-mono">
                      ✓ {lid}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-slate-500">Noch keine Lektion komplett abgeschlossen.</span>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: ACTIVITY LOG */}
      {tab === 'events' && (
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2 max-h-[480px] overflow-y-auto">
          {localDb.events.length === 0 ? (
            <div className="text-xs text-slate-500 text-center py-6">Noch keine Events protokolliert.</div>
          ) : (
            localDb.events.map((ev) => (
              <div key={ev.id} className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 text-xs">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-[10px] font-mono text-slate-500 shrink-0">{fmtTime(ev.ts)}</span>
                  <span className="font-bold text-indigo-300 shrink-0">{ev.userName}</span>
                  <span className="text-slate-200 truncate">{ev.detail}</span>
                </div>
                {ev.xpDelta ? (
                  <span className="text-[11px] font-mono font-bold text-amber-300 shrink-0">+{ev.xpDelta} XP</span>
                ) : null}
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 3: SUBJECTS BREAKDOWN */}
      {tab === 'subjects' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {subjectPopularity.map((s) => (
            <div key={s.id} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full text-slate-950" style={{ backgroundColor: s.color }}>
                {s.short}
              </span>
              <div className="font-bold text-sm text-white">{s.name}</div>
              <div className="text-2xl font-extrabold text-white">{s.completions}</div>
              <div className="text-[11px] text-slate-400">abgeschlossene Lektionen gesamt</div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: CLOUD FIRESTORE CONFIG */}
      {tab === 'cloud' && (
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-5 max-w-2xl">
          <div className="space-y-1">
            <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
              <Cloud className="w-5 h-5 text-cyan-400" /> Live Cloud-Datenbank verbinden (Firebase Firestore)
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Sobald ein kostenloses Firebase-Firestore-Projekt verbunden ist, sendet jedes Gerät deiner Kommilitonen automatisch Name, XP, Lektionen, Quiz-Quote &amp; Highscores in die Sammlung <code className="text-cyan-300">oth_club_stats</code> – und du siehst sie hier live!
            </p>
          </div>

          <form onSubmit={handleSaveCloud} className="space-y-3">
            <div>
              <label className="text-xs font-bold text-slate-300">Firebase Project ID</label>
              <input
                value={projInput}
                onChange={(e) => setProjInput(e.target.value)}
                placeholder="z. B. oth-club-regensburg"
                className="w-full mt-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-300">Firebase Web API Key (optional)</label>
              <input
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                placeholder="AIzaSy..."
                className="w-full mt-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs cursor-pointer"
              >
                Speichern &amp; Live testen
              </button>
              {cloudCfg.projectId && (
                <button
                  type="button"
                  onClick={() => {
                    saveCloudConfig('', '');
                    setProjInput('');
                    setKeyInput('');
                    refreshData();
                  }}
                  className="inline-flex items-center gap-1 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Trennen
                </button>
              )}
            </div>
          </form>

          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 space-y-1">
            <div className="font-bold text-slate-200">Tipp für Build-Einbettung (alle Kommilitonen automatisch verbunden):</div>
            <div>
              Lege in einem kostenlosen Firebase-Projekt unter <strong>Firestore Database</strong> die Collection <code className="text-emerald-300">oth_club_stats</code> an und gib mir die <strong>Project-ID</strong> (oder logge dich kurz bei Firebase/Cloudflare ein) – dann baue ich sie fest ins Live-Deployment ein!
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
