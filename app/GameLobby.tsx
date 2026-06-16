'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Hardcoded mock data ────────────────────────────────────────────────────

const FRIENDS = [
  { id: 1, initials: 'AX', name: 'AxelStrike', color: '#e74c3c', status: 'IN LOBBY' as const },
  { id: 2, initials: 'NK', name: 'NightKiller', color: '#9b59b6', status: 'IN MATCH' as const },
  { id: 3, initials: 'ZR', name: 'ZeroRecoil', color: '#2ecc71', status: 'IN LOBBY' as const },
  { id: 4, initials: 'TX', name: 'ToxicByte', color: '#f39c12', status: 'OFFLINE' as const },
  { id: 5, initials: 'SH', name: 'ShadowHex', color: '#1abc9c', status: 'IN MATCH' as const },
  { id: 6, initials: 'GR', name: 'GhostRig', color: '#e67e22', status: 'OFFLINE' as const },
];

const PARTY = [
  { id: 1, initials: 'YO', name: 'YOU', color: '#f5a623', ready: true, isUser: true },
  { id: 2, initials: 'ZR', name: 'ZeroRecoil', color: '#2ecc71', ready: true, isUser: false },
  { id: 3, initials: 'AX', name: 'AxelStrike', color: '#e74c3c', ready: false, isUser: false },
];

const LEADERBOARD = [
  { rank: 1, name: 'Ph4ntomX', xp: 48_320 },
  { rank: 2, name: 'NightKiller', xp: 41_750 },
  { rank: 3, name: 'ZeroRecoil', xp: 38_900 },
];

const EMOTES = ['👋', '🔥', '💀', '🎯'];

// ─── Status badge color map ────────────────────────────────────────────────

const STATUS_COLORS: Record<string, string> = {
  'IN LOBBY': '#39ff14',
  'IN MATCH': '#00d4ff',
  'OFFLINE': '#555566',
};

// ─── Sub-components ────────────────────────────────────────────────────────

function FogLayer() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" style={{ zIndex: 0 }}>
      <div
        style={{
          position: 'absolute', top: '20%', width: '60%', height: '120px',
          background: 'radial-gradient(ellipse, rgba(245,166,35,0.04) 0%, transparent 70%)',
          animation: 'drift1 22s linear infinite',
        }}
      />
      <div
        style={{
          position: 'absolute', top: '55%', width: '80%', height: '90px',
          background: 'radial-gradient(ellipse, rgba(0,212,255,0.03) 0%, transparent 70%)',
          animation: 'drift2 30s linear infinite',
        }}
      />
      <div
        style={{
          position: 'absolute', top: '70%', width: '50%', height: '150px',
          background: 'radial-gradient(ellipse, rgba(57,255,20,0.025) 0%, transparent 70%)',
          animation: 'drift3 18s linear infinite',
        }}
      />
    </div>
  );
}

function Avatar({
  initials, color, size = 48, online = false, spinning = false
}: {
  initials: string; color: string; size?: number; online?: boolean; spinning?: boolean;
}) {
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      {spinning && (
        <div
          className="absolute inset-0 rounded-full spin-ring"
          style={{
            background: `conic-gradient(#f5a623, #ffdd88, #f5a623, transparent 60%)`,
            padding: 2,
          }}
        />
      )}
      {online && !spinning && (
        <div
          className="absolute inset-0 rounded-full"
          style={{ boxShadow: '0 0 0 2px #39ff14, 0 0 10px #39ff14' }}
        />
      )}
      <div
        className="relative rounded-full flex items-center justify-center orbitron font-bold text-white"
        style={{
          width: spinning ? size - 6 : size,
          height: spinning ? size - 6 : size,
          background: color,
          fontSize: size * 0.3,
          zIndex: 1,
        }}
      >
        {initials}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const color = STATUS_COLORS[status] ?? '#555';
  return (
    <span
      className="text-xs font-semibold rajdhani px-2 py-0.5 rounded"
      style={{
        background: `${color}22`,
        color,
        border: `1px solid ${color}55`,
        letterSpacing: '0.05em',
      }}
    >
      {status}
    </span>
  );
}

