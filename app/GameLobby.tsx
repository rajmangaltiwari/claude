'use client';
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ── Mock data ──────────────────────────────────────────────────────────────
const FRIENDS = [
  {id:1,initials:'AX',name:'AxelStrike', color:'#e74c3c',status:'IN LOBBY' as const},
  {id:2,initials:'NK',name:'NightKiller',color:'#9b59b6',status:'IN MATCH' as const},
  {id:3,initials:'ZR',name:'ZeroRecoil', color:'#2ecc71',status:'IN LOBBY' as const},
  {id:4,initials:'TX',name:'ToxicByte',  color:'#f39c12',status:'OFFLINE'  as const},
  {id:5,initials:'SH',name:'ShadowHex',  color:'#1abc9c',status:'IN MATCH' as const},
  {id:6,initials:'GR',name:'GhostRig',   color:'#e67e22',status:'OFFLINE'  as const},
];
const PARTY = [
  {id:1,initials:'YO',name:'YOU',        skin:'VIPER',  color:'#f5a623',ready:true, isUser:true },
  {id:2,initials:'ZR',name:'ZeroRecoil', skin:'PHANTOM',color:'#2ecc71',ready:true, isUser:false},
  {id:3,initials:'AX',name:'AxelStrike', skin:'GHOST',  color:'#e74c3c',ready:false,isUser:false},
];
const LEADERBOARD = [
  {rank:1,name:'Ph4ntomX',   xp:48320},
  {rank:2,name:'NightKiller',xp:41750},
  {rank:3,name:'ZeroRecoil', xp:38900},
];
const EMOTES = ['👋','🔥','💀','🎯'];
const STATUS_COLORS:Record<string,string> = {
  'IN LOBBY':'#39ff14','IN MATCH':'#00d4ff','OFFLINE':'#44445a'
};
const RANK_COLORS = ['#f5a623','#aaaaaa','#cd7f32'];
const RANK_LABELS = ['1ST','2ND','3RD'];

// ── Detailed SVG character illustrations ──────────────────────────────────
// Each character is a stylized tactical humanoid, PUBG-inspired.

