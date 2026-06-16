'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Mock Data ────────────────────────────────────────────────────────────────

const FRIENDS = [
  { id:1, initials:'AX', name:'AxelStrike',  color:'#e74c3c', status:'IN LOBBY' as const },
  { id:2, initials:'NK', name:'NightKiller', color:'#9b59b6', status:'IN MATCH' as const },
  { id:3, initials:'ZR', name:'ZeroRecoil',  color:'#2ecc71', status:'IN LOBBY' as const },
  { id:4, initials:'TX', name:'ToxicByte',   color:'#f39c12', status:'OFFLINE'  as const },
  { id:5, initials:'SH', name:'ShadowHex',   color:'#1abc9c', status:'IN MATCH' as const },
  { id:6, initials:'GR', name:'GhostRig',    color:'#e67e22', status:'OFFLINE'  as const },
];

const PARTY = [
  { id:1, initials:'YO', name:'YOU',        color:'#f5a623', ready:true,  isUser:true  },
  { id:2, initials:'ZR', name:'ZeroRecoil', color:'#2ecc71', ready:true,  isUser:false },
  { id:3, initials:'AX', name:'AxelStrike', color:'#e74c3c', ready:false, isUser:false },
];

const LEADERBOARD = [
  { rank:1, name:'Ph4ntomX',    xp:48320 },
  { rank:2, name:'NightKiller', xp:41750 },
  { rank:3, name:'ZeroRecoil',  xp:38900 },
];

const EMOTES = ['👋','🔥','💀','🎯'];
const STATUS_COLORS: Record<string,string> = {
  'IN LOBBY': '#39ff14',
  'IN MATCH': '#00d4ff',
  'OFFLINE':  '#44445a',
};
const RANK_COLORS = ['#f5a623','#aaaaaa','#cd7f32'];
const RANK_LABELS = ['1ST','2ND','3RD'];

// ─── SVG Humanoid Character ──────────────────────────────────────────────────