function FriendsPanel() {
  const [invitedIds, setInvitedIds] = useState<Set<number>>(new Set());

  const handleInvite = (id: number) => {
    setInvitedIds(prev => new Set(prev).add(id));
    setTimeout(() => {
      setInvitedIds(prev => { const s = new Set(prev); s.delete(id); return s; });
    }, 2000);
  };

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="glass rounded-xl p-4 h-full flex flex-col gap-4"
    >
      {/* Header */}
      <div className="flex items-center gap-3 pb-2 border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
        <span
          className="inline-block w-2.5 h-2.5 rounded-full pulse-dot flex-shrink-0"
          style={{ background: '#39ff14' }}
        />
        <h2 className="orbitron text-sm font-bold tracking-widest" style={{ color: '#f5a623' }}>
          SQUAD NETWORK
        </h2>
      </div>

      {/* Friends list */}
      <div className="flex flex-col gap-2 flex-1 overflow-auto">
        {FRIENDS.map((friend, i) => {
          const isOnline = friend.status !== 'OFFLINE';
          return (
            <motion.div
              key={friend.id}
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 + i * 0.07 }}
              className="glass rounded-lg p-2.5 flex items-center gap-3"
              style={{ opacity: isOnline ? 1 : 0.5 }}
            >
              <Avatar initials={friend.initials} color={friend.color} size={38} online={isOnline} />
              <div className="flex-1 min-w-0">
                <div className="rajdhani font-semibold text-sm text-white truncate">{friend.name}</div>
                <StatusBadge status={friend.status} />
              </div>
              {isOnline && (
                <motion.button
                  whileTap={{ scale: 1.3 }}
                  onClick={() => handleInvite(friend.id)}
                  className="text-xs rajdhani font-bold px-2 py-1 rounded flex-shrink-0 transition-all"
                  style={{
                    background: invitedIds.has(friend.id) ? '#39ff1422' : '#f5a62322',
                    color: invitedIds.has(friend.id) ? '#39ff14' : '#f5a623',
                    border: `1px solid ${invitedIds.has(friend.id) ? '#39ff1455' : '#f5a62355'}`,
                  }}
                >
                  {invitedIds.has(friend.id) ? '✓ SENT' : '+ INVITE'}
                </motion.button>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Footer stat */}
      <div
        className="text-center text-xs rajdhani"
        style={{ color: 'rgba(255,255,255,0.3)', letterSpacing: '0.08em' }}
      >
        {FRIENDS.filter(f => f.status !== 'OFFLINE').length} ONLINE · {FRIENDS.length} TOTAL
      </div>
    </motion.div>
  );
}

function ReadyBadge({ ready }: { ready: boolean }) {
  return (
    <span
      className="text-xs font-bold rajdhani px-3 py-1 rounded-full"
      style={
        ready
          ? {
              background: '#00d4ff22',
              color: '#00d4ff',
              border: '1px solid #00d4ff55',
              boxShadow: '0 0 8px #00d4ff44',
              animation: ready ? 'pulseDot 2s infinite' : 'none',
            }
          : {
              background: '#ff444422',
              color: '#ff6666',
              border: '1px solid #ff444455',
            }
      }
    >
      {ready ? 'READY' : 'NOT READY'}
    </span>
  );
}

function EmoteBar({ onEmote }: { onEmote: (e: string) => void }) {
  return (
    <div className="flex gap-1 justify-center mt-2">
      {EMOTES.map(emote => (
        <motion.button
          key={emote}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onEmote(emote)}
          className="w-8 h-8 rounded text-base flex items-center justify-center transition-all"
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.12)',
          }}
        >
          {emote}
        </motion.button>
      ))}
    </div>
  );
}