function CharacterSVG({color,isUser,variant=0}:{color:string;isUser?:boolean;variant?:number}) {
  const c = color;
  const c2 = isUser ? '#ffcc00' : color;
  // Three variants: 0=female-style, 1=male-slim, 2=heavy
  const hairPaths = [
    // variant 0 – long flowing hair
    `M38 14 Q34 8 36 2 Q50-4 64 2 Q66 8 62 14 Q58 6 50 4 Q42 6 38 14Z
     M33 14 Q26 20 28 34 Q32 28 36 22Z
     M67 14 Q74 20 72 34 Q68 28 64 22Z
     M36 20 Q28 36 30 52 Q34 42 38 34Z`,
    // variant 1 – short tactical cut
    `M36 14 Q34 6 50 2 Q66 6 64 14 Q58 8 50 6 Q42 8 36 14Z`,
    // variant 2 – buzz cut with beard
    `M36 14 Q34 6 50 2 Q66 6 64 14 Q60 10 50 8 Q40 10 36 14Z
     M38 38 Q36 42 40 44 Q44 46 50 44 Q56 46 60 44 Q64 42 62 38Z`,
  ];

  return (
    <svg viewBox="0 0 100 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        {/* body gradient */}
        <linearGradient id={`bg${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c} stopOpacity="0.95"/>
          <stop offset="100%" stopColor={c} stopOpacity="0.4"/>
        </linearGradient>
        {/* skin gradient */}
        <radialGradient id={`skin${variant}`} cx="50%" cy="35%" r="55%">
          <stop offset="0%" stopColor="#f5c5a0"/>
          <stop offset="100%" stopColor="#c8845a"/>
        </radialGradient>
        {/* cloth gradient */}
        <linearGradient id={`cloth${variant}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#2a2a3a"/>
          <stop offset="100%" stopColor="#111118"/>
        </linearGradient>
        {/* eye glow */}
        <filter id={`glow${variant}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        {/* drop shadow */}
        <filter id={`shadow${variant}`}>
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor={c} floodOpacity="0.5"/>
        </filter>
        {/* leg gradient */}
        <linearGradient id={`leg${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={c} stopOpacity="0.7"/>
          <stop offset="100%" stopColor={c} stopOpacity="0.3"/>
        </linearGradient>
        <radialGradient id={`ground${variant}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={c} stopOpacity="0.35"/>
          <stop offset="100%" stopColor={c} stopOpacity="0"/>
        </radialGradient>
      </defs>

      {/* Ground glow */}
      <ellipse cx="50" cy="196" rx="34" ry="6" fill={`url(#ground${variant})`}/>
      <ellipse cx="50" cy="196" rx="20" ry="3" fill="rgba(0,0,0,0.5)"/>

      {/* ── BOOTS ── */}
      {variant===2 ? (
        <>
          <rect x="31" y="172" width="18" height="22" rx="5" fill="#1a1a22" stroke={c} strokeWidth="0.6" strokeOpacity="0.5"/>
          <rect x="51" y="172" width="18" height="22" rx="5" fill="#1a1a22" stroke={c} strokeWidth="0.6" strokeOpacity="0.5"/>
          {/* boot laces */}
          <line x1="35" y1="176" x2="45" y2="176" stroke={c} strokeWidth="0.7" strokeOpacity="0.6"/>
          <line x1="35" y1="180" x2="45" y2="180" stroke={c} strokeWidth="0.7" strokeOpacity="0.6"/>
          <line x1="55" y1="176" x2="65" y2="176" stroke={c} strokeWidth="0.7" strokeOpacity="0.6"/>
          <line x1="55" y1="180" x2="65" y2="180" stroke={c} strokeWidth="0.7" strokeOpacity="0.6"/>
        </>
      ) : (
        <>
          <rect x="33" y="174" width="16" height="20" rx="6" fill="#111" stroke={c} strokeWidth="0.5" strokeOpacity="0.6"/>
          <rect x="51" y="174" width="16" height="20" rx="6" fill="#111" stroke={c} strokeWidth="0.5" strokeOpacity="0.6"/>
          {/* boot detail */}
          <rect x="33" y="185" width="16" height="4" rx="2" fill={c} opacity="0.3"/>
          <rect x="51" y="185" width="16" height="4" rx="2" fill={c} opacity="0.3"/>
        </>
      )}

      {/* ── LEGS / PANTS ── */}
      {variant===0 ? (
        // shorts + thigh highs
        <>
          <rect x="34" y="118" width="15" height="22" rx="6" fill={`url(#cloth${variant})`}/>
          <rect x="51" y="118" width="15" height="22" rx="6" fill={`url(#cloth${variant})`}/>
          {/* thigh high stockings */}
          <rect x="33" y="138" width="17" height="36" rx="5" fill="#1c1c28"/>
          <rect x="50" y="138" width="17" height="36" rx="5" fill="#1c1c28"/>
          {/* stocking top band */}
          <rect x="33" y="138" width="17" height="3" rx="1.5" fill={c} opacity="0.6"/>
          <rect x="50" y="138" width="17" height="3" rx="1.5" fill={c} opacity="0.6"/>
          {/* thigh straps */}
          <rect x="33" y="152" width="17" height="2" rx="1" fill={c} opacity="0.4"/>
          <rect x="50" y="152" width="17" height="2" rx="1" fill={c} opacity="0.4"/>
          {/* skirt */}
          <path d="M28 116 Q35 128 50 124 Q65 128 72 116 L68 108 Q60 118 50 116 Q40 118 32 108Z" fill="#1e1e2e" stroke={c} strokeWidth="0.4" strokeOpacity="0.4"/>
        </>
      ) : variant===1 ? (
        // slim cargo pants
        <>
          <rect x="34" y="116" width="15" height="62" rx="6" fill={`url(#leg${variant})`}/>
          <rect x="51" y="116" width="15" height="62" rx="6" fill={`url(#leg${variant})`}/>
          {/* cargo pockets */}
          <rect x="35" y="130" width="10" height="8" rx="2" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.15)" strokeWidth="0.4"/>
          <rect x="55" y="130" width="10" height="8" rx="2" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.15)" strokeWidth="0.4"/>
          {/* knee pad */}
          <ellipse cx="42" cy="148" rx="6" ry="5" fill="#2a2a3a" stroke={c} strokeWidth="0.4" strokeOpacity="0.5"/>
          <ellipse cx="58" cy="148" rx="6" ry="5" fill="#2a2a3a" stroke={c} strokeWidth="0.4" strokeOpacity="0.5"/>
        </>
      ) : (
        // heavy tactical pants
        <>
          <rect x="32" y="116" width="17" height="60" rx="7" fill={`url(#leg${variant})`}/>
          <rect x="51" y="116" width="17" height="60" rx="7" fill={`url(#leg${variant})`}/>
          {/* pockets */}
          <rect x="33" y="128" width="13" height="10" rx="2" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.4"/>
          <rect x="54" y="128" width="13" height="10" rx="2" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.4"/>
          {/* belt */}
          <rect x="32" y="115" width="36" height="4" rx="2" fill="#2a2a3a" stroke={c} strokeWidth="0.4" strokeOpacity="0.5"/>
          <rect x="47" y="115" width="6" height="4" rx="1" fill={c} opacity="0.5"/>
        </>
      )}

      {/* ── TORSO / JACKET ── */}
      {variant===0 ? (
        // crop jacket
        <>
          {/* shirt */}
          <path d="M32 90 Q33 116 50 116 Q67 116 68 90 L65 72 Q60 80 50 78 Q40 80 35 72Z"
            fill="#e8e8f0" stroke="rgba(200,200,220,0.3)" strokeWidth="0.3"/>
          {/* necktie */}
          <path d="M48 72 L50 110 L52 72 Q51 68 50 67 Q49 68 48 72Z" fill={c} opacity="0.8"/>
          {/* jacket lapels */}
          <path d="M35 72 Q38 88 36 108 Q44 96 48 72Z" fill="#22222e" stroke={c} strokeWidth="0.3" strokeOpacity="0.4"/>
          <path d="M65 72 Q62 88 64 108 Q56 96 52 72Z" fill="#22222e" stroke={c} strokeWidth="0.3" strokeOpacity="0.4"/>
          {/* jacket belt */}
          <rect x="35" y="110" width="30" height="4" rx="2" fill="#1a1a24" stroke={c} strokeWidth="0.4" strokeOpacity="0.5"/>
          {/* chain belt */}
          {[0,4,8,12,16,20,24,28].map(x=><circle key={x} cx={36+x} cy={112} r="0.8" fill={c} opacity="0.6"/>)}
        </>
      ) : variant===1 ? (
        // tactical hoodie
        <>
          <path d="M30 92 Q32 118 50 116 Q68 118 70 92 L66 72 Q60 82 50 80 Q40 82 34 72Z"
            fill={`url(#cloth${variant})`} stroke="rgba(255,255,255,0.08)" strokeWidth="0.4"/>
          {/* hoodie pocket */}
          <path d="M38 100 Q50 104 62 100 L62 114 Q50 116 38 114Z" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.3"/>
          {/* chest patches */}
          <rect x="34" y="86" width="10" height="7" rx="1.5" fill={c} opacity="0.2" stroke={c} strokeWidth="0.4" strokeOpacity="0.6"/>
          <rect x="56" y="86" width="10" height="7" rx="1.5" fill={c} opacity="0.15" stroke={c} strokeWidth="0.3" strokeOpacity="0.4"/>
          {/* logo */}
          <text x="36" y="92" fontSize="4" fill={c} opacity="0.8" fontFamily="monospace">SQD</text>
          {/* zipper */}
          <line x1="50" y1="72" x2="50" y2="116" stroke="rgba(255,255,255,0.15)" strokeWidth="0.6" strokeDasharray="2,2"/>
        </>
      ) : (
        // heavy armor vest
        <>
          <path d="M28 92 Q30 118 50 116 Q70 118 72 92 L68 68 Q60 80 50 78 Q40 80 32 68Z"
            fill={`url(#cloth${variant})`} stroke={c} strokeWidth="0.3" strokeOpacity="0.3"/>
          {/* armor plates */}
          <path d="M32 80 Q34 100 44 102 Q44 84 36 76Z" fill={c} opacity="0.18" stroke={c} strokeWidth="0.4" strokeOpacity="0.5"/>
          <path d="M68 80 Q66 100 56 102 Q56 84 64 76Z" fill={c} opacity="0.18" stroke={c} strokeWidth="0.4" strokeOpacity="0.5"/>
          {/* chest plate */}
          <rect x="38" y="84" width="24" height="18" rx="3" fill={c} opacity="0.14" stroke={c} strokeWidth="0.5" strokeOpacity="0.6"/>
          {/* molle rows */}
          {[0,1,2].map(row=>[0,1,2,3].map(col=><rect key={`${row}${col}`} x={40+col*5} y={86+row*5} width="3" height="3" rx="0.5" fill={c} opacity="0.12"/>))}
          {/* straps */}
          <line x1="38" y1="78" x2="38" y2="90" stroke={c} strokeWidth="1.2" strokeOpacity="0.4"/>
          <line x1="62" y1="78" x2="62" y2="90" stroke={c} strokeWidth="1.2" strokeOpacity="0.4"/>
        </>
      )}

      {/* ── ARMS ── */}
      {/* Left arm */}
      <path
        d={variant===2
          ? "M28 72 Q18 80 16 104 Q18 108 22 104 Q24 84 32 78Z"
          : "M30 72 Q20 80 18 100 Q20 104 24 100 Q26 84 34 76Z"}
        fill={variant===0 ? '#e8e8f0' : `url(#cloth${variant})`}
        stroke="rgba(255,255,255,0.06)" strokeWidth="0.4"
      />
      {/* Left glove/hand */}
      <ellipse
        cx={variant===2?21:22} cy={variant===2?106:103}
        rx="4.5" ry="3.5"
        fill={`url(#skin${variant})`} stroke={c} strokeWidth="0.4" strokeOpacity="0.5"
      />

      {/* Right arm (weapon side) */}
      <path
        d={variant===2
          ? "M72 72 Q82 80 84 104 Q82 108 78 104 Q76 84 68 78Z"
          : "M70 72 Q80 80 82 100 Q80 104 76 100 Q74 84 66 76Z"}
        fill={variant===0 ? '#e8e8f0' : `url(#cloth${variant})`}
        stroke="rgba(255,255,255,0.06)" strokeWidth="0.4"
      />
      {/* Weapon */}
      {variant===0 ? (
        // pistol
        <>
          <rect x="78" y="96" width="16" height="6" rx="2" fill="#1a1a1a" stroke={c} strokeWidth="0.4" strokeOpacity="0.7"/>
          <rect x="82" y="92" width="4" height="6" rx="1" fill="#222"/>
          <rect x="84" y="96" width="8" height="1.5" rx="0.5" fill={c} opacity="0.6"/>
        </>
      ) : variant===1 ? (
        // SMG
        <>
          <rect x="74" y="94" width="22" height="5" rx="2" fill="#111" stroke={c} strokeWidth="0.4" strokeOpacity="0.6"/>
          <rect x="78" y="89" width="4" height="6" rx="1" fill="#1a1a1a"/>
          <rect x="84" y="94" width="10" height="1.5" rx="0.5" fill={c} opacity="0.5"/>
          <rect x="74" y="94" width="6" height="1.5" rx="0.5" fill={c} opacity="0.4"/>
        </>
      ) : (
        // assault rifle
        <>
          <rect x="72" y="93" width="26" height="6" rx="2" fill="#0d0d12" stroke={c} strokeWidth="0.5" strokeOpacity="0.7"/>
          <rect x="76" y="88" width="5" height="6" rx="1" fill="#1a1a22"/>
          <rect x="85" y="93" width="12" height="2" rx="1" fill={c} opacity="0.45"/>
          <rect x="72" y="93" width="4" height="2" rx="1" fill={c} opacity="0.35"/>
          <circle cx="98" cy="96" r="1.5" fill={c} opacity="0.7"/>
        </>
      )}
      {/* Right hand */}
      <ellipse cx={variant===2?79:78} cy={variant===2?98:97} rx="4" ry="3"fill={`url(#skin${variant})`} stroke={c} strokeWidth="0.4" strokeOpacity="0.4"/>

      {/* ── SHOULDER PADS ── */}
      <ellipse cx="30" cy="74" rx="9" ry="6" fill={c} opacity="0.25" stroke={c} strokeWidth="0.5" strokeOpacity="0.6"/>
      <ellipse cx="70" cy="74" rx="9" ry="6" fill={c} opacity="0.25" stroke={c} strokeWidth="0.5" strokeOpacity="0.6"/>

      {/* ── NECK ── */}
      <rect x="45" y="56" width="10" height="14" rx="4" fill={`url(#skin${variant})`}/>
      {/* collar */}
      {variant===0 && <>
        <path d="M42 64 Q50 70 58 64" stroke="#e8e8f0" strokeWidth="1.5" fill="none" strokeOpacity="0.6"/>
      </>}

      {/* ── HEAD ── */}
      {/* Head shape */}
      <ellipse cx="50" cy="38" rx="17" ry="20" fill={`url(#skin${variant})`} filter={`url(#shadow${variant})`}/>

      {/* Jaw / chin variation */}
      {variant===2 && <ellipse cx="50" cy="52" rx="13" ry="6" fill={`url(#skin${variant})`}/>}

      {/* ── HAIR ── */}
      <path d={hairPaths[variant]} fill={variant===0?'#1a0a0a':variant===1?'#0d0d0d':'#2a1a0a'}/>
      {variant===0 && (
        // side hair strands
        <>
          <path d="M33 18 Q26 32 28 48 Q32 38 35 28Z" fill="#1a0a0a" opacity="0.9"/>
          <path d="M67 18 Q74 32 72 48 Q68 38 65 28Z" fill="#1a0a0a" opacity="0.9"/>
        </>
      )}

      {/* ── HEADGEAR ── */}
      {variant===0 ? (
        // headphones
        <>
          <path d="M34 30 Q32 20 50 18 Q68 20 66 30" stroke={c} strokeWidth="2.5" fill="none" strokeOpacity="0.8"/>
          <rect x="30" y="28" width="7" height="10" rx="3" fill={c} opacity="0.7"/>
          <rect x="63" y="28" width="7" height="10" rx="3" fill={c} opacity="0.7"/>
        </>
      ) : variant===1 ? (
        // tactical cap
        <>
          <path d="M33 26 Q35 14 50 12 Q65 14 67 26 Q58 22 50 22 Q42 22 33 26Z" fill="#111118"/>
          <rect x="28" y="26" width="44" height="5" rx="2" fill="#1a1a24"/>
          {/* cap brim */}
          <path d="M28 28 Q22 28 20 32 Q28 31 28 28Z" fill="#111"/>
          <rect x="45" y="15" width="10" height="3" rx="1" fill={c} opacity="0.6"/>
        </>
      ) : (
        // helmet
        <>
          <path d="M33 30 Q32 12 50 10 Q68 12 67 30 Q60 20 50 20 Q40 20 33 30Z"
            fill="#1e1e2a" stroke={c} strokeWidth="0.6" strokeOpacity="0.6"/>
          {/* visor */}
          <path d="M35 28 Q36 22 50 20 Q64 22 65 28 L63 32 Q50 26 37 32Z"
            fill="rgba(0,180,255,0.2)" stroke="rgba(0,200,255,0.4)" strokeWidth="0.4"/>
          {/* helmet straps */}
          <line x1="35" y1="34" x2="33" y2="44" stroke={c} strokeWidth="0.7" strokeOpacity="0.5"/>
          <line x1="65" y1="34" x2="67" y2="44" stroke={c} strokeWidth="0.7" strokeOpacity="0.5"/>
        </>
      )}

      {/* ── FACE ── */}
      {/* Eyes */}
      <ellipse cx="43" cy="36" rx="4" ry="3" fill="#0a0a12"/>
      <ellipse cx="57" cy="36" rx="4" ry="3" fill="#0a0a12"/>
      {/* iris */}
      <circle cx="43" cy="36" r="2.2" fill={c} opacity="0.9" filter={`url(#glow${variant})`}/>
      <circle cx="57" cy="36" r="2.2" fill={c} opacity="0.9" filter={`url(#glow${variant})`}/>
      {/* pupil */}
      <circle cx="43" cy="36" r="1" fill="#000"/>
      <circle cx="57" cy="36" r="1" fill="#000"/>
      {/* eye shine */}
      <circle cx="44.2" cy="34.8" r="0.7" fill="white" opacity="0.8"/>
      <circle cx="58.2" cy="34.8" r="0.7" fill="white" opacity="0.8"/>

      {/* Eyebrows */}
      <path d="M39 31.5 Q43 29.5 47 31" stroke={variant===0?'#1a0a0a':'#111'} strokeWidth="1.2" fill="none" strokeLinecap="round"/>
      <path d="M53 31 Q57 29.5 61 31.5" stroke={variant===0?'#1a0a0a':'#111'} strokeWidth="1.2" fill="none" strokeLinecap="round"/>

      {/* Nose */}
      <path d="M49 38 Q47 44 44 46 Q50 48 56 46 Q53 44 51 38Z"
        fill={`url(#skin${variant})`} stroke="rgba(0,0,0,0.2)" strokeWidth="0.4"/>

      {/* Mouth */}
      {variant===2 ? (
        // serious face
        <path d="M44 50 Q50 52 56 50" stroke="rgba(0,0,0,0.35)" strokeWidth="1" fill="none" strokeLinecap="round"/>
      ) : (
        // slight smirk
        <path d="M44 50 Q47 53 50 52 Q53 53 56 50" stroke="rgba(0,0,0,0.3)" strokeWidth="1" fill="none" strokeLinecap="round"/>
      )}

      {/* ── ACCESSORIES ── */}
      {variant===0 && (
        // backpack strap
        <>
          <path d="M32 70 Q30 100 32 114" stroke="#1a1a28" strokeWidth="3" strokeLinecap="round"/>
          <path d="M68 70 Q70 100 68 114" stroke="#1a1a28" strokeWidth="3" strokeLinecap="round"/>
          <rect x="34" y="90" width="4" height="8" rx="1.5" fill={c} opacity="0.5"/>
        </>
      )}
      {variant===1 && (
        // earpiece
        <circle cx="33" cy="36" r="2" fill={c} opacity="0.7">
          <circle cx="33" cy="36" r="1" fill="rgba(0,0,0,0.5)"/>
        </circle>
      )}
      {variant===2 && (
        // chest radio
        <rect x="54" y="86" width="8" height="12" rx="2" fill="#111" stroke={c} strokeWidth="0.5" strokeOpacity="0.7"/>
      )}

      {/* Colored glow under feet */}
      <ellipse cx="50" cy="193" rx="28" ry="4" fill={c} opacity="0.12"/>
    </svg>
  );
}

// ── Fog ─────────────────────────────────────────────────────────────────────
function FogLayer() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" style={{zIndex:0}}>
      <div style={{position:'absolute',top:'10%',width:'60%',height:'140px',background:'radial-gradient(ellipse,rgba(245,166,35,0.05) 0%,transparent 70%)',animation:'drift1 26s linear infinite'}}/>
      <div style={{position:'absolute',top:'55%',width:'75%',height:'110px',background:'radial-gradient(ellipse,rgba(0,212,255,0.04) 0%,transparent 70%)',animation:'drift2 34s linear infinite'}}/>
      <div style={{position:'absolute',top:'75%',width:'50%',height:'170px',background:'radial-gradient(ellipse,rgba(57,255,20,0.03) 0%,transparent 70%)',animation:'drift3 22s linear infinite'}}/>
    </div>
  );
}

// ── Status badge ─────────────────────────────────────────────────────────────
function StatusBadge({status}:{status:string}) {
  const c=STATUS_COLORS[status]??'#555';
  return <span className="rajdhani text-xs font-bold px-2 py-0.5 rounded" style={{background:`${c}22`,color:c,border:`1px solid ${c}44`,letterSpacing:'0.05em'}}>{status}</span>;
}

// ── Mini avatar (friends list) ────────────────────────────────────────────────
function MiniAvatar({initials,color,size=36,online=false}:{initials:string;color:string;size?:number;online?:boolean}) {
  return (
    <div className="relative flex-shrink-0" style={{width:size,height:size}}>
      {online && <div style={{position:'absolute',inset:-2,borderRadius:'50%',boxShadow:`0 0 0 2px ${color}88,0 0 8px ${color}44`}}/>}
      <div className="rounded-full flex items-center justify-center orbitron font-bold text-white" style={{width:size,height:size,background:color,fontSize:size*0.33}}>{initials}</div>
      {online && <span className="pulse-dot absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2" style={{background:'#39ff14',borderColor:'#0a0a0f',display:'block'}}/>}
    </div>
  );
}

// ── Friends panel ─────────────────────────────────────────────────────────────
function FriendsPanel() {
  const [inv,setInv]=useState<Set<number>>(new Set());
  const invite=(id:number)=>{
    setInv(p=>new Set(p).add(id));
    setTimeout(()=>setInv(p=>{const s=new Set(p);s.delete(id);return s;}),2000);
  };
  return (
    <motion.div initial={{x:-80,opacity:0}} animate={{x:0,opacity:1}} transition={{duration:0.55,ease:'easeOut'}}
      className="glass rounded-2xl flex flex-col" style={{height:'100%',overflow:'hidden'}}>
      <div className="flex items-center gap-2 px-4 py-3" style={{borderBottom:'1px solid rgba(255,255,255,0.07)',flexShrink:0}}>
        <span className="pulse-dot w-2.5 h-2.5 rounded-full" style={{background:'#39ff14',display:'inline-block'}}/>
        <h2 className="orbitron text-xs font-bold tracking-widest" style={{color:'#f5a623'}}>SQUAD NETWORK</h2>
      </div>
      <div className="flex flex-col gap-1.5 p-3 overflow-y-auto flex-1">
        {FRIENDS.map((f,i)=>{
          const on=f.status!=='OFFLINE';
          return (
            <motion.div key={f.id} initial={{x:-24,opacity:0}} animate={{x:0,opacity:1}} transition={{delay:0.08+i*0.06}}
              className="glass-strong rounded-xl flex items-center gap-3 px-3 py-2.5" style={{opacity:on?1:0.4}}>
              <MiniAvatar initials={f.initials} color={f.color} size={36} online={on}/>
              <div className="flex-1 min-w-0">
                <div className="rajdhani font-semibold text-sm text-white truncate">{f.name}</div>
                <StatusBadge status={f.status}/>
              </div>
              {on && (
                <motion.button whileTap={{scale:1.3}} onClick={()=>invite(f.id)}
                  className="rajdhani text-xs font-bold px-2 py-1 rounded-lg flex-shrink-0"
                  style={{background:inv.has(f.id)?'#39ff1420':'#f5a62320',color:inv.has(f.id)?'#39ff14':'#f5a623',border:`1px solid ${inv.has(f.id)?'#39ff1450':'#f5a62350'}`}}>
                  {inv.has(f.id)?'✓':'+ INVITE'}
                </motion.button>
              )}
            </motion.div>
          );
        })}
      </div>
      <div className="px-4 py-2 text-center rajdhani text-xs" style={{color:'rgba(255,255,255,0.2)',borderTop:'1px solid rgba(255,255,255,0.06)',flexShrink:0}}>
        {FRIENDS.filter(f=>f.status!=='OFFLINE').length} ONLINE · {FRIENDS.length} TOTAL
      </div>
    </motion.div>
  );
}

// ── Character card (PUBG style) ───────────────────────────────────────────────
function CharacterCard({member,emote,onEmote,variant}:{
  member:typeof PARTY[0]|null;
  emote:string|null;
  onEmote:(e:string)=>void;
  variant:number;
}) {
  if(!member) return (
    <motion.div layout whileHover={{scale:1.03,boxShadow:'0 0 30px #f5a62333'}}
      className="rounded-2xl flex flex-col items-center justify-center gap-3 cursor-pointer"
      style={{width:170,height:320,border:'2px dashed rgba(245,166,35,0.2)',background:'rgba(245,166,35,0.02)',flexShrink:0}}>
      <div style={{fontSize:40,color:'rgba(245,166,35,0.3)'}}>+</div>
      <div className="rajdhani text-xs font-semibold tracking-widest text-center px-4" style={{color:'rgba(245,166,35,0.4)'}}>INVITE PLAYER</div>
    </motion.div>
  );

  const c=member.color;
  return (
    <motion.div layout className="rounded-2xl relative overflow-hidden flex flex-col"
      style={{width:170,height:320,flexShrink:0,border:`1px solid ${c}44`,background:`linear-gradient(170deg,#0d0d18 0%,${c}18 60%,${c}30 100%)`}}>

      {/* top accent */}
      <div style={{position:'absolute',top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,transparent,${c},transparent)`}}/>

      {/* corner decoration */}
      <div style={{position:'absolute',top:8,left:8,width:16,height:16,borderTop:`2px solid ${c}`,borderLeft:`2px solid ${c}`,borderRadius:'3px 0 0 0'}}/>
      <div style={{position:'absolute',top:8,right:8,width:16,height:16,borderTop:`2px solid ${c}`,borderRight:`2px solid ${c}`,borderRadius:'0 3px 0 0'}}/>
      <div style={{position:'absolute',bottom:8,left:8,width:16,height:16,borderBottom:`2px solid ${c}`,borderLeft:`2px solid ${c}`,borderRadius:'0 0 0 3px'}}/>
      <div style={{position:'absolute',bottom:8,right:8,width:16,height:16,borderBottom:`2px solid ${c}`,borderRight:`2px solid ${c}`,borderRadius:'0 0 3px 0'}}/>

      {/* glow ring for user */}
      {member.isUser && (
        <div className="spin-ring" style={{position:'absolute',inset:-1,borderRadius:16,background:`conic-gradient(${c},transparent 40%,${c} 60%,transparent)`,opacity:0.5,zIndex:0}}/>
      )}

      {/* skin label */}
      <div className="orbitron absolute" style={{top:14,left:0,right:0,textAlign:'center',fontSize:7,letterSpacing:'0.18em',color:`${c}cc`,zIndex:2}}>
        {member.skin} SKIN
      </div>

      {/* emote overlay */}
      <AnimatePresence>
        {emote && (
          <motion.div initial={{opacity:0,scale:0.3}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:0.3}}
            style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center',fontSize:56,background:'rgba(0,0,0,0.65)',backdropFilter:'blur(6px)',zIndex:20}}>
            {emote}
          </motion.div>
        )}
      </AnimatePresence>

      {/* character illustration — takes up main area */}
      <div className="hero-breath" style={{position:'absolute',top:18,left:0,right:0,bottom:62,zIndex:1}}>
        <CharacterSVG color={c} isUser={member.isUser} variant={variant}/>
      </div>

      {/* shine sweep */}
      <div style={{position:'absolute',top:0,left:0,bottom:0,width:30,background:'linear-gradient(120deg,transparent,rgba(255,255,255,0.06),transparent)',animation:`cardShine ${6+variant}s ease-in-out infinite`,zIndex:3,pointerEvents:'none'}}/>

      {/* bottom info */}
      <div style={{position:'absolute',bottom:0,left:0,right:0,zIndex:4,background:`linear-gradient(0deg,${c}22 0%,transparent 100%)`,backdropFilter:'blur(4px)',padding:'8px 10px 10px'}}>
        <div className="orbitron font-black" style={{fontSize:11,color:'#fff',letterSpacing:'0.1em',textAlign:'center',textShadow:`0 0 10px ${c}88`}}>{member.name}</div>
        <div style={{display:'flex',justifyContent:'center',marginTop:4}}>
          <div className={`rajdhani text-xs font-bold px-3 py-0.5 rounded-full ${member.ready?'ready-glow':''}`}
            style={member.ready
              ? {background:'#00d4ff18',color:'#00d4ff',border:'1px solid #00d4ff55'}
              : {background:'#ff444418',color:'#ff6666',border:'1px solid #ff444455'}}>
            {member.ready?'● READY':'○ NOT READY'}
          </div>
        </div>
        {member.isUser && (
          <div style={{display:'flex',gap:4,justifyContent:'center',marginTop:6}}>
            {EMOTES.map(e=>(
              <motion.button key={e} whileHover={{scale:1.2}} whileTap={{scale:0.85}} onClick={()=>onEmote(e)}
                style={{width:26,height:26,borderRadius:6,display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,background:'rgba(255,255,255,0.08)',border:'1px solid rgba(255,255,255,0.15)'}}>
                {e}
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ── Center panel ──────────────────────────────────────────────────────────────
function CenterPanel() {
  const [mode,setMode]=useState<'DUO'|'SQUAD'>('SQUAD');
  const [searching,setSearching]=useState(false);
  const [secs,setSecs]=useState(0);
  const [emote,setEmote]=useState<string|null>(null);
  const ivRef=useRef<ReturnType<typeof setInterval>|null>(null);
  const emRef=useRef<ReturnType<typeof setTimeout>|null>(null);

  const startSearch=()=>{setSearching(true);setSecs(0);ivRef.current=setInterval(()=>setSecs(s=>s+1),1000);};
  const cancelSearch=()=>{setSearching(false);setSecs(0);if(ivRef.current)clearInterval(ivRef.current);};
  const triggerEmote=(e:string)=>{setEmote(e);if(emRef.current)clearTimeout(emRef.current);emRef.current=setTimeout(()=>setEmote(null),2500);};
  useEffect(()=>()=>{if(ivRef.current)clearInterval(ivRef.current);if(emRef.current)clearTimeout(emRef.current);},[]);

  const count=mode==='DUO'?2:4;
  const slots:(typeof PARTY[0]|null)[]=Array.from({length:count},(_,i)=>PARTY[i]??null);

  return (
    <motion.div initial={{y:-50,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:0.55,ease:'easeOut',delay:0.12}}
      className="flex flex-col items-center" style={{height:'100%',gap:14,overflow:'hidden'}}>

      {/* Title */}
      <div className="text-center" style={{flexShrink:0,paddingTop:6}}>
        <h1 className="orbitron font-black flicker-text" style={{fontSize:24,color:'#f5a623',textShadow:'0 0 28px #f5a62366,0 0 60px #f5a62322',letterSpacing:'0.1em'}}>DEEBUG MISSION LOBBY</h1>
        <p className="rajdhani text-xs mt-0.5" style={{color:'rgba(255,255,255,0.28)',letterSpacing:'0.25em'}}>BATTLE ROYALE · SEASON 7</p>
      </div>

      {/* Mode toggle */}
      <div className="glass rounded-full p-1 flex gap-1" style={{flexShrink:0}}>
        {(['DUO','SQUAD'] as const).map(m=>(
          <motion.button key={m} onClick={()=>setMode(m)}
            className="relative px-7 py-1.5 rounded-full orbitron text-xs font-bold tracking-widest"
            style={{color:mode===m?'#0a0a0f':'rgba(255,255,255,0.4)'}}>
            {mode===m&&<motion.div layoutId="modeBg" className="absolute inset-0 rounded-full" style={{background:'#f5a623'}} transition={{type:'spring',stiffness:280,damping:28}}/>}
            <span className="relative z-10">{m}</span>
          </motion.button>
        ))}
      </div>

      {/* Character cards */}
      <div style={{display:'flex',alignItems:'flex-end',justifyContent:'center',gap:12,flexShrink:0}}>
        <AnimatePresence mode="popLayout">
          {slots.map((slot,i)=>(
            <motion.div key={`s${i}`} initial={{opacity:0,y:30,scale:0.85}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,scale:0.8}} transition={{delay:i*0.07}} layout>
              <CharacterCard member={slot} emote={slot?.isUser?emote:null} onEmote={triggerEmote} variant={i}/>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Find match */}
      <div style={{width:'100%',maxWidth:380,flexShrink:0}}>
        <AnimatePresence mode="wait">
          {!searching?(
            <motion.button key="find" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}}
              whileHover={{scale:1.03}} whileTap={{scale:0.97}} onClick={startSearch}
              className="w-full py-3.5 rounded-xl orbitron font-black text-sm tracking-widest text-black"
              style={{background:'linear-gradient(135deg,#f5a623,#ffcc00,#f5a623)',boxShadow:'0 0 30px #f5a62355,0 4px 14px rgba(0,0,0,0.6)'}}>
              ▶ FIND MATCH
            </motion.button>
          ):(
            <motion.div key="srch" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} className="flex flex-col gap-2">
              <div className="w-full py-3.5 rounded-xl flex items-center justify-center gap-3 orbitron font-black text-sm tracking-widest"
                style={{background:'rgba(0,212,255,0.08)',border:'1px solid #00d4ff44',color:'#00d4ff',boxShadow:'0 0 20px #00d4ff22'}}>
                <div className="spinner-anim w-5 h-5 rounded-full" style={{border:'2.5px solid rgba(0,212,255,0.2)',borderTopColor:'#00d4ff'}}/>
                SEARCHING... {secs}s
              </div>
              <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.97}} onClick={cancelSearch}
                className="w-full py-2 rounded-xl rajdhani font-bold tracking-widest text-sm"
                style={{background:'rgba(255,50,50,0.08)',border:'1px solid rgba(255,50,50,0.3)',color:'#ff6666'}}>
                CANCEL
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ── Countdown ─────────────────────────────────────────────────────────────────
function Countdown({init}:{init:number}) {
  const [s,setS]=useState(init);
  useEffect(()=>{const id=setInterval(()=>setS(v=>v>0?v-1:0),1000);return()=>clearInterval(id);},[]);
  const m=Math.floor(s/60).toString().padStart(2,'0');
  const sec=(s%60).toString().padStart(2,'0');
  return <span className={`orbitron font-black text-xl ${s<120?'red-flash':''}`} style={s<120?{}:{color:'#f5a623',textShadow:'0 0 10px #f5a62355'}}>{m}:{sec}</span>;
}

// ── Right panel ───────────────────────────────────────────────────────────────
const lbP={hidden:{},visible:{transition:{staggerChildren:0.1}}};
const lbC={hidden:{opacity:0,x:20},visible:{opacity:1,x:0,transition:{duration:0.35}}};

function RightPanel() {
  const [vH,setVH]=useState(false);
  return (
    <motion.div initial={{x:80,opacity:0}} animate={{x:0,opacity:1}} transition={{duration:0.55,ease:'easeOut',delay:0.24}}
      className="flex flex-col" style={{height:'100%',gap:10,overflow:'hidden'}}>
      {/* Active challenge */}
      <div className="glass rounded-2xl p-4" style={{flexShrink:0}}>
        <div className="rajdhani text-xs font-bold tracking-widest mb-2" style={{color:'rgba(255,255,255,0.3)'}}>◆ ACTIVE CHALLENGE</div>
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="orbitron font-bold text-sm leading-tight" style={{color:'#fff'}}>AUTH TOKEN EXPLOIT</div>
          <span className="rajdhani text-xs font-bold px-2 py-0.5 rounded flex-shrink-0" style={{background:'#ff333320',color:'#ff5555',border:'1px solid #ff333345'}}>HARD</span>
        </div>
        <div className="flex items-center justify-between mb-2">
          <span className="rajdhani font-bold text-sm" style={{color:'#39ff14'}}>+450 XP</span>
          <Countdown init={14*60+32}/>
        </div>
        <div className="h-1.5 rounded-full overflow-hidden" style={{background:'rgba(255,255,255,0.07)'}}>
          <div className="h-full rounded-full" style={{width:'62%',background:'linear-gradient(90deg,#f5a623,#ffcc00)'}}/>
        </div>
        <div className="rajdhani text-xs mt-1" style={{color:'rgba(255,255,255,0.25)'}}>62% COMPLETED</div>
      </div>
      {/* Match info */}
      <div className="glass rounded-2xl p-4" style={{flexShrink:0}}>
        <div className="rajdhani text-xs font-bold tracking-widest mb-2" style={{color:'rgba(255,255,255,0.3)'}}>◆ MATCH INFO</div>
        {[{icon:'👥',l:'TEAM SIZE',v:'SQUAD (4)'},{icon:'⚡',l:'MATCH TYPE',v:'LIVE HACKATHON'}].map(r=>(
          <div key={r.l} className="flex items-center justify-between py-1">
            <span className="rajdhani text-xs" style={{color:'rgba(255,255,255,0.4)'}}>{r.icon} {r.l}</span>
            <span className="rajdhani text-xs font-bold" style={{color:'#00d4ff'}}>{r.v}</span>
          </div>
        ))}
      </div>
      {/* Leaderboard */}
      <div className="glass rounded-2xl p-4 flex-1 overflow-hidden flex flex-col">
        <div className="rajdhani text-xs font-bold tracking-widest mb-3" style={{color:'rgba(255,255,255,0.3)',flexShrink:0}}>◆ TOP PLAYERS THIS WEEK</div>
        <motion.div className="flex flex-col gap-2" variants={lbP} initial="hidden" animate="visible">
          {LEADERBOARD.map((p,i)=>(
            <motion.div key={p.rank} variants={lbC} className="glass-strong rounded-xl px-3 py-2 flex items-center gap-2">
              <span className="orbitron font-black text-xs w-7" style={{color:RANK_COLORS[i]}}>{RANK_LABELS[i]}</span>
              <div className="w-7 h-7 rounded-full flex items-center justify-center orbitron text-xs font-bold text-white flex-shrink-0" style={{background:RANK_COLORS[i]+'33',border:`1px solid ${RANK_COLORS[i]}55`}}>{p.name.slice(0,2).toUpperCase()}</div>
              <span className="rajdhani font-semibold text-sm text-white flex-1 truncate">{p.name}</span>
              <span className="rajdhani font-bold text-xs" style={{color:RANK_COLORS[i]}}>{p.xp.toLocaleString()}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
      {/* Vault button */}
      <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.97}}
        onHoverStart={()=>setVH(true)} onHoverEnd={()=>setVH(false)}
        className="w-full py-3 rounded-xl orbitron font-bold text-xs tracking-widest"
        style={{flexShrink:0,background:vH?'#00d4ff':'transparent',border:'1px solid #00d4ff',color:vH?'#0a0a0f':'#00d4ff',boxShadow:vH?'0 0 18px #00d4ff55':'none',transition:'all 0.2s'}}>
        OPEN CHALLENGE VAULT
      </motion.button>
    </motion.div>
  );
}

// ── Root ──────────────────────────────────────────────────────────────────────
export default function GameLobby() {
  return (
    <div style={{width:'100vw',height:'100vh',background:'#0a0a0f',overflow:'hidden',minWidth:1280,display:'flex',flexDirection:'column'}}>
      <FogLayer/>
      <div className="absolute inset-0 pointer-events-none" style={{backgroundImage:'linear-gradient(rgba(245,166,35,0.02) 1px,transparent 1px),linear-gradient(90deg,rgba(245,166,35,0.02) 1px,transparent 1px)',backgroundSize:'80px 80px',zIndex:1}}/>
      {/* Top bar */}
      <div className="relative flex items-center justify-between z-10" style={{padding:'10px 24px',borderBottom:'1px solid rgba(255,255,255,0.06)',flexShrink:0}}>
        <div className="flex items-center gap-3">
          <span className="orbitron font-black text-base tracking-widest" style={{color:'#f5a623'}}>◈ DEEBUG</span>
          <span className="rajdhani text-xs font-bold px-2 py-0.5 rounded" style={{background:'#39ff1420',color:'#39ff14',border:'1px solid #39ff1440'}}>ONLINE</span>
        </div>
        <div className="flex items-center gap-6">
          {[{l:'RANK',v:'DIAMOND II'},{l:'KILLS',v:'1,247'},{l:'WIN RATE',v:'32.4%'}].map(s=>(
            <div key={s.l} className="text-center">
              <div className="orbitron text-xs font-bold" style={{color:'#f5a623'}}>{s.v}</div>
              <div className="rajdhani text-xs" style={{color:'rgba(255,255,255,0.3)',letterSpacing:'0.1em'}}>{s.l}</div>
            </div>
          ))}
          <div className="orbitron text-xs font-bold px-3 py-1 rounded" style={{background:'#f5a62320',color:'#f5a623',border:'1px solid #f5a62340'}}>⚡ 12,450 XP</div>
        </div>
      </div>
      {/* Columns */}
      <div className="relative z-10 flex-1" style={{display:'grid',gridTemplateColumns:'1fr 2fr 1fr',gap:12,padding:12,minHeight:0}}>
        <FriendsPanel/>
        <CenterPanel/>
        <RightPanel/>
      </div>
    </div>
  );
}