function SoldierAvatar({ color, size = 120, isUser = false, animated = false }: {
  color: string; size?: number; isUser?: boolean; animated?: boolean;
}) {
  const s = size;
  return (
    <div
      className={animated ? 'hero-float' : ''}
      style={{ width: s, height: s, position: 'relative', flexShrink: 0 }}
    >
      {/* Outer glow ring for user */}
      {isUser && (
        <div
          className="spin-ring"
          style={{
            position: 'absolute', inset: -4,
            borderRadius: '50%',
            background: `conic-gradient(${color}, #fff8, ${color}, transparent 55%)`,
            zIndex: 0,
          }}
        />
      )}
      <svg
        viewBox="0 0 100 100"
        width={s}
        height={s}
        style={{ position: 'relative', zIndex: 1 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id={`bodyGrad-${color.replace('#','')}`} cx="50%" cy="40%" r="60%">
            <stop offset="0%"  stopColor={color} stopOpacity="0.9" />
            <stop offset="100%" stopColor={color} stopOpacity="0.35" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        {/* Shadow ellipse */}
        <ellipse cx="50" cy="96" rx="22" ry="4" fill="rgba(0,0,0,0.4)" />

        {/* Legs */}
        <rect x="36" y="68" width="11" height="24" rx="5" fill={`url(#bodyGrad-${color.replace('#','')})`} opacity="0.85" />
        <rect x="53" y="68" width="11" height="24" rx="5" fill={`url(#bodyGrad-${color.replace('#','')})`} opacity="0.85" />

        {/* Boots */}
        <rect x="33" y="86" width="14" height="8" rx="4" fill={color} opacity="0.6" />
        <rect x="53" y="86" width="14" height="8" rx="4" fill={color} opacity="0.6" />

        {/* Body / Tactical vest */}
        <rect x="30" y="40" width="40" height="32" rx="8" fill={`url(#bodyGrad-${color.replace('#','')})`} />
        {/* vest details */}
        <rect x="44" y="44" width="12" height="3" rx="1.5" fill="rgba(255,255,255,0.25)" />
        <rect x="44" y="50" width="12" height="3" rx="1.5" fill="rgba(255,255,255,0.2)" />
        <rect x="44" y="56" width="12" height="3" rx="1.5" fill="rgba(255,255,255,0.15)" />
        {/* chest pocket */}
        <rect x="32" y="46" width="9" height="7" rx="2" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />

        {/* Left arm */}
        <rect x="16" y="41" width="13" height="26" rx="6" fill={`url(#bodyGrad-${color.replace('#','')})`} opacity="0.9" />
        {/* Right arm */}
        <rect x="71" y="41" width="13" height="26" rx="6" fill={`url(#bodyGrad-${color.replace('#','')})`} opacity="0.9" />

        {/* Weapon (right hand) */}
        <rect x="80" y="54" width="14" height="4" rx="2" fill="#333" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
        <rect x="87" y="51" width="4" height="4" rx="1" fill="#555" />

        {/* Neck */}
        <rect x="44" y="31" width="12" height="10" rx="4" fill={`url(#bodyGrad-${color.replace('#','')})`} />

        {/* Head */}
        <circle cx="50" cy="22" r="15" fill={`url(#bodyGrad-${color.replace('#','')})`} filter="url(#glow)" />

        {/* Helmet top */}
        <path d="M36 20 Q36 6 50 6 Q64 6 64 20 Z" fill={color} opacity="0.7" />
        {/* Helmet visor */}
        <path d="M37 21 Q37 16 50 16 Q63 16 63 21 L62 24 Q50 20 38 24 Z" fill="rgba(0,200,255,0.35)" />
        {/* Visor shine */}
        <path d="M40 18 Q50 15 60 18" stroke="rgba(255,255,255,0.4)" strokeWidth="1" fill="none" />

        {/* Eyes glow */}
        <ellipse cx="44" cy="23" rx="3" ry="2" fill={isUser ? '#f5a623' : 'rgba(0,212,255,0.8)'} />
        <ellipse cx="56" cy="23" rx="3" ry="2" fill={isUser ? '#f5a623' : 'rgba(0,212,255,0.8)'} />

        {/* Ear pieces */}
        <circle cx="35" cy="22" r="2.5" fill={color} opacity="0.6" />
        <circle cx="65" cy="22" r="2.5" fill={color} opacity="0.6" />

        {/* Shoulder pads */}
        <ellipse cx="29" cy="42" rx="8" ry="5" fill={color} opacity="0.6" />
        <ellipse cx="71" cy="42" rx="8" ry="5" fill={color} opacity="0.6" />
      </svg>
    </div>

  );
}

// ─── Small circle avatar for friends list ────────────────────────────────────

function MiniAvatar({ initials, color, size=36, online=false }: {
  initials:string; color:string; size?:number; online?:boolean;
}) {
  return (
    <div className="relative flex-shrink-0" style={{ width:size, height:size }}>
      {online && (
        <div style={{
          position:'absolute', inset:-2, borderRadius:'50%',
          boxShadow:`0 0 0 2px ${color}88, 0 0 8px ${color}55`,
        }} />
      )}
      <div className="rounded-full flex items-center justify-center orbitron font-bold text-white"
        style={{ width:size, height:size, background:color, fontSize:size*0.33 }}>
        {initials}
      </div>
      {online && (
        <span className="pulse-dot absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2"
          style={{ background:'#39ff14', borderColor:'#0a0a0f' }} />
      )}
    </div>
  );
}

// ─── Fog background ───────────────────────────────────────────────────────────

function FogLayer() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" style={{zIndex:0}}>
      <div style={{ position:'absolute', top:'15%', width:'55%', height:'130px', background:'radial-gradient(ellipse, rgba(245,166,35,0.05) 0%, transparent 70%)', animation:'drift1 24s linear infinite' }} />
      <div style={{ position:'absolute', top:'50%', width:'70%', height:'100px', background:'radial-gradient(ellipse, rgba(0,212,255,0.04) 0%, transparent 70%)', animation:'drift2 32s linear infinite' }} />
      <div style={{ position:'absolute', top:'72%', width:'45%', height:'160px', background:'radial-gradient(ellipse, rgba(57,255,20,0.03) 0%, transparent 70%)', animation:'drift3 20s linear infinite' }} />
    </div>
  );
}