function PartySlot({
  member, showEmote, onEmote
}: {
  member: typeof PARTY[0] | null;
  showEmote: string | null;
  onEmote: (e: string) => void;
}) {
  if (!member) {
    // Empty slot
    return (
      <motion.div
        layout
        whileHover={{ scale: 1.02, boxShadow: '0 0 20px #f5a62344' }}
        className="rounded-xl flex flex-col items-center justify-center gap-2 cursor-pointer transition-shadow"
        style={{
          width: 180, height: 260,
          border: '2px dashed rgba(245,166,35,0.3)',
          background: 'rgba(245,166,35,0.03)',
        }}
      >
        <span className="text-4xl" style={{ color: '#f5a62366' }}>+</span>
        <span
          className="rajdhani text-xs font-semibold tracking-widest"
          style={{ color: '#f5a62388' }}
        >
          INVITE PLAYER
        </span>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      className="glass rounded-xl flex flex-col items-center justify-center gap-3 p-4 relative overflow-hidden"
      style={{ width: 180, height: 260 }}
    >
      {/* Emote overlay */}
      <AnimatePresence>
        {showEmote && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1.4 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="absolute inset-0 flex items-center justify-center z-10 text-5xl"
            style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
          >
            {showEmote}
            {/* TODO: replace with actual Lottie JSON */}
          </motion.div>
        )}
      </AnimatePresence>

      <Avatar
        initials={member.initials}
        color={member.color}
        size={member.isUser ? 68 : 58}
        online={true}
        spinning={member.isUser}
      />

      <div className="text-center">
        <div
          className="orbitron font-bold text-sm mb-1"
          style={{ color: member.isUser ? '#f5a623' : '#fff' }}
        >
          {member.name}
        </div>
        <ReadyBadge ready={member.ready} />
      </div>

      {member.isUser && <EmoteBar onEmote={onEmote} />}
    </motion.div>
  );
}

