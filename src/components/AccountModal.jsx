import React, { useState } from 'react';
import {
  User, LogIn, LogOut, Cloud, Smartphone, Copy, Check, RefreshCw,
  Trash2, X, ShieldCheck, Link2, Download
} from 'lucide-react';
import { SUBJECTS } from '../data';
import {
  loginOrRegisterAccount,
  setActiveAccount,
  encodeSyncBundle,
  decodeSyncBundle,
  buildMagicSyncUrl,
  applyDecodedSync,
  pushAccountToCloud,
  pullAccountFromCloud,
  mergeProgressStates,
  getCloudConfig,
  saveCloudConfig,
} from '../utils/accountSync';

export default function AccountModal({
  open,
  onClose,
  account,
  appState,
  onAccountChange,
  onStateChange,
  onResetProgress,
  onOpenAdmin,
  onLogoutAccount,
}) {
  const [tab, setTab] = useState(account ? 'sync' : 'auth'); // 'auth' | 'sync' | 'reset'
  const [authMode, setAuthMode] = useState('register'); // default: new visitors create their own account
  const [username, setUsername] = useState(account?.username || '');
  const [password, setPassword] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [importInput, setImportInput] = useState('');

  const [cloudProj, setCloudProj] = useState(() => getCloudConfig().projectId || '');
  const [cloudKey, setCloudKey] = useState(() => getCloudConfig().apiKey || '');
  const [confirmFullReset, setConfirmFullReset] = useState(false);

  if (!open) return null;

  const handleAuth = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setStatusMsg('');
    setBusy(true);
    const res = await loginOrRegisterAccount(username, password, appState, authMode);
    setBusy(false);
    if (!res.ok) {
      setErrorMsg(res.error);
      return;
    }
    onAccountChange(res.account);
    onStateChange(res.state);
    setPassword('');
    setStatusMsg(
      res.syncedCloud
        ? `Eingeloggt als ${res.account.username} · Live mit Cloud synchronisiert!`
        : `Account „${res.account.username}“ aktiv! Nutze den Sync-Link oder Cloud-Sync für Handy ↔ Laptop.`
    );
    setTab('sync');
  };

  const handleLogout = () => {
    setActiveAccount(null);
    try { sessionStorage.removeItem('oth_club_admin_unlocked_v1'); } catch {}
    if (onLogoutAccount) onLogoutAccount();
    else onAccountChange(null);
    setUsername('');
    setPassword('');
    setStatusMsg('Abgemeldet. Dein Account bleibt geschützt – andere können sich jetzt einen eigenen Account erstellen.');
    setTab('auth');
    setAuthMode('register');
  };

  const handleCopyMagicLink = () => {
    const url = buildMagicSyncUrl(appState, account);
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedLink(true);
    setStatusMsg('Magic Sync-Link kopiert! Öffne ihn einfach auf Handy/Laptop → Fortschritt wird sofort zusammengeführt.');
    setTimeout(() => setCopiedLink(false), 2600);
  };

  const handleCopySyncCode = () => {
    const code = encodeSyncBundle(appState, account);
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2400);
  };

  const handleImportCode = () => {
    setErrorMsg('');
    const decoded = decodeSyncBundle(importInput);
    if (!decoded) {
      setErrorMsg('Ungültiger Sync-Code oder Link (muss mit OTH2- beginnen oder ?sync= enthalten).');
      return;
    }
    const merged = applyDecodedSync(decoded, appState);
    onStateChange(merged);
    if (decoded.accountId && !account) {
      const restoredAcc = { accountId: decoded.accountId, username: decoded.username };
      setActiveAccount(restoredAcc);
      onAccountChange(restoredAcc);
    }
    setImportInput('');
    setStatusMsg(
      `Fortschritt von „${decoded.username}“ erfolgreich zusammengeführt (${merged.completedLessons.length} Lektionen · ${merged.xp} XP)!`
    );
  };

  const handleSaveCloud = async (e) => {
    e.preventDefault();
    saveCloudConfig(cloudProj, cloudKey);
    if (!cloudProj.trim()) {
      setStatusMsg('Cloud-Projekt entfernt (Sync-Link bleibt jederzeit aktiv).');
      return;
    }
    if (!account) {
      setStatusMsg('Firebase-Projekt gespeichert! Logge dich jetzt mit deinem Account ein, um live zu syncen.');
      return;
    }
    setBusy(true);
    const pulled = await pullAccountFromCloud(account.accountId);
    let nextState = appState;
    if (pulled.ok && pulled.data?.state) {
      nextState = mergeProgressStates(appState, pulled.data.state);
      onStateChange(nextState);
    }
    const pushed = await pushAccountToCloud(account, nextState);
    setBusy(false);
    if (pushed.ok) {
      setStatusMsg('Live Cloud-Sync aktiv! Alle Geräte mit diesem Account syncen jetzt automatisch.');
    } else {
      setErrorMsg('Cloud-Verbindung fehlgeschlagen – prüfe deine Firebase Project-ID & Firestore-Regeln.');
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xl flex items-center justify-center p-4 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-[28px] bg-[#1c1c1e]/95 border border-white/[0.12] shadow-[0_28px_80px_rgba(0,0,0,0.8)] overflow-hidden animate-slide-up"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-b from-[#0a84ff] to-[#5e5ce6] flex items-center justify-center text-white font-semibold">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-[#f5f5f7]">
                {account ? `${account.username} · Account & Sync` : 'Account & Geräte-Sync'}
              </h2>
              <p className="text-xs text-[#98989d]">
                Handy · Laptop · Tablet · Fortschritt sichern &amp; zurücksetzen
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/[0.08] hover:bg-white/[0.15] text-[#d1d1d6] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Apple Segmented Tabs */}
        <div className="px-6 pt-4">
          <div className="grid grid-cols-3 p-1 rounded-full bg-white/[0.06] border border-white/[0.08] text-xs">
            {[
              { id: 'auth', label: account ? 'Profil' : 'Account' },
              { id: 'sync', label: 'Geräte-Sync' },
              { id: 'reset', label: 'Zurücksetzen' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => { setTab(t.id); setErrorMsg(''); }}
                className={`py-1.5 rounded-full font-semibold transition cursor-pointer ${
                  tab === t.id ? 'bg-[#0a84ff] text-white shadow-sm' : 'text-[#98989d] hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {statusMsg && (
            <div className="p-3 rounded-2xl bg-[#30d158]/15 border border-[#30d158]/30 text-xs text-[#30d158] flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{statusMsg}</span>
            </div>
          )}
          {errorMsg && (
            <div className="p-3 rounded-2xl bg-[#ff375f]/15 border border-[#ff375f]/30 text-xs text-[#ff375f]">
              {errorMsg}
            </div>
          )}

          {/* TAB 1: ACCOUNT LOGIN / REGISTER */}
          {tab === 'auth' && (
            account ? (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-white/[0.05] border border-white/[0.08] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#98989d]">Angemeldet als</span>
                    <div className="flex items-center gap-1.5">
                      {account.isAdmin && (
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#ff9f0a]/20 text-[#ffd60a] font-semibold">
                          Admin
                        </span>
                      )}
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#30d158]/15 text-[#30d158] font-semibold">
                        Aktiv
                      </span>
                    </div>
                  </div>
                  <div className="text-lg font-semibold text-[#f5f5f7]">{account.username}</div>
                  <div className="text-xs text-[#98989d] tabular-nums">
                    {appState.completedLessons.length} Lektionen erledigt · {appState.xp} XP · {appState.streak} Tage Streak
                  </div>
                </div>
                {account.isAdmin && onOpenAdmin && (
                  <button
                    onClick={() => { onClose(); onOpenAdmin(); }}
                    className="w-full py-2.5 rounded-full bg-[#ff9f0a]/20 hover:bg-[#ff9f0a]/30 border border-[#ff9f0a]/40 text-xs font-semibold text-[#ffd60a] flex items-center justify-center gap-2 cursor-pointer transition"
                  >
                    <ShieldCheck className="w-4 h-4" /> Admin-Dashboard direkt öffnen
                  </button>
                )}
                <button
                  onClick={handleLogout}
                  className="w-full py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] text-xs font-semibold text-[#f5f5f7] flex items-center justify-center gap-2 cursor-pointer transition"
                >
                  <LogOut className="w-4 h-4" /> Account wechseln / Abmelden
                </button>
              </div>
            ) : (
              <form onSubmit={handleAuth} className="space-y-3.5">
                <div className="flex gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setAuthMode('login')}
                    className={`flex-1 py-2 rounded-xl font-semibold border cursor-pointer ${
                      authMode === 'login'
                        ? 'bg-[#0a84ff]/20 border-[#0a84ff] text-[#64d2ff]'
                        : 'bg-white/[0.04] border-white/[0.08] text-[#98989d]'
                    }`}
                  >
                    Einloggen
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthMode('register')}
                    className={`flex-1 py-2 rounded-xl font-semibold border cursor-pointer ${
                      authMode === 'register'
                        ? 'bg-[#0a84ff]/20 border-[#0a84ff] text-[#64d2ff]'
                        : 'bg-white/[0.04] border-white/[0.08] text-[#98989d]'
                    }`}
                  >
                    Neuen Account erstellen
                  </button>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#d1d1d6]">Dein Benutzername</label>
                  <input
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Eigener Benutzername"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/[0.12] text-sm text-white focus:outline-none focus:border-[#0a84ff]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#d1d1d6]">Passwort (mind. 4 Zeichen)</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/[0.12] text-sm text-white focus:outline-none focus:border-[#0a84ff]"
                  />
                </div>
                <p className="text-[11px] text-[#8e8e93] leading-relaxed">
                  Jeder Nutzer erstellt seinen eigenen Account – dein Lernstand bleibt privat und lässt sich über alle Geräte synchronisieren.
                </p>
                <button
                  type="submit"
                  disabled={busy}
                  className="w-full py-2.5 rounded-full bg-[#0a84ff] hover:bg-[#409cff] text-white text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition"
                >
                  <LogIn className="w-4 h-4" />
                  {busy ? 'Synchronisiere...' : authMode === 'register' ? 'Account erstellen & speichern' : 'Einloggen & synchronisieren'}
                </button>
              </form>
            )
          )}

          {/* TAB 2: CROSS-DEVICE SYNC (MAGIC LINK + CODE + LIVE CLOUD) */}
          {tab === 'sync' && (
            <div className="space-y-4">
              {/* Instant 1-Click Magic Link (Handy <-> Laptop) */}
              <div className="p-4 rounded-2xl bg-[#0a84ff]/10 border border-[#0a84ff]/30 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#64d2ff]">
                  <Smartphone className="w-4 h-4" /> Sofort-Sync: Handy ↔ Laptop ↔ Tablet
                </div>
                <p className="text-xs text-[#d1d1d6] leading-relaxed">
                  Kopiere deinen persönlichen <strong>Magic Sync-Link</strong> (z. B. per WhatsApp/AirDrop an dich selbst) und öffne ihn auf dem anderen Gerät – dein kompletter Fortschritt (XP, Lektionen, Streak, Karteikarten) wird sofort sicher zusammengeführt!
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={handleCopyMagicLink}
                    className="flex-1 py-2 px-3.5 rounded-full bg-[#0a84ff] hover:bg-[#409cff] text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition"
                  >
                    {copiedLink ? <><Check className="w-3.5 h-3.5" /> Link kopiert!</> : <><Link2 className="w-3.5 h-3.5" /> Magic Sync-Link kopieren</>}
                  </button>
                  <button
                    onClick={handleCopySyncCode}
                    className="py-2 px-3.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] text-[#f5f5f7] text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition"
                  >
                    {copiedCode ? <><Check className="w-3.5 h-3.5 text-[#30d158]" /> Code kopiert</> : <><Copy className="w-3.5 h-3.5" /> Code</>}
                  </button>
                </div>
              </div>

              {/* Paste Sync-Code / Link from Phone */}
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08] space-y-2.5">
                <div className="text-xs font-semibold text-[#f5f5f7] flex items-center gap-1.5">
                  <Download className="w-3.5 h-3.5 text-[#30d158]" /> Sync-Code / Link vom anderen Gerät einfügen
                </div>
                <div className="flex gap-2">
                  <input
                    value={importInput}
                    onChange={(e) => setImportInput(e.target.value)}
                    placeholder="OTH2-... oder Magic Sync-Link einfügen"
                    className="flex-1 px-3 py-2 rounded-xl bg-black/50 border border-white/[0.1] text-xs text-white focus:outline-none focus:border-[#0a84ff]"
                  />
                  <button
                    onClick={handleImportCode}
                    className="px-4 py-2 rounded-xl bg-[#30d158] hover:bg-[#34c759] text-black font-semibold text-xs cursor-pointer transition"
                  >
                    Übernehmen
                  </button>
                </div>
              </div>

              {/* Optional Automatic Live Cloud DB (Firebase Firestore) */}
              <form onSubmit={handleSaveCloud} className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08] space-y-2.5">
                <div className="text-xs font-semibold text-[#f5f5f7] flex items-center gap-1.5">
                  <Cloud className="w-4 h-4 text-[#64d2ff]" /> Automatischer Echtzeit-Cloud-Sync (optional: Firebase)
                </div>
                <p className="text-[11px] text-[#98989d] leading-relaxed">
                  Wenn du eine kostenlose Firebase Project-ID hinterlegst, synct dein Account bei jedem Klick automatisch live über alle Geräte ohne Link.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    value={cloudProj}
                    onChange={(e) => setCloudProj(e.target.value)}
                    placeholder="Firebase Project-ID"
                    className="px-3 py-2 rounded-xl bg-black/50 border border-white/[0.1] text-xs text-white focus:outline-none focus:border-[#0a84ff]"
                  />
                  <input
                    value={cloudKey}
                    onChange={(e) => setCloudKey(e.target.value)}
                    placeholder="Web API Key (optional)"
                    className="px-3 py-2 rounded-xl bg-black/50 border border-white/[0.1] text-xs text-white focus:outline-none focus:border-[#0a84ff]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.1] hover:bg-white/[0.18] text-xs font-semibold text-white cursor-pointer transition"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${busy ? 'animate-spin' : ''}`} />
                  Cloud-Sync speichern &amp; abgleichen
                </button>
              </form>
            </div>
          )}

          {/* TAB 3: RESET PROGRESS */}
          {tab === 'reset' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08] space-y-2.5">
                <div className="text-xs font-semibold text-[#f5f5f7]">Einzelnes Fach zurücksetzen</div>
                <p className="text-[11px] text-[#98989d]">
                  Setzt nur die abgeschlossenen Lektionen eines Fachs zurück – ideal für eine zweite komplette Wiederholungsrunde vor der Klausur.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SUBJECTS.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => {
                        onResetProgress(s.id);
                        setStatusMsg(`Fortschritt in ${s.short} (${s.name}) wurde zurückgesetzt.`);
                      }}
                      className="px-3 py-1.5 rounded-full bg-white/[0.07] hover:bg-[#ff375f]/20 hover:text-[#ff375f] text-xs font-medium text-[#f5f5f7] cursor-pointer transition"
                    >
                      {s.short} zurücksetzen
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#ff375f]/10 border border-[#ff375f]/30 space-y-3">
                <div className="text-xs font-semibold text-[#ff375f] flex items-center gap-1.5">
                  <Trash2 className="w-4 h-4" /> Kompletten Fortschritt zurücksetzen
                </div>
                <p className="text-xs text-[#d1d1d6]">
                  Setzt alle abgeschlossenen Lektionen, XP, Fehlerliste und gemeisterten Karteikarten auf 0 zurück.
                </p>
                {!confirmFullReset ? (
                  <button
                    onClick={() => setConfirmFullReset(true)}
                    className="px-4 py-2 rounded-full bg-[#ff375f]/20 hover:bg-[#ff375f]/30 text-[#ff375f] text-xs font-semibold cursor-pointer transition"
                  >
                    Alles zurücksetzen...
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        onResetProgress('all');
                        setConfirmFullReset(false);
                        setStatusMsg('Kompletter Fortschritt wurde sauber auf 0 zurückgesetzt.');
                      }}
                      className="px-4 py-2 rounded-full bg-[#ff375f] text-white text-xs font-semibold cursor-pointer"
                    >
                      Ja, wirklich alles auf 0 setzen
                    </button>
                    <button
                      onClick={() => setConfirmFullReset(false)}
                      className="px-3 py-2 rounded-full bg-white/[0.08] text-xs text-[#d1d1d6] cursor-pointer"
                    >
                      Abbrechen
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