// ─── Status badge ─────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status:string }) {
  const c = STATUS_COLORS[status] ?? '#555';
  return (
    <span className="rajdhani text-xs font-bold px-2 py-0.5 rounded"
      style={{ background:`${c}22`, color:c, border:`1px solid ${c}44`, letterSpacing:'0.05em' }}>
      {status}
    </span>
  );
}

// ─── Friends panel ────────────────────────────────────────────────────────────

function FriendsPanel() {
  const [invited, setInvited] = useState<Set<number>>(new Set());
  const invite = (id:number) => {
    setInvited(p => new Set(p).add(id));
    setTimeout(() => setInvited(p => { const s=new Set(p); s.delete(id); return s; }), 2000);
  };
  return (
    <motion.div
      initial={{ x:-80, opacity:0 }} animate={{ x:0, opacity:1 }}
      transition={{ duration:0.55, ease:'easeOut' }}
      className="glass rounded-2xl flex flex-col"
      style={{ height:'100%', overflow:'hidden' }}
    >
      {/* header */}
      <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom:'1px solid rgba(255,255,255,0.07)', flexShrink:0 }}>
        <span className="pulse-dot w-2.5 h-2.5 rounded-full" style={{ background:'#39ff14', display:'inline-block' }} />
        <h2 className="orbitron text-xs font-bold tracking-widest" style={{ color:'#f5a623' }}>SQUAD NETWORK</h2>
      </div>
      {/* list */}
      <div className="flex flex-col gap-1.5 p-3 overflow-y-auto flex-1">
        {FRIENDS.map((f,i) => {
          const on = f.status !== 'OFFLINE';
          return (
            <motion.div key={f.id}
              initial={{ x:-24, opacity:0 }} animate={{ x:0, opacity:1 }}
              transition={{ delay:0.08+i*0.06 }}
              className="glass-strong rounded-xl flex items-center gap-3 px-3 py-2.5"
              style={{ opacity: on ? 1 : 0.45 }}
            >
              <MiniAvatar initials={f.initials} color={f.color} size={36} online={on} />
              <div className="flex-1 min-w-0">
                <div className="rajdhani font-semibold text-sm text-white truncate">{f.name}</div>
                <StatusBadge status={f.status} />
              </div>
              {on && (
                <motion.button whileTap={{ scale:1.25 }} onClick={() => invite(f.id)}
                  className="rajdhani text-xs font-bold px-2 py-1 rounded-lg flex-shrink-0"
                  style={{
                    background: invited.has(f.id) ? '#39ff1420' : '#f5a62320',
                    color:      invited.has(f.id) ? '#39ff14'   : '#f5a623',
                    border:    `1px solid ${invited.has(f.id) ? '#39ff1450' : '#f5a62350'}`,
                  }}>
                  {invited.has(f.id) ? '✓' : '+'}
                </motion.button>
              )}
            </motion.div>
          );
        })}
      </div>
      {/* footer */}
      <div className="px-4 py-2 text-center rajdhani text-xs" style={{ color:'rgba(255,255,255,0.25)', borderTop:'1px solid rgba(255,255,255,0.06)', flexShrink:0 }}>
        {FRIENDS.filter(f=>f.status!=='OFFLINE').length} ONLINE · {FRIENDS.length} TOTAL
      </div>
    </motion.div>
  );
}

// ─── Party slot card ──────────────────────────────────────────────────────────