function CenterPanel() {
  const [mode, setMode] = useState<'DUO' | 'SQUAD'>('SQUAD');
  const [searching, setSearching] = useState(false);
  const [searchSeconds, setSearchSeconds] = useState(0);
  const [activeEmote, setActiveEmote] = useState<string | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const emoteTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleFindMatch = () => {
    setSearching(true);
    setSearchSeconds(0);
    intervalRef.current = setInterval(() => setSearchSeconds(s => s + 1), 1000);
  };

  const handleCancel = () => {
    setSearching(false);
    setSearchSeconds(0);
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const handleEmote = (emote: string) => {
    setActiveEmote(emote);
    if (emoteTimerRef.current) clearTimeout(emoteTimerRef.current);
    emoteTimerRef.current = setTimeout(() => setActiveEmote(null), 2500);
  };

  useEffect(() => () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (emoteTimerRef.current) clearTimeout(emoteTimerRef.current);
  }, []);

  const slotCount = mode === 'DUO' ? 2 : 4;
  const slots: (typeof PARTY[0] | null)[] = Array.from({ length: slotCount }, (_, i) =>
    i < PARTY.length ? PARTY[i] : null
  );
  const visibleSlots = mode === 'DUO' ? slots.slice(0, 2) : slots;

  return (
    <motion.div
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
      className="flex flex-col items-center gap-6 h-full"
    >
      {/* Title */}
      <div className="text-center pt-4">
        <h1
          className="orbitron font-black text-3xl tracking-widest flicker-text"
          style={{ color: '#f5a623', textShadow: '0 0 20px #f5a62366' }}
        >
          DEEBUG MISSION LOBBY
        </h1>
        <p className="rajdhani text-sm mt-1" style={{ color: 'rgba(255,255,255,0.35)', letterSpacing: '0.2em' }}>
          BATTLE ROYALE · SEASON 7
        </p>
      </div>

      {/* Mode toggle */}
      <div className="glass rounded-full p-1 flex gap-1">
        {(['DUO', 'SQUAD'] as const).map(m => (
          <motion.button
            key={m}
            onClick={() => setMode(m)}
            className="relative px-8 py-2 rounded-full orbitron text-sm font-bold tracking-widest transition-colors"
            style={{ color: mode === m ? '#0a0a0f' : 'rgba(255,255,255,0.4)' }}
          >
            {mode === m && (
              <motion.div
                layoutId="modeHighlight"
                className="absolute inset-0 rounded-full"
                style={{ background: '#f5a623' }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
            <span className="relative z-10">{m}</span>
          </motion.button>
        ))}
      </div>

      {/* Party grid */}
      <div className="flex gap-4 items-end justify-center">
        <AnimatePresence mode="popLayout">
          {visibleSlots.map((slot, i) => (
            <motion.div
              key={`slot-${i}`}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ delay: i * 0.05 }}
              layout
            >
              <PartySlot
                member={slot}
                showEmote={slot?.isUser ? activeEmote : null}
                onEmote={handleEmote}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Find Match / Searching */}
      <div className="w-full max-w-md flex flex-col gap-3">
        <AnimatePresence mode="wait">
          {!searching ? (
            <motion.button
              key="findmatch"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleFindMatch}
              className="w-full py-4 rounded-xl orbitron font-black text-lg tracking-widest text-black"
              style={{
                background: 'linear-gradient(135deg, #f5a623 0%, #ffcc00 50%, #f5a623 100%)',
                boxShadow: '0 0 30px #f5a62355, 0 4px 15px rgba(0,0,0,0.4)',
              }}
            >
              FIND MATCH
            </motion.button>
          ) : (
            <motion.div
              key="searching"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col gap-3"
            >
              <div
                className="w-full py-4 rounded-xl flex items-center justify-center gap-4 orbitron font-black text-lg tracking-widest"
                style={{
                  background: 'rgba(0,212,255,0.08)',
                  border: '1px solid #00d4ff44',
                  color: '#00d4ff',
                  boxShadow: '0 0 20px #00d4ff22',
                }}
              >
                <div
                  className="w-6 h-6 rounded-full spinner"
                  style={{ border: '3px solid rgba(0,212,255,0.2)', borderTopColor: '#00d4ff' }}
                />
                SEARCHING... {searchSeconds}s
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleCancel}
                className="w-full py-2 rounded-xl rajdhani font-bold tracking-widest text-sm"
                style={{
                  background: 'rgba(255,60,60,0.1)',
                  border: '1px solid rgba(255,60,60,0.3)',
                  color: '#ff6666',
                }}
              >
                CANCEL SEARCH
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function CountdownTimer({ initialSeconds }: { initialSeconds: number }) {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds(s => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  const urgent = seconds < 120;

  return (
    <span
      className={`orbitron font-black text-2xl ${urgent ? 'red-flash' : ''}`}
      style={urgent ? {} : { color: '#f5a623', textShadow: '0 0 10px #f5a62366' }}
    >
      {mins}:{secs}
    </span>
  );
}

const leaderboardVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const leaderboardItem = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
};

const RANK_COLORS = ['#f5a623', '#aaaaaa', '#cd7f32'];
const RANK_LABELS = ['1ST', '2ND', '3RD'];

function RightPanel() {
  const [vaultHovered, setVaultHovered] = useState(false);

  return (
    <motion.div
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
      className="flex flex-col gap-4 h-full"
    >
      {/* Active Challenge */}
      <div className="glass rounded-xl p-4">
        <div
          className="text-xs rajdhani font-bold tracking-widest mb-3"
          style={{ color: 'rgba(255,255,255,0.35)' }}
        >
          ◆ ACTIVE CHALLENGE
        </div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <h3 className="orbitron font-bold text-sm" style={{ color: '#fff', lineHeight: 1.3 }}>
            AUTH TOKEN EXPLOIT
          </h3>
          <span
            className="text-xs rajdhani font-bold px-2 py-0.5 rounded flex-shrink-0"
            style={{ background: '#ff333322', color: '#ff5555', border: '1px solid #ff333355' }}
          >
            HARD
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="rajdhani font-semibold text-sm" style={{ color: '#39ff14' }}>+450 XP</span>
          <CountdownTimer initialSeconds={14 * 60 + 32} />
        </div>
        <div className="mt-3 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
          <div className="h-full rounded-full" style={{ width: '62%', background: 'linear-gradient(90deg, #f5a623, #ffcc00)' }} />
        </div>
        <div className="text-xs rajdhani mt-1" style={{ color: 'rgba(255,255,255,0.3)' }}>62% COMPLETED</div>
      </div>

      {/* Mode Info */}
      <div className="glass rounded-xl p-4 flex flex-col gap-3">
        <div className="text-xs rajdhani font-bold tracking-widest mb-1" style={{ color: 'rgba(255,255,255,0.35)' }}>◆ MATCH INFO</div>
        {[
          { icon: '👥', label: 'TEAM SIZE', value: 'SQUAD (4)' },
          { icon: '⚡', label: 'MATCH TYPE', value: 'LIVE HACKATHON' },
        ].map(row => (
          <div key={row.label} className="flex items-center justify-between">
            <span className="rajdhani text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>{row.icon} {row.label}</span>
            <span className="rajdhani font-bold text-sm" style={{ color: '#00d4ff' }}>{row.value}</span>
          </div>
        ))}
      </div>

      {/* Leaderboard */}
      <div className="glass rounded-xl p-4 flex-1">
        <div className="text-xs rajdhani font-bold tracking-widest mb-4" style={{ color: 'rgba(255,255,255,0.35)' }}>◆ TOP PLAYERS THIS WEEK</div>
        <motion.div
          className="flex flex-col gap-2"
          variants={leaderboardVariants}
          initial="hidden"
          animate="visible"
        >
          {LEADERBOARD.map((player, i) => (
            <motion.div
              key={player.rank}
              variants={leaderboardItem}
              className="glass rounded-lg p-3 flex items-center gap-3"
            >
              <span className="orbitron font-black text-sm w-8 text-center" style={{ color: RANK_COLORS[i] }}>{RANK_LABELS[i]}</span>
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center orbitron text-xs font-bold text-white flex-shrink-0"
                style={{ background: RANK_COLORS[i] + '44', border: `1px solid ${RANK_COLORS[i]}66` }}
              >
                {player.name.slice(0, 2).toUpperCase()}
              </div>
              <span className="rajdhani font-semibold text-sm text-white flex-1">{player.name}</span>
              <span className="rajdhani font-bold text-sm" style={{ color: RANK_COLORS[i] }}>{player.xp.toLocaleString()} XP</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Challenge Vault Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        onHoverStart={() => setVaultHovered(true)}
        onHoverEnd={() => setVaultHovered(false)}
        className="w-full py-3 rounded-xl orbitron font-bold text-sm tracking-widest transition-all duration-300"
        style={{
          background: vaultHovered ? '#00d4ff' : 'transparent',
          border: '1px solid #00d4ff',
          color: vaultHovered ? '#0a0a0f' : '#00d4ff',
          boxShadow: vaultHovered ? '0 0 20px #00d4ff44' : 'none',
        }}
      >
        OPEN CHALLENGE VAULT
      </motion.button>
    </motion.div>
  );
}

// ─── Main GameLobby ────────────────────────────────────────────────────────

export default function GameLobby() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden"
      style={{ background: '#0a0a0f', minWidth: 1280 }}
    >
      <FogLayer />

      {/* Grid lines background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(245,166,35,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(245,166,35,0.03) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          zIndex: 1,
        }}
      />

      {/* Top bar */}
      <div
        className="relative flex items-center justify-between px-8 py-3 z-10"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
      >
        <div className="flex items-center gap-3">
          <div className="orbitron font-black text-lg tracking-widest" style={{ color: '#f5a623' }}>◈ DEEBUG</div>
          <div
            className="rajdhani text-xs tracking-widest px-2 py-0.5 rounded"
            style={{ background: '#39ff1422', color: '#39ff14', border: '1px solid #39ff1444' }}
          >
            ONLINE
          </div>
        </div>
        <div className="flex items-center gap-6">
          {[
            { label: 'RANK', value: 'DIAMOND II' },
            { label: 'KILLS', value: '1,247' },
            { label: 'WIN RATE', value: '32.4%' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <div className="orbitron text-xs font-bold" style={{ color: '#f5a623' }}>{stat.value}</div>
              <div className="rajdhani text-xs" style={{ color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em' }}>{stat.label}</div>
            </div>
          ))}
          <div
            className="orbitron text-sm font-bold px-3 py-1 rounded"
            style={{ background: '#f5a62322', color: '#f5a623', border: '1px solid #f5a62344' }}
          >
            ⚡ 12,450 XP
          </div>
        </div>
      </div>

      {/* Three-column layout */}
      <div
        className="relative grid h-[calc(100vh-56px)] gap-4 p-4 z-10"
        style={{ gridTemplateColumns: '25% 50% 25%' }}
      >
        <FriendsPanel />
        <CenterPanel />
        <RightPanel />
      </div>
    </div>
  );
}