function PartyCard({ member, emote, onEmote }: {
  member: typeof PARTY[0] | null;
  emote: string|null;
  onEmote: (e:string) => void;
}) {
  if (!member) return (
    <motion.div layout
      whileHover={{ scale:1.03, boxShadow:'0 0 24px #f5a62344' }}
      className="rounded-2xl flex flex-col items-center justify-center gap-3 cursor-pointer"
      style={{
        width:160, height:280,
        border:'2px dashed rgba(245,166,35,0.25)',
        background:'rgba(245,166,35,0.03)',
        flexShrink:0,
      }}
    >
      <div className="text-4xl" style={{ color:'rgba(245,166,35,0.35)' }}>+</div>
      <div className="rajdhani text-xs font-semibold tracking-widest text-center px-3" style={{ color:'rgba(245,166,35,0.5)' }}>INVITE PLAYER</div>
    </motion.div>
  );

  const ready = member.ready;
  return (
    <motion.div layout
      className="glass-strong rounded-2xl flex flex-col items-center pt-5 pb-4 px-3 relative overflow-hidden"
      style={{ width:160, height:280, flexShrink:0 }}
    >
      {/* top accent line */}
      <div style={{ position:'absolute', top:0, left:'15%', right:'15%', height:2, background: member.isUser ? '#f5a623' : ready ? '#00d4ff' : '#ff4444', borderRadius:2 }} />

      {/* emote overlay */}
      <AnimatePresence>
        {emote && (
          <motion.div
            initial={{ opacity:0, scale:0.4 }} animate={{ opacity:1, scale:1.5 }} exit={{ opacity:0, scale:0.4 }}
            className="absolute inset-0 z-20 flex items-center justify-center text-5xl"
            style={{ background:'rgba(0,0,0,0.6)', backdropFilter:'blur(6px)' }}
          >
            {emote}
            {/* TODO: replace with actual Lottie JSON */}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Character */}
      <div style={{ position:'relative', marginBottom:8 }}>
        <SoldierAvatar color={member.color} size={110} isUser={member.isUser} animated={true} />
      </div>

      {/* Name */}
      <div className="orbitron font-black text-xs tracking-wider mb-2" style={{ color: member.isUser ? '#f5a623' : '#ffffff' }}>
        {member.name}
      </div>

      {/* Ready badge */}
      <div
        className={`rajdhani text-xs font-bold px-3 py-1 rounded-full mb-2 ${ready ? 'ready-pulse' : ''}`}
        style={ready
          ? { background:'#00d4ff18', color:'#00d4ff', border:'1px solid #00d4ff55' }
          : { background:'#ff444418', color:'#ff6666', border:'1px solid #ff444455' }
        }
      >
        {ready ? 'READY' : 'NOT READY'}
      </div>

      {/* Emote bar — only for user */}
      {member.isUser && (
        <div className="flex gap-1 mt-1">
          {EMOTES.map(e => (
            <motion.button key={e} whileHover={{ scale:1.2 }} whileTap={{ scale:0.85 }}
              onClick={() => onEmote(e)}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-sm"
              style={{ background:'rgba(255,255,255,0.07)', border:'1px solid rgba(255,255,255,0.12)' }}
            >{e}</motion.button>
          ))}
        </div>
      )}
    </motion.div>
  );
}

// ─── Center panel ─────────────────────────────────────────────────────────────

function CenterPanel() {
  const [mode, setMode] = useState<'DUO'|'SQUAD'>('SQUAD');
  const [searching, setSearching] = useState(false);
  const [secs, setSecs] = useState(0);
  const [emote, setEmote] = useState<string|null>(null);
  const ivRef = useRef<ReturnType<typeof setInterval>|null>(null);
  const emRef = useRef<ReturnType<typeof setTimeout>|null>(null);

  const startSearch = () => {
    setSearching(true); setSecs(0);
    ivRef.current = setInterval(() => setSecs(s => s+1), 1000);
  };
  const cancelSearch = () => {
    setSearching(false); setSecs(0);
    if (ivRef.current) clearInterval(ivRef.current);
  };
  const triggerEmote = (e:string) => {
    setEmote(e);
    if (emRef.current) clearTimeout(emRef.current);
    emRef.current = setTimeout(() => setEmote(null), 2500);
  };
  useEffect(() => () => {
    if (ivRef.current) clearInterval(ivRef.current);
    if (emRef.current) clearTimeout(emRef.current);
  }, []);

  const count = mode==='DUO' ? 2 : 4;
  const slots: (typeof PARTY[0]|null)[] = Array.from({length:count}, (_,i) => PARTY[i] ?? null);

  return (
    <motion.div
      initial={{ y:-50, opacity:0 }} animate={{ y:0, opacity:1 }}
      transition={{ duration:0.55, ease:'easeOut', delay:0.12 }}
      className="flex flex-col items-center"
      style={{ height:'100%', gap:16, overflow:'hidden' }}
    >
      {/* Title */}
      <div className="text-center" style={{ flexShrink:0, paddingTop:8 }}>
        <h1 className="orbitron font-black flicker-text" style={{ fontSize:26, color:'#f5a623', textShadow:'0 0 24px #f5a62366', letterSpacing:'0.12em' }}>
          DEEBUG MISSION LOBBY
        </h1>
        <p className="rajdhani text-xs mt-1" style={{ color:'rgba(255,255,255,0.3)', letterSpacing:'0.22em' }}>BATTLE ROYALE · SEASON 7</p>
      </div>

      {/* Mode toggle */}
      <div className="glass rounded-full p-1 flex gap-1" style={{ flexShrink:0 }}>
        {(['DUO','SQUAD'] as const).map(m => (
          <motion.button key={m} onClick={()=>setMode(m)}
            className="relative px-7 py-1.5 rounded-full orbitron text-xs font-bold tracking-widest"
            style={{ color: mode===m ? '#0a0a0f' : 'rgba(255,255,255,0.4)' }}
          >
            {mode===m && <motion.div layoutId="modeBg" className="absolute inset-0 rounded-full" style={{background:'#f5a623'}} transition={{type:'spring',stiffness:280,damping:28}} />}
            <span className="relative z-10">{m}</span>
          </motion.button>
        ))}
      </div>

      {/* Party slots */}
      <div className="flex items-end justify-center" style={{ gap:12, flexShrink:0 }}>
        <AnimatePresence mode="popLayout">
          {slots.map((slot,i) => (
            <motion.div key={`s${i}`}
              initial={{opacity:0, scale:0.8}} animate={{opacity:1, scale:1}} exit={{opacity:0, scale:0.8}}
              transition={{delay:i*0.05}} layout
            >
              <PartyCard member={slot} emote={slot?.isUser ? emote : null} onEmote={triggerEmote} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Find match */}
      <div style={{ width:'100%', maxWidth:380, flexShrink:0 }}>
        <AnimatePresence mode="wait">
          {!searching ? (
            <motion.button key="find"
              initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}}
              whileHover={{scale:1.03}} whileTap={{scale:0.97}}
              onClick={startSearch}
              className="w-full py-3.5 rounded-xl orbitron font-black text-base tracking-widest text-black"
              style={{ background:'linear-gradient(135deg,#f5a623,#ffcc00,#f5a623)', boxShadow:'0 0 28px #f5a62344, 0 4px 12px rgba(0,0,0,0.5)' }}
            >
              FIND MATCH
            </motion.button>
          ) : (
            <motion.div key="srch"
              initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}}
              className="flex flex-col gap-2"
            >
              <div className="w-full py-3.5 rounded-xl flex items-center justify-center gap-3 orbitron font-black text-sm tracking-widest"
                style={{ background:'rgba(0,212,255,0.08)', border:'1px solid #00d4ff44', color:'#00d4ff', boxShadow:'0 0 18px #00d4ff22' }}
              >
                <div className="spinner-anim w-5 h-5 rounded-full" style={{ border:'2.5px solid rgba(0,212,255,0.2)', borderTopColor:'#00d4ff' }} />
                SEARCHING... {secs}s
              </div>
              <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.97}} onClick={cancelSearch}
                className="w-full py-2 rounded-xl rajdhani font-bold tracking-widest text-sm"
                style={{ background:'rgba(255,50,50,0.08)', border:'1px solid rgba(255,50,50,0.3)', color:'#ff6666' }}
              >CANCEL SEARCH</motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ─── Countdown timer ──────────────────────────────────────────────────────────

function Countdown({ init }: { init:number }) {
  const [s, setS] = useState(init);
  useEffect(() => {
    const id = setInterval(() => setS(v => v>0 ? v-1 : 0), 1000);
    return () => clearInterval(id);
  }, []);
  const m = Math.floor(s/60).toString().padStart(2,'0');
  const sec = (s%60).toString().padStart(2,'0');
  return (
    <span className={`orbitron font-black text-xl ${s<120?'red-flash':''}`}
      style={s<120 ? {} : { color:'#f5a623', textShadow:'0 0 10px #f5a62355' }}>
      {m}:{sec}
    </span>
  );
}

// ─── Right panel ──────────────────────────────────────────────────────────────

const lbParent = { hidden:{}, visible:{ transition:{ staggerChildren:0.1 } } };
const lbChild  = { hidden:{opacity:0,x:20}, visible:{opacity:1,x:0,transition:{duration:0.35}} };

function RightPanel() {
  const [vHover, setVHover] = useState(false);
  return (
    <motion.div
      initial={{ x:80, opacity:0 }} animate={{ x:0, opacity:1 }}
      transition={{ duration:0.55, ease:'easeOut', delay:0.24 }}
      className="flex flex-col"
      style={{ height:'100%', gap:10, overflow:'hidden' }}
    >
      {/* Active challenge */}
      <div className="glass rounded-2xl p-4" style={{ flexShrink:0 }}>
        <div className="rajdhani text-xs font-bold tracking-widest mb-2" style={{ color:'rgba(255,255,255,0.3)' }}>◆ ACTIVE CHALLENGE</div>
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="orbitron font-bold text-sm leading-tight" style={{ color:'#fff' }}>AUTH TOKEN EXPLOIT</div>
          <span className="rajdhani text-xs font-bold px-2 py-0.5 rounded flex-shrink-0"
            style={{ background:'#ff333320', color:'#ff5555', border:'1px solid #ff333345' }}>HARD</span>
        </div>
        <div className="flex items-center justify-between mb-2">
          <span className="rajdhani font-bold text-sm" style={{ color:'#39ff14' }}>+450 XP</span>
          <Countdown init={14*60+32} />
        </div>
        <div className="h-1.5 rounded-full overflow-hidden" style={{ background:'rgba(255,255,255,0.07)' }}>
          <div className="h-full rounded-full" style={{ width:'62%', background:'linear-gradient(90deg,#f5a623,#ffcc00)' }} />
        </div>
        <div className="rajdhani text-xs mt-1" style={{ color:'rgba(255,255,255,0.25)' }}>62% COMPLETED</div>
      </div>

      {/* Match info */}
      <div className="glass rounded-2xl p-4" style={{ flexShrink:0 }}>
        <div className="rajdhani text-xs font-bold tracking-widest mb-2" style={{ color:'rgba(255,255,255,0.3)' }}>◆ MATCH INFO</div>
        {[{icon:'👥',label:'TEAM SIZE',val:'SQUAD (4)'},{icon:'⚡',label:'MATCH TYPE',val:'LIVE HACKATHON'}].map(r => (
          <div key={r.label} className="flex items-center justify-between py-1">
            <span className="rajdhani text-xs" style={{ color:'rgba(255,255,255,0.4)' }}>{r.icon} {r.label}</span>
            <span className="rajdhani text-xs font-bold" style={{ color:'#00d4ff' }}>{r.val}</span>
          </div>
        ))}
      </div>

      {/* Leaderboard */}
      <div className="glass rounded-2xl p-4 flex-1 overflow-hidden flex flex-col">
        <div className="rajdhani text-xs font-bold tracking-widest mb-3" style={{ color:'rgba(255,255,255,0.3)', flexShrink:0 }}>◆ TOP PLAYERS THIS WEEK</div>
        <motion.div className="flex flex-col gap-2" variants={lbParent} initial="hidden" animate="visible">
          {LEADERBOARD.map((p,i) => (
            <motion.div key={p.rank} variants={lbChild}
              className="glass-strong rounded-xl px-3 py-2 flex items-center gap-2">
              <span className="orbitron font-black text-xs w-7" style={{ color:RANK_COLORS[i] }}>{RANK_LABELS[i]}</span>
              <div className="w-7 h-7 rounded-full flex items-center justify-center orbitron text-xs font-bold text-white flex-shrink-0"
                style={{ background:RANK_COLORS[i]+'33', border:`1px solid ${RANK_COLORS[i]}55` }}>
                {p.name.slice(0,2).toUpperCase()}
              </div>
              <span className="rajdhani font-semibold text-sm text-white flex-1 truncate">{p.name}</span>
              <span className="rajdhani font-bold text-xs" style={{ color:RANK_COLORS[i] }}>{p.xp.toLocaleString()}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Vault button */}
      <motion.button
        whileHover={{ scale:1.02 }} whileTap={{ scale:0.97 }}
        onHoverStart={() => setVHover(true)} onHoverEnd={() => setVHover(false)}
        className="w-full py-3 rounded-xl orbitron font-bold text-xs tracking-widest"
        style={{
          flexShrink:0,
          background: vHover ? '#00d4ff' : 'transparent',
          border: '1px solid #00d4ff',
          color: vHover ? '#0a0a0f' : '#00d4ff',
          boxShadow: vHover ? '0 0 18px #00d4ff55' : 'none',
          transition: 'all 0.2s',
        }}
      >
        OPEN CHALLENGE VAULT
      </motion.button>
    </motion.div>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────

export default function GameLobby() {
  return (
    <div style={{ width:'100vw', height:'100vh', background:'#0a0a0f', overflow:'hidden', minWidth:1280, display:'flex', flexDirection:'column' }}>
      <FogLayer />

      {/* grid bg */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage:'linear-gradient(rgba(245,166,35,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(245,166,35,0.025) 1px,transparent 1px)',
        backgroundSize:'80px 80px', zIndex:1,
      }} />

      {/* top bar */}
      <div className="relative flex items-center justify-between z-10"
        style={{ padding:'10px 24px', borderBottom:'1px solid rgba(255,255,255,0.06)', flexShrink:0 }}
      >
        <div className="flex items-center gap-3">
          <span className="orbitron font-black text-base tracking-widest" style={{ color:'#f5a623' }}>◈ DEEBUG</span>
          <span className="rajdhani text-xs font-bold px-2 py-0.5 rounded"
            style={{ background:'#39ff1420', color:'#39ff14', border:'1px solid #39ff1440' }}>ONLINE</span>
        </div>
        <div className="flex items-center gap-6">
          {[{l:'RANK',v:'DIAMOND II'},{l:'KILLS',v:'1,247'},{l:'WIN RATE',v:'32.4%'}].map(s => (
            <div key={s.l} className="text-center">
              <div className="orbitron text-xs font-bold" style={{ color:'#f5a623' }}>{s.v}</div>
              <div className="rajdhani text-xs" style={{ color:'rgba(255,255,255,0.3)', letterSpacing:'0.1em' }}>{s.l}</div>
            </div>
          ))}
          <div className="orbitron text-xs font-bold px-3 py-1 rounded"
            style={{ background:'#f5a62320', color:'#f5a623', border:'1px solid #f5a62340' }}>⚡ 12,450 XP</div>
        </div>
      </div>

      {/* 3 columns */}
      <div className="relative z-10 flex-1 grid" style={{
        gridTemplateColumns:'1fr 2fr 1fr',
        gap:12,
        padding:12,
        minHeight:0,
      }}>
        <FriendsPanel />
        <CenterPanel />
        <RightPanel />
      </div>
    </div>
  );
}
