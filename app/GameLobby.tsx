'use client';
import React,{useState,useEffect,useRef}from'react';
import{motion,AnimatePresence}from'framer-motion';

// ── Data ──────────────────────────────────────────────────────────────────────
const PARTY=[
  {id:1,name:'YOU',       skin:'VIPER',   color:'#f5a623',accentBg:'rgba(245,166,35,0.12)',ready:true, isUser:true, variant:0},
  {id:2,name:'ZeroRecoil',skin:'PHANTOM', color:'#2ecc71',accentBg:'rgba(46,204,113,0.12)', ready:true, isUser:false,variant:1},
  {id:3,name:'AxelStrike',skin:'GHOST',   color:'#e74c3c',accentBg:'rgba(231,76,60,0.12)',  ready:false,isUser:false,variant:2},
];
const FRIENDS=[
  {id:1,name:'AxelStrike', color:'#e74c3c',status:'IN LOBBY' as const},
  {id:2,name:'NightKiller',color:'#9b59b6',status:'IN MATCH' as const},
  {id:3,name:'ZeroRecoil', color:'#2ecc71',status:'IN LOBBY' as const},
  {id:4,name:'ToxicByte',  color:'#f39c12',status:'OFFLINE'  as const},
  {id:5,name:'ShadowHex',  color:'#1abc9c',status:'IN MATCH' as const},
  {id:6,name:'GhostRig',   color:'#e67e22',status:'OFFLINE'  as const},
];
const LEADERBOARD=[
  {rank:1,name:'Ph4ntomX',   xp:48320},
  {rank:2,name:'NightKiller',xp:41750},
  {rank:3,name:'ZeroRecoil', xp:38900},
];
const EMOTES=['👋','🔥','💀','🎯'];
const RANK_COLORS=['#f5a623','#bbbbbb','#cd7f32'];
const STATUS_COLORS:Record<string,string>={'IN LOBBY':'#39ff14','IN MATCH':'#00d4ff','OFFLINE':'#44445a'};

// ── Big character SVG ─────────────────────────────────────────────────────────
function BigCharSVG({color,variant=0}:{color:string;variant?:number}){
  const hairFills=['#1a0505','#080808','#1a0d00'];
  const jacketFill=variant===0?'#e8ecf5':variant===1?'#111820':'#1a0808';
  const pantsFill=variant===0?'#1c2240':variant===1?'#0e0e1a':'#1a0000';
  return(
    <svg viewBox="0 0 160 400" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id={`sk${variant}`} cx="50%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#f2c49e"/><stop offset="100%" stopColor="#c07840"/>
        </radialGradient>
        <radialGradient id={`fl${variant}`} cx="50%" cy="100%" r="50%">
          <stop offset="0%" stopColor={color} stopOpacity="0.5"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </radialGradient>
        <linearGradient id={`jk${variant}`} x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor={jacketFill}/><stop offset="100%" stopColor="#08080f"/>
        </linearGradient>
        <linearGradient id={`pt${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pantsFill}/><stop offset="100%" stopColor="#050508"/>
        </linearGradient>
        <linearGradient id={`ac${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.9"/>
          <stop offset="100%" stopColor={color} stopOpacity="0.3"/>
        </linearGradient>
        <filter id={`ew${variant}`}><feGaussianBlur stdDeviation="1.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <filter id={`ds${variant}`}><feDropShadow dx="0" dy="4" stdDeviation="6" floodColor={color} floodOpacity="0.4"/></filter>
      </defs>

      {/* Ground glow */}
      <ellipse cx="80" cy="392" rx="60" ry="10" fill={`url(#fl${variant})`}/>
      <ellipse cx="80" cy="394" rx="38" ry="5" fill="rgba(0,0,0,0.5)"/>

      {/* ── Boots ── */}
      {variant===0?(
        <>
          <rect x="50" y="340" width="28" height="48" rx="10" fill="#0d0d12" stroke={color} strokeWidth="0.8" strokeOpacity="0.5"/>
          <rect x="82" y="340" width="28" height="48" rx="10" fill="#0d0d12" stroke={color} strokeWidth="0.8" strokeOpacity="0.5"/>
          {[0,1,2,3].map(i=><>
            <line key={`bl${i}`} x1="55" y1={348+i*7} x2="74" y2={348+i*7} stroke={color} strokeWidth="0.8" strokeOpacity="0.4"/>
            <line key={`br${i}`} x1="87" y1={348+i*7} x2="106" y2={348+i*7} stroke={color} strokeWidth="0.8" strokeOpacity="0.4"/>
          </>)}
          <rect x="50" y="378" width="28" height="6" rx="3" fill={color} opacity="0.25"/>
          <rect x="82" y="378" width="28" height="6" rx="3" fill={color} opacity="0.25"/>
        </>
      ):variant===1?(
        <>
          <rect x="52" y="344" width="25" height="44" rx="9" fill="#111118" stroke={color} strokeWidth="0.6" strokeOpacity="0.5"/>
          <rect x="83" y="344" width="25" height="44" rx="9" fill="#111118" stroke={color} strokeWidth="0.6" strokeOpacity="0.5"/>
          <rect x="52" y="372" width="25" height="8" rx="4" fill={color} opacity="0.2"/>
          <rect x="83" y="372" width="25" height="8" rx="4" fill={color} opacity="0.2"/>
          {[0,1].map(i=><line key={i} x1="56" y1={350+i*6} x2="74" y2={350+i*6} stroke={color} strokeWidth="0.7" strokeOpacity="0.35"/>)}
          {[0,1].map(i=><line key={i+2} x1="87" y1={350+i*6} x2="105" y2={350+i*6} stroke={color} strokeWidth="0.7" strokeOpacity="0.35"/>)}
        </>
      ):(
        <>
          <rect x="50" y="342" width="29" height="46" rx="8" fill="#0a0a10" stroke={color} strokeWidth="0.8" strokeOpacity="0.6"/>
          <rect x="81" y="342" width="29" height="46" rx="8" fill="#0a0a10" stroke={color} strokeWidth="0.8" strokeOpacity="0.6"/>
          <rect x="50" y="342" width="29" height="5" rx="2" fill={color} opacity="0.3"/>
          <rect x="81" y="342" width="29" height="5" rx="2" fill={color} opacity="0.3"/>
          {[0,1,2].map(i=><>
            <line key={`cl${i}`} x1="55" y1={352+i*6} x2="75" y2={352+i*6} stroke={color} strokeWidth="1" strokeOpacity="0.4"/>
            <line key={`cr${i}`} x1="85" y1={352+i*6} x2="106" y2={352+i*6} stroke={color} strokeWidth="1" strokeOpacity="0.4"/>
          </>)}
        </>
      )}

      {/* ── Legs ── */}
      {variant===0?(
        // thigh highs + skirt
        <>
          <rect x="52" y="242" width="26" height="36" rx="10" fill={`url(#pt${variant})`}/>
          <rect x="82" y="242" width="26" height="36" rx="10" fill={`url(#pt${variant})`}/>
          {/* thigh highs */}
          <rect x="50" y="276" width="30" height="66" rx="10" fill="#1c1c2e"/>
          <rect x="80" y="276" width="30" height="66" rx="10" fill="#1c1c2e"/>
          <rect x="50" y="276" width="30" height="5" rx="2" fill={color} opacity="0.5"/>
          <rect x="80" y="276" width="30" height="5" rx="2" fill={color} opacity="0.5"/>
          {/* straps */}
          <rect x="50" y="305" width="30" height="3" rx="1.5" fill={color} opacity="0.3"/>
          <rect x="80" y="305" width="30" height="3" rx="1.5" fill={color} opacity="0.3"/>
          {/* skirt */}
          <path d="M38 238 Q44 264 80 260 Q116 264 122 238 L118 218 Q100 238 80 234 Q60 238 42 218Z" fill="#1e1e32" stroke={color} strokeWidth="0.5" strokeOpacity="0.4"/>
          {/* plaid pattern */}
          {[0,1,2,3,4,5].map(i=><line key={i} x1={52+i*12} y1="222" x2={46+i*12} y2="258" stroke="rgba(255,255,255,0.06)" strokeWidth="3"/>)}
          {/* chain belt */}
          {[0,1,2,3,4,5,6,7,8,9,10].map(i=><circle key={i} cx={50+i*7} cy={238} r="1.5" fill={color} opacity="0.5"/>)}
        </>
      ):variant===1?(
        // cargo pants
        <>
          <rect x="52" y="238" width="27" height="110" rx="11" fill={`url(#pt${variant})`}/>
          <rect x="81" y="238" width="27" height="110" rx="11" fill={`url(#pt${variant})`}/>
          <rect x="53" y="260" width="18" height="14" rx="3" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" strokeWidth="0.5"/>
          <rect x="89" y="260" width="18" height="14" rx="3" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" strokeWidth="0.5"/>
          <ellipse cx="65" cy="300" rx="9" ry="7" fill="#1e2030" stroke={color} strokeWidth="0.5" strokeOpacity="0.5"/>
          <ellipse cx="95" cy="300" rx="9" ry="7" fill="#1e2030" stroke={color} strokeWidth="0.5" strokeOpacity="0.5"/>
          <rect x="52" y="236" width="56" height="5" rx="2" fill="#1a1a28" stroke={color} strokeWidth="0.4" strokeOpacity="0.5"/>
          <rect x="74" y="236" width="12" height="5" rx="1.5" fill={color} opacity="0.5"/>
        </>
      ):(
        // heavy pants
        <>
          <rect x="50" y="236" width="29" height="110" rx="12" fill={`url(#pt${variant})`}/>
          <rect x="81" y="236" width="29" height="110" rx="12" fill={`url(#pt${variant})`}/>
          {[0,1].map(i=><>
            <rect key={`ppl${i}`} x="52" y={254+i*18} width="20" height="12" rx="2.5" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5"/>
            <rect key={`ppr${i}`} x="88" y={254+i*18} width="20" height="12" rx="2.5" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5"/>
          </>)}
          <rect x="50" y="234" width="60" height="6" rx="3" fill="#1e1e28" stroke={color} strokeWidth="0.5" strokeOpacity="0.5"/>
          <rect x="73" y="234" width="14" height="6" rx="2" fill={color} opacity="0.45"/>
        </>
      )}

      {/* ── Torso ── */}
      {variant===0?(
        <>
          {/* white shirt */}
          <path d="M48 160 Q50 240 80 238 Q110 240 112 160 L108 130 Q98 150 80 146 Q62 150 52 130Z" fill="#f0f2fa"/>
          {/* tie */}
          <path d="M76 130 L80 228 L84 130 Q82 124 80 122 Q78 124 76 130Z" fill={color} opacity="0.85"/>
          <path d="M76 130 L74 138 L80 142 L86 138 L84 130Z" fill={color}/>
          {/* jacket lapels */}
          <path d="M52 130 Q56 170 52 220 Q64 196 78 132Z" fill="#1e1e2e" stroke={color} strokeWidth="0.4" strokeOpacity="0.4"/>
          <path d="M108 130 Q104 170 108 220 Q96 196 82 132Z" fill="#1e1e2e" stroke={color} strokeWidth="0.4" strokeOpacity="0.4"/>
          {/* arm straps */}
          <rect x="46" y="168" width="8" height="18" rx="3" fill={color} opacity="0.4" stroke={color} strokeWidth="0.4"/>
          <rect x="106" y="168" width="8" height="18" rx="3" fill={color} opacity="0.4" stroke={color} strokeWidth="0.4"/>
        </>
      ):variant===1?(
        <>
          {/* tactical hoodie */}
          <path d="M44 162 Q46 240 80 238 Q114 240 116 162 L110 128 Q100 148 80 144 Q60 148 50 128Z" fill={`url(#jk${variant})`} stroke="rgba(255,255,255,0.06)" strokeWidth="0.5"/>
          {/* hood */}
          <path d="M56 128 Q60 140 80 136 Q100 140 104 128 Q100 120 80 118 Q60 120 56 128Z" fill="#0e1018"/>
          {/* chest patches */}
          <rect x="52" y="150" width="18" height="14" rx="2.5" fill={color} opacity="0.15" stroke={color} strokeWidth="0.5" strokeOpacity="0.7"/>
          <text x="54" y="160" fontSize="6" fill={color} opacity="0.9" fontFamily="monospace">SQDN</text>
          {/* pocket */}
          <path d="M58 190 Q80 198 102 190 L102 216 Q80 220 58 216Z" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.4"/>
          {/* zipper */}
          <line x1="80" y1="130" x2="80" y2="238" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" strokeDasharray="3,3"/>
        </>
      ):(
        <>
          {/* armor vest */}
          <path d="M42 162 Q44 240 80 238 Q116 240 118 162 L112 124 Q100 146 80 142 Q60 146 48 124Z" fill={`url(#jk${variant})`} stroke={color} strokeWidth="0.4" strokeOpacity="0.35"/>
          {/* chest armor plate */}
          <rect x="60" y="152" width="40" height="32" rx="5" fill={color} opacity="0.12" stroke={color} strokeWidth="0.6" strokeOpacity="0.6"/>
          {/* molle */}
          {[0,1,2].map(row=>[0,1,2,3,4,5].map(col=><rect key={`m${row}${col}`} x={62+col*6} y={154+row*9} width="4" height="6" rx="1" fill={color} opacity="0.1"/>))}
          {/* shoulder straps */}
          <path d="M48 124 Q44 152 46 166" stroke={color} strokeWidth="3" strokeLinecap="round" strokeOpacity="0.5" fill="none"/>
          <path d="M112 124 Q116 152 114 166" stroke={color} strokeWidth="3" strokeLinecap="round" strokeOpacity="0.5" fill="none"/>
          {/* side pouches */}
          <rect x="44" y="186" width="14" height="22" rx="4" fill="#111" stroke={color} strokeWidth="0.5" strokeOpacity="0.5"/>
          <rect x="102" y="186" width="14" height="22" rx="4" fill="#111" stroke={color} strokeWidth="0.5" strokeOpacity="0.5"/>
        </>
      )}

      {/* ── Arms ── */}
      {/* Left */}
      <path d={variant===2?"M44 132 Q26 152 22 198 Q26 206 32 200 Q36 164 50 148Z":"M46 132 Q28 152 24 194 Q28 202 34 196 Q38 162 52 146Z"}
        fill={variant===0?'#f0f2fa':`url(#jk${variant})`} stroke="rgba(255,255,255,0.05)" strokeWidth="0.5"/>
      <ellipse cx={variant===2?30:31} cy={variant===2?204:199} rx="8" ry="6" fill={`url(#sk${variant})`} stroke={color} strokeWidth="0.5" strokeOpacity="0.4"/>

      {/* Right */}
      <path d={variant===2?"M116 132 Q134 152 138 198 Q134 206 128 200 Q124 164 110 148Z":"M114 132 Q132 152 136 194 Q132 202 126 196 Q122 162 108 146Z"}
        fill={variant===0?'#f0f2fa':`url(#jk${variant})`} stroke="rgba(255,255,255,0.05)" strokeWidth="0.5"/>

      {/* Weapon */}
      {variant===0?(
        <>
          <rect x="128" y="188" width="26" height="10" rx="3" fill="#111" stroke={color} strokeWidth="0.6" strokeOpacity="0.7"/>
          <rect x="133" y="180" width="7" height="10" rx="2" fill="#1a1a22"/>
          <rect x="136" y="188" width="16" height="3" rx="1" fill={color} opacity="0.5"/>
        </>
      ):variant===1?(
        <>
          <rect x="124" y="184" width="34" height="8" rx="3" fill="#0d0d12" stroke={color} strokeWidth="0.5" strokeOpacity="0.6"/>
          <rect x="129" y="177" width="7" height="8" rx="2" fill="#151520"/>
          <rect x="135" y="184" width="18" height="2.5" rx="1" fill={color} opacity="0.45"/>
          <rect x="124" y="184" width="6" height="2.5" rx="1" fill={color} opacity="0.35"/>
        </>
      ):(
        <>
          <rect x="122" y="182" width="40" height="10" rx="3" fill="#080810" stroke={color} strokeWidth="0.7" strokeOpacity="0.7"/>
          <rect x="128" y="174" width="8" height="10" rx="2" fill="#0e0e1a"/>
          <rect x="136" y="182" width="22" height="3" rx="1.5" fill={color} opacity="0.45"/>
          <rect x="122" y="182" width="6" height="3" rx="1.5" fill={color} opacity="0.35"/>
          <circle cx="162" cy="187" r="3" fill={color} opacity="0.8"/>
        </>
      )}
      <ellipse cx={variant===2?130:128} cy={variant===2?196:192} rx="7" ry="5" fill={`url(#sk${variant})`} stroke={color} strokeWidth="0.4" strokeOpacity="0.4"/>

      {/* Shoulder pads */}
      <ellipse cx="46" cy="136" rx="14" ry="10" fill={color} opacity="0.22" stroke={color} strokeWidth="0.7" strokeOpacity="0.6"/>
      <ellipse cx="114" cy="136" rx="14" ry="10" fill={color} opacity="0.22" stroke={color} strokeWidth="0.7" strokeOpacity="0.6"/>

      {/* ── Neck ── */}
      <rect x="72" y="106" width="16" height="22" rx="6" fill={`url(#sk${variant})`}/>
      {variant===0&&<path d="M68 120 Q80 128 92 120" stroke="#f0f2fa" strokeWidth="2" fill="none" strokeOpacity="0.7"/>}

      {/* ── Head ── */}
      <ellipse cx="80" cy="74" rx="28" ry="32" fill={`url(#sk${variant})`} filter={`url(#ds${variant})`}/>
      {variant===2&&<ellipse cx="80" cy="100" rx="22" ry="10" fill={`url(#sk${variant})`}/>}

      {/* ── Hair ── */}
      {variant===0?(
        <>
          <path d="M56 60 Q52 38 56 20 Q80 8 104 20 Q108 38 104 60 Q96 40 80 36 Q64 40 56 60Z" fill={hairFills[0]}/>
          <path d="M52 60 Q38 80 40 108 Q48 88 56 72Z" fill={hairFills[0]} opacity="0.95"/>
          <path d="M108 60 Q122 80 120 108 Q112 88 104 72Z" fill={hairFills[0]} opacity="0.95"/>
          <path d="M54 68 Q40 96 42 124 Q50 104 58 86Z" fill={hairFills[0]} opacity="0.8"/>
          <path d="M106 68 Q120 96 118 124 Q110 104 102 86Z" fill={hairFills[0]} opacity="0.8"/>
        </>
      ):variant===1?(
        <>
          <path d="M55 62 Q53 42 80 34 Q107 42 105 62 Q97 48 80 46 Q63 48 55 62Z" fill={hairFills[1]}/>
          {/* tactical cap */}
          <path d="M54 60 Q56 42 80 38 Q104 42 106 60 Q96 50 80 50 Q64 50 54 60Z" fill="#0e1018"/>
          <rect x="46" y="60" width="68" height="8" rx="3" fill="#161820"/>
          <rect x="36" y="62" width="18" height="4" rx="2" fill="#111"/>
          <rect x="72" y="42" width="16" height="5" rx="2" fill={color} opacity="0.7"/>
        </>
      ):(
        <>
          <path d="M54 62 Q52 44 80 36 Q108 44 106 62 Q98 50 80 48 Q62 50 54 62Z" fill={hairFills[2]}/>
          {/* helmet */}
          <path d="M53 64 Q52 38 80 30 Q108 38 107 64 Q98 50 80 48 Q62 50 53 64Z" fill="#1a1a28" stroke={color} strokeWidth="0.8" strokeOpacity="0.6"/>
          <path d="M55 62 Q56 50 80 46 Q104 50 105 62 L102 68 Q80 56 58 68Z" fill="rgba(0,180,255,0.22)" stroke="rgba(0,200,255,0.5)" strokeWidth="0.5"/>
          <line x1="55" y1="70" x2="52" y2="88" stroke={color} strokeWidth="1" strokeOpacity="0.5"/>
          <line x1="105" y1="70" x2="108" y2="88" stroke={color} strokeWidth="1" strokeOpacity="0.5"/>
        </>
      )}

      {/* ── Headphones (variant 0) ── */}
      {variant===0&&(
        <>
          <path d="M53 68 Q52 50 80 46 Q108 50 107 68" stroke={color} strokeWidth="4" fill="none" strokeOpacity="0.7"/>
          <rect x="48" y="64" width="11" height="18" rx="5" fill={color} opacity="0.65"/>
          <rect x="101" y="64" width="11" height="18" rx="5" fill={color} opacity="0.65"/>
          {/* backpack strap */}
          <path d="M52 132 Q48 190 50 222" stroke="#1a1a2e" strokeWidth="5" strokeLinecap="round" fill="none"/>
          <path d="M108 132 Q112 190 110 222" stroke="#1a1a2e" strokeWidth="5" strokeLinecap="round" fill="none"/>
          <rect x="52" y="175" width="7" height="14" rx="3" fill={color} opacity="0.4"/>
        </>
      )}
      {/* earpiece variant 1 */}
      {variant===1&&<circle cx="52" cy="74" r="4" fill={color} opacity="0.7"/>}

      {/* ── Face ── */}
      <ellipse cx="70" cy="72" rx="7" ry="5" fill="#060608"/>
      <ellipse cx="90" cy="72" rx="7" ry="5" fill="#060608"/>
      {/* iris */}
      <circle cx="70" cy="72" r="4" fill={color} opacity="0.9" filter={`url(#ew${variant})`}/>
      <circle cx="90" cy="72" r="4" fill={color} opacity="0.9" filter={`url(#ew${variant})`}/>
      <circle cx="70" cy="72" r="2" fill="#000"/>
      <circle cx="90" cy="72" r="2" fill="#000"/>
      <circle cx="71.5" cy="70.5" r="1.2" fill="white" opacity="0.9"/>
      <circle cx="91.5" cy="70.5" r="1.2" fill="white" opacity="0.9"/>
      {/* brows */}
      <path d="M62 65 Q70 62 78 65" stroke={hairFills[variant]} strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M82 65 Q90 62 98 65" stroke={hairFills[variant]} strokeWidth="2" fill="none" strokeLinecap="round"/>
      {/* nose */}
      <path d="M78 78 Q74 86 70 90 Q80 93 90 90 Q86 86 82 78Z" fill={`url(#sk${variant})`} stroke="rgba(0,0,0,0.15)" strokeWidth="0.5"/>
      {/* mouth */}
      {variant===2
        ?<path d="M70 96 Q80 99 90 96" stroke="rgba(0,0,0,0.3)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        :<path d="M70 96 Q75 101 80 99 Q85 101 90 96" stroke="rgba(0,0,0,0.3)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>}
    </svg>
  );
}

// ── Small portrait for party bottom bar ──────────────────────────────────────
function PartyPortrait({member,active,onClick}:{
  member:typeof PARTY[0]|null;
  active?:boolean;
  onClick?:()=>void;
}){
  if(!member) return(
    <motion.div whileHover={{scale:1.05}} onClick={onClick}
      className="cursor-pointer flex flex-col items-center justify-center gap-1 rounded-xl"
      style={{width:80,height:96,border:'2px dashed rgba(245,166,35,0.3)',background:'rgba(245,166,35,0.04)',flexShrink:0}}>
      <div style={{fontSize:24,color:'rgba(245,166,35,0.4)'}}>+</div>
      <div className="rajdhani text-xs" style={{color:'rgba(245,166,35,0.4)',letterSpacing:'0.05em'}}>INVITE</div>
    </motion.div>
  );
  const c=member.color;
  return(
    <motion.div whileHover={{scale:1.06,y:-4}} onClick={onClick}
      className="cursor-pointer rounded-xl relative overflow-hidden flex flex-col items-center justify-end"
      style={{width:80,height:96,border:`1.5px solid ${active?c+'aa':c+'44'}`,background:`linear-gradient(170deg,#0e0e18,${c}20)`,flexShrink:0,transition:'border-color 0.2s'}}>
      {/* top accent */}
      <div style={{position:'absolute',top:0,left:0,right:0,height:2,background:active?c:`${c}66`}}/>
      {/* mini char */}
      <div style={{position:'absolute',top:2,left:4,right:4,bottom:22}}>
        <BigCharSVG color={c} variant={member.variant}/>
      </div>
      {/* name plate */}
      <div style={{position:'relative',width:'100%',textAlign:'center',padding:'2px 4px 4px',background:`linear-gradient(0deg,${c}28 0%,transparent 100%)`}}>
        <div className="orbitron" style={{fontSize:7,color:'#fff',letterSpacing:'0.08em',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{member.name}</div>
        <div className={`rajdhani`} style={{fontSize:7,color:member.ready?'#00d4ff':'#ff6666',letterSpacing:'0.05em'}}>
          {member.ready?'● READY':'○ NOT RDY'}
        </div>
      </div>
      {active&&<div style={{position:'absolute',inset:0,border:`1.5px solid ${c}`,borderRadius:11,pointerEvents:'none'}}/> }
    </motion.div>
  );
}

// ── Friends drawer ────────────────────────────────────────────────────────────
function FriendsDrawer({open,onClose}:{open:boolean;onClose:()=>void}){
  const [inv,setInv]=useState<Set<number>>(new Set());
  const invite=(id:number)=>{setInv(p=>new Set(p).add(id));setTimeout(()=>setInv(p=>{const s=new Set(p);s.delete(id);return s;}),2000);};
  return(
    <AnimatePresence>
      {open&&(
        <motion.div initial={{x:-320,opacity:0}} animate={{x:0,opacity:1}} exit={{x:-320,opacity:0}}
          transition={{type:'spring',stiffness:260,damping:30}}
          style={{position:'absolute',left:0,top:0,bottom:0,width:280,zIndex:50,
            background:'rgba(8,8,18,0.96)',backdropFilter:'blur(24px)',
            borderRight:'1px solid rgba(255,255,255,0.08)',display:'flex',flexDirection:'column'}}>
          <div style={{padding:'16px 16px 10px',borderBottom:'1px solid rgba(255,255,255,0.07)',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
            <div style={{display:'flex',alignItems:'center',gap:8}}>
              <span style={{width:8,height:8,borderRadius:'50%',background:'#39ff14',display:'inline-block',boxShadow:'0 0 8px #39ff14'}}/>
              <span className="orbitron" style={{fontSize:11,color:'#f5a623',letterSpacing:'0.18em'}}>SQUAD NETWORK</span>
            </div>
            <button onClick={onClose} style={{color:'rgba(255,255,255,0.4)',fontSize:18,background:'none',border:'none',cursor:'pointer',lineHeight:1}}>×</button>
          </div>
          <div style={{flex:1,overflowY:'auto',padding:'10px 12px',display:'flex',flexDirection:'column',gap:6}}>
            {FRIENDS.map((f,i)=>{
              const on=f.status!=='OFFLINE';
              return(
                <motion.div key={f.id} initial={{x:-20,opacity:0}} animate={{x:0,opacity:1}} transition={{delay:i*0.05}}
                  style={{display:'flex',alignItems:'center',gap:10,padding:'8px 10px',borderRadius:10,
                    background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.07)',opacity:on?1:0.4}}>
                  <div style={{width:34,height:34,borderRadius:'50%',background:f.color,display:'flex',alignItems:'center',justifyContent:'center',
                    fontFamily:"'Orbitron',sans-serif",fontSize:11,fontWeight:700,color:'#fff',flexShrink:0,
                    boxShadow:on?`0 0 0 2px ${f.color}66`:undefined}}>
                    {f.name.slice(0,2).toUpperCase()}
                  </div>
                  <div style={{flex:1,minWidth:0}}>
                    <div className="rajdhani" style={{fontSize:13,fontWeight:600,color:'#fff',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{f.name}</div>
                    <span style={{fontSize:10,fontWeight:700,padding:'1px 6px',borderRadius:4,
                      background:STATUS_COLORS[f.status]+'22',color:STATUS_COLORS[f.status],
                      border:`1px solid ${STATUS_COLORS[f.status]}44`,letterSpacing:'0.04em'}} className="rajdhani">{f.status}</span>
                  </div>
                  {on&&(
                    <motion.button whileTap={{scale:1.3}} onClick={()=>invite(f.id)}
                      style={{fontSize:10,fontWeight:700,padding:'4px 8px',borderRadius:6,cursor:'pointer',flexShrink:0,
                        background:inv.has(f.id)?'#39ff1420':'#f5a62320',
                        color:inv.has(f.id)?'#39ff14':'#f5a623',
                        border:`1px solid ${inv.has(f.id)?'#39ff1450':'#f5a62350'}`}} className="rajdhani">
                      {inv.has(f.id)?'✓':'+ INV'}
                    </motion.button>
                  )}
                </motion.div>
              );
            })}
          </div>
          <div className="rajdhani" style={{textAlign:'center',padding:'10px',fontSize:11,color:'rgba(255,255,255,0.2)',borderTop:'1px solid rgba(255,255,255,0.06)'}}>
            {FRIENDS.filter(f=>f.status!=='OFFLINE').length} ONLINE · {FRIENDS.length} TOTAL
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ── Right info panel ──────────────────────────────────────────────────────────
function RightDrawer({open,onClose}:{open:boolean;onClose:()=>void}){
  const [vH,setVH]=useState(false);
  return(
    <AnimatePresence>
      {open&&(
        <motion.div initial={{x:320,opacity:0}} animate={{x:0,opacity:1}} exit={{x:320,opacity:0}}
          transition={{type:'spring',stiffness:260,damping:30}}
          style={{position:'absolute',right:0,top:0,bottom:0,width:280,zIndex:50,
            background:'rgba(8,8,18,0.96)',backdropFilter:'blur(24px)',
            borderLeft:'1px solid rgba(255,255,255,0.08)',display:'flex',flexDirection:'column',padding:14,gap:10,overflowY:'auto'}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:4}}>
            <span className="orbitron" style={{fontSize:11,color:'#f5a623',letterSpacing:'0.15em'}}>MATCH DETAILS</span>
            <button onClick={onClose} style={{color:'rgba(255,255,255,0.4)',fontSize:18,background:'none',border:'none',cursor:'pointer'}}>×</button>
          </div>
          {/* Leaderboard */}
          <div style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:12,padding:12}}>
            <div className="rajdhani" style={{fontSize:10,fontWeight:700,letterSpacing:'0.12em',color:'rgba(255,255,255,0.3)',marginBottom:10}}>◆ TOP PLAYERS</div>
            {LEADERBOARD.map((p,i)=>(
              <motion.div key={p.rank} initial={{x:20,opacity:0}} animate={{x:0,opacity:1}} transition={{delay:i*0.1}}
                style={{display:'flex',alignItems:'center',gap:8,marginBottom:8}}>
                <span className="orbitron" style={{fontSize:10,fontWeight:900,width:28,color:RANK_COLORS[i]}}>{['1ST','2ND','3RD'][i]}</span>
                <div style={{width:26,height:26,borderRadius:'50%',background:RANK_COLORS[i]+'33',border:`1px solid ${RANK_COLORS[i]}55`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:9,fontWeight:700,color:'#fff',flexShrink:0,fontFamily:"'Orbitron',sans-serif"}}>
                  {p.name.slice(0,2).toUpperCase()}
                </div>
                <span className="rajdhani" style={{flex:1,fontSize:13,fontWeight:600,color:'#fff'}}>{p.name}</span>
                <span className="rajdhani" style={{fontSize:11,fontWeight:700,color:RANK_COLORS[i]}}>{p.xp.toLocaleString()}</span>
              </motion.div>
            ))}
          </div>
          {/* Challenge vault */}
          <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.97}}
            onHoverStart={()=>setVH(true)} onHoverEnd={()=>setVH(false)}
            style={{width:'100%',padding:'10px',borderRadius:10,cursor:'pointer',
              background:vH?'#00d4ff':'transparent',border:'1px solid #00d4ff',
              color:vH?'#0a0a0f':'#00d4ff',boxShadow:vH?'0 0 18px #00d4ff55':'none',
              transition:'all 0.2s',letterSpacing:'0.1em',fontSize:10,fontWeight:700}} className="orbitron">
            OPEN CHALLENGE VAULT
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ── Countdown ─────────────────────────────────────────────────────────────────
function Countdown({init}:{init:number}){
  const [s,setS]=useState(init);
  useEffect(()=>{const id=setInterval(()=>setS(v=>v>0?v-1:0),1000);return()=>clearInterval(id);},[]);
  const m=Math.floor(s/60).toString().padStart(2,'0'),sec=(s%60).toString().padStart(2,'0');
  return <span className={`orbitron ${s<120?'red-flash':''}`} style={s<120?{fontWeight:900,fontSize:20}:{fontWeight:900,fontSize:20,color:'#f5a623',textShadow:'0 0 12px #f5a62355'}}>{m}:{sec}</span>;
}

// ── Main Lobby ────────────────────────────────────────────────────────────────
export default function GameLobby(){
  const [mode,setMode]=useState<'DUO'|'SQUAD'>('SQUAD');
  const [activeIdx,setActiveIdx]=useState(0);
  const [searching,setSearching]=useState(false);
  const [secs,setSecs]=useState(0);
  const [emote,setEmote]=useState<string|null>(null);
  const [friendsOpen,setFriendsOpen]=useState(false);
  const [rightOpen,setRightOpen]=useState(false);
  const ivRef=useRef<ReturnType<typeof setInterval>|null>(null);
  const emRef=useRef<ReturnType<typeof setTimeout>|null>(null);

  const startSearch=()=>{setSearching(true);setSecs(0);ivRef.current=setInterval(()=>setSecs(s=>s+1),1000);};
  const cancelSearch=()=>{setSearching(false);setSecs(0);if(ivRef.current)clearInterval(ivRef.current);};
  const triggerEmote=(e:string)=>{setEmote(e);if(emRef.current)clearTimeout(emRef.current);emRef.current=setTimeout(()=>setEmote(null),2500);};
  useEffect(()=>()=>{if(ivRef.current)clearInterval(ivRef.current);if(emRef.current)clearTimeout(emRef.current);},[]);

  const count=mode==='DUO'?2:4;
  const slots:(typeof PARTY[0]|null)[]=Array.from({length:count},(_,i)=>PARTY[i]??null);
  const hero=PARTY[activeIdx]??PARTY[0];

  return(
    <div style={{width:'100vw',height:'100vh',background:'#08080f',overflow:'hidden',position:'relative',minWidth:1280}}>

      {/* ── Atmospheric background ── */}
      <div style={{position:'absolute',inset:0,zIndex:0}}>
        {/* Base radial environment light */}
        <div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse 80% 70% at 60% 55%, rgba(20,16,8,0.9) 0%, #08080f 75%)'}}/>        
        {/* Floor */}
        <div style={{position:'absolute',bottom:0,left:0,right:0,height:'38%',background:'linear-gradient(0deg,rgba(6,6,12,0.95) 0%,transparent 100%)'}}/>      
        <div style={{position:'absolute',bottom:'34%',left:'15%',right:'15%',height:2,background:`linear-gradient(90deg,transparent,${hero.color}33,rgba(255,255,255,0.06),${hero.color}33,transparent)`}}/>
        {/* Character spotlight */}
        <div style={{position:'absolute',bottom:0,left:'30%',right:'30%',height:'70%',background:`radial-gradient(ellipse 60% 100% at 50% 100%,${hero.color}18 0%,transparent 70%)`,transition:'background 0.6s'}}/>      
        {/* Fog layers */}
        <div style={{position:'absolute',top:'10%',left:'-10%',width:'80%',height:'200px',borderRadius:'50%',background:`radial-gradient(ellipse,${hero.color}08 0%,transparent 70%)`,animation:'fog1 18s ease-in-out infinite'}}/>
        <div style={{position:'absolute',top:'45%',right:'-5%',width:'60%',height:'150px',borderRadius:'50%',background:'radial-gradient(ellipse,rgba(0,212,255,0.05) 0%,transparent 70%)',animation:'fog2 24s ease-in-out infinite'}}/>
        <div style={{position:'absolute',top:'60%',left:'5%',width:'50%',height:'180px',borderRadius:'50%',background:'radial-gradient(ellipse,rgba(57,255,20,0.03) 0%,transparent 70%)',animation:'fog3 20s ease-in-out infinite'}}/>
        {/* Grid lines */}
        <div style={{position:'absolute',inset:0,backgroundImage:'linear-gradient(rgba(245,166,35,0.018) 1px,transparent 1px),linear-gradient(90deg,rgba(245,166,35,0.018) 1px,transparent 1px)',backgroundSize:'90px 90px'}}/>
        {/* Scanlines */}
        <div style={{position:'absolute',inset:0,background:'repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,0,0,0.025) 3px,rgba(0,0,0,0.025) 4px)',pointerEvents:'none'}}/>
        {/* Vignette */}
        <div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse 110% 100% at 50% 50%,transparent 50%,rgba(0,0,0,0.7) 100%)'}}/>
      </div>

      {/* ── TOP NAVIGATION ── */}
      <div style={{position:'absolute',top:0,left:0,right:0,zIndex:20,display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 24px',height:52,borderBottom:'1px solid rgba(255,255,255,0.06)',background:'rgba(8,8,15,0.7)',backdropFilter:'blur(20px)'}}>
        {/* Left */}
        <div style={{display:'flex',alignItems:'center',gap:16}}>
          <span className="orbitron" style={{fontSize:18,fontWeight:900,color:'#f5a623',letterSpacing:'0.1em',textShadow:'0 0 16px #f5a62366'}}>◈ DEEBUG</span>
          <span className="rajdhani" style={{fontSize:10,fontWeight:700,padding:'2px 8px',borderRadius:4,background:'#39ff1420',color:'#39ff14',border:'1px solid #39ff1440',letterSpacing:'0.08em'}}>ONLINE</span>
          {/* Nav tabs */}
          {['LOBBY','SQUAD','CHALLENGES','STORE'].map(t=>(
            <button key={t} className="orbitron" style={{fontSize:9,fontWeight:700,letterSpacing:'0.14em',padding:'4px 12px',borderRadius:6,background:t==='LOBBY'?'rgba(245,166,35,0.12)':'transparent',color:t==='LOBBY'?'#f5a623':'rgba(255,255,255,0.35)',border:t==='LOBBY'?'1px solid rgba(245,166,35,0.3)':'1px solid transparent',cursor:'pointer'}}>{t}</button>
          ))}
        </div>
        {/* Right stats */}
        <div style={{display:'flex',alignItems:'center',gap:20}}>
          {[{l:'RANK',v:'DIAMOND II'},{l:'KILLS',v:'1,247'},{l:'WIN RATE',v:'32.4%'}].map(s=>(
            <div key={s.l} style={{textAlign:'center'}}>
              <div className="orbitron" style={{fontSize:11,fontWeight:700,color:'#f5a623'}}>{s.v}</div>
              <div className="rajdhani" style={{fontSize:9,color:'rgba(255,255,255,0.3)',letterSpacing:'0.1em'}}>{s.l}</div>
            </div>
          ))}
          <div className="orbitron" style={{fontSize:10,fontWeight:700,padding:'4px 12px',borderRadius:6,background:'rgba(245,166,35,0.1)',color:'#f5a623',border:'1px solid rgba(245,166,35,0.3)'}}>⚡ 12,450 XP</div>
        </div>
      </div>

      {/* ── LEFT FLOATING UI ── */}
      <div style={{position:'absolute',left:24,top:68,zIndex:10,display:'flex',flexDirection:'column',gap:12}}>
        {/* Character name plate */}
        <motion.div key={hero.id} initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{duration:0.4}}
          style={{padding:'14px 18px',background:'rgba(8,8,18,0.75)',backdropFilter:'blur(16px)',borderRadius:14,border:`1px solid ${hero.color}44`,borderLeft:`3px solid ${hero.color}`,minWidth:180}}>
          <div className="rajdhani" style={{fontSize:10,color:hero.color,letterSpacing:'0.2em',fontWeight:700,marginBottom:2}}>Lv.8 · {hero.skin} SKIN</div>
          <div className="orbitron" style={{fontSize:22,fontWeight:900,color:'#fff',letterSpacing:'0.06em',textShadow:`0 0 20px ${hero.color}66`}}>{hero.name}</div>
          <div className="rajdhani" style={{fontSize:11,color:'rgba(255,255,255,0.3)',marginTop:2,letterSpacing:'0.1em'}}>SEASON 7 · BATTLE ROYALE</div>
        </motion.div>

        {/* Emotes */}
        <AnimatePresence>
          {PARTY[activeIdx]?.isUser&&(
            <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:10}}
              style={{display:'flex',gap:6}}>
              {EMOTES.map(e=>(
                <motion.button key={e} whileHover={{scale:1.2,y:-3}} whileTap={{scale:0.85}} onClick={()=>triggerEmote(e)}
                  style={{width:36,height:36,borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',fontSize:16,cursor:'pointer',background:'rgba(255,255,255,0.07)',border:'1px solid rgba(255,255,255,0.14)',backdropFilter:'blur(8px)'}}>
                  {e}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Friends button */}
        <motion.button whileHover={{scale:1.04}} whileTap={{scale:0.96}} onClick={()=>setFriendsOpen(o=>!o)}
          style={{display:'flex',alignItems:'center',gap:8,padding:'8px 14px',borderRadius:10,cursor:'pointer',border:'1px solid rgba(57,255,20,0.3)',background:'rgba(57,255,20,0.06)',backdropFilter:'blur(8px)'}}>
          <span style={{width:8,height:8,borderRadius:'50%',background:'#39ff14',boxShadow:'0 0 8px #39ff14',flexShrink:0,display:'inline-block'}}/>
          <span className="orbitron" style={{fontSize:9,fontWeight:700,color:'#39ff14',letterSpacing:'0.12em'}}>SQUAD NETWORK</span>
          <span className="rajdhani" style={{fontSize:10,color:'rgba(57,255,20,0.6)',marginLeft:'auto'}}>{friendsOpen?'▲':'▼'}</span>
        </motion.button>
      </div>

      {/* ── RIGHT FLOATING UI ── */}
      <div style={{position:'absolute',right:24,top:68,zIndex:10,display:'flex',flexDirection:'column',gap:12,alignItems:'flex-end'}}>
        {/* Active challenge */}
        <div style={{padding:'12px 16px',background:'rgba(8,8,18,0.75)',backdropFilter:'blur(16px)',borderRadius:14,border:'1px solid rgba(255,255,255,0.08)',borderRight:'3px solid #f5a623',width:220}}>
          <div className="rajdhani" style={{fontSize:9,fontWeight:700,letterSpacing:'0.15em',color:'rgba(255,255,255,0.3)',marginBottom:6}}>◆ ACTIVE CHALLENGE</div>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:6,gap:8}}>
            <div className="orbitron" style={{fontSize:11,fontWeight:700,color:'#fff',lineHeight:1.3}}>AUTH TOKEN EXPLOIT</div>
            <span className="rajdhani" style={{fontSize:9,fontWeight:700,padding:'2px 6px',borderRadius:4,background:'#ff333320',color:'#ff5555',border:'1px solid #ff333345',flexShrink:0}}>HARD</span>
          </div>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
            <span className="rajdhani" style={{fontSize:12,fontWeight:700,color:'#39ff14'}}>+450 XP</span>
            <Countdown init={14*60+32}/>
          </div>
          <div style={{height:4,borderRadius:2,background:'rgba(255,255,255,0.07)',overflow:'hidden'}}>
            <div style={{width:'62%',height:'100%',borderRadius:2,background:'linear-gradient(90deg,#f5a623,#ffcc00)'}}/>
          </div>
          <div className="rajdhani" style={{fontSize:9,color:'rgba(255,255,255,0.25)',marginTop:4}}>62% COMPLETED</div>
        </div>
        {/* Match info */}
        <div style={{padding:'10px 16px',background:'rgba(8,8,18,0.75)',backdropFilter:'blur(16px)',borderRadius:14,border:'1px solid rgba(255,255,255,0.08)',width:220}}>
          <div className="rajdhani" style={{fontSize:9,fontWeight:700,letterSpacing:'0.15em',color:'rgba(255,255,255,0.3)',marginBottom:8}}>◆ MATCH INFO</div>
          {[{icon:'👥',l:'TEAM SIZE',v:`${mode} (${count})`},{icon:'⚡',l:'MATCH TYPE',v:'LIVE HACKATHON'}].map(r=>(
            <div key={r.l} style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:4}}>
              <span className="rajdhani" style={{fontSize:11,color:'rgba(255,255,255,0.4)'}}>{r.icon} {r.l}</span>
              <span className="rajdhani" style={{fontSize:11,fontWeight:700,color:'#00d4ff'}}>{r.v}</span>
            </div>
          ))}
        </div>
        {/* Details button */}
        <motion.button whileHover={{scale:1.04}} whileTap={{scale:0.96}} onClick={()=>setRightOpen(o=>!o)}
          style={{padding:'7px 14px',borderRadius:10,cursor:'pointer',border:'1px solid rgba(0,212,255,0.3)',background:'rgba(0,212,255,0.06)',backdropFilter:'blur(8px)'}}>
          <span className="orbitron" style={{fontSize:9,fontWeight:700,color:'#00d4ff',letterSpacing:'0.12em'}}>LEADERBOARD {rightOpen?'▲':'▼'}</span>
        </motion.button>
      </div>

      {/* ── MAIN CHARACTER (hero) ── */}
      <div style={{position:'absolute',left:'50%',top:52,bottom:130,transform:'translateX(-50%)',width:340,zIndex:5,display:'flex',alignItems:'flex-end',justifyContent:'center'}}>
        {/* Character glow on floor */}
        <div style={{position:'absolute',bottom:0,left:'10%',right:'10%',height:60,background:`radial-gradient(ellipse,${hero.color}30 0%,transparent 70%)`,borderRadius:'50%',filter:'blur(12px)'}}/>
        {/* Emote overlay */}
        <AnimatePresence>
          {emote&&(
            <motion.div initial={{opacity:0,scale:0.3}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:0.3}}
              style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center',fontSize:80,zIndex:20,background:'rgba(0,0,0,0.5)',backdropFilter:'blur(8px)',borderRadius:20}}>
              {emote}
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence mode="wait">
          <motion.div key={hero.id} initial={{opacity:0,y:30,scale:0.94}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-20,scale:0.96}}
            transition={{duration:0.5,ease:[0.22,1,0.36,1]}}
            className="breath" style={{width:'100%',height:'100%'}}>
            <BigCharSVG color={hero.color} variant={hero.variant}/>
          </motion.div>
        </AnimatePresence>
        {/* Activated label */}
        <div style={{position:'absolute',bottom:8,left:'50%',transform:'translateX(-50%)',padding:'4px 20px',background:'rgba(8,8,18,0.85)',backdropFilter:'blur(10px)',borderRadius:20,border:`1px solid ${hero.color}66`}}>
          <span className="orbitron" style={{fontSize:8,fontWeight:700,letterSpacing:'0.25em',color:hero.color}}>◆ ACTIVATED</span>
        </div>
      </div>

      {/* ── BOTTOM BAR ── */}
      <div style={{position:'absolute',bottom:0,left:0,right:0,zIndex:15,height:130,background:'linear-gradient(0deg,rgba(5,5,12,0.97) 0%,rgba(5,5,12,0.8) 70%,transparent 100%)',backdropFilter:'blur(4px)',display:'flex',alignItems:'center',justifyContent:'center',gap:0,padding:'0 100px'}}>
        {/* Mode toggle */}
        <div style={{position:'absolute',left:100,bottom:82,display:'flex',gap:4,background:'rgba(255,255,255,0.05)',borderRadius:20,padding:3,border:'1px solid rgba(255,255,255,0.08)'}}>
          {(['DUO','SQUAD'] as const).map(m=>(
            <motion.button key={m} onClick={()=>setMode(m)}
              style={{position:'relative',padding:'5px 20px',borderRadius:16,cursor:'pointer',border:'none',fontFamily:"'Orbitron',sans-serif",fontSize:9,fontWeight:700,letterSpacing:'0.15em',color:mode===m?'#0a0a0f':'rgba(255,255,255,0.4)',background:'transparent'}}>
              {mode===m&&<motion.div layoutId="mBg" style={{position:'absolute',inset:0,borderRadius:16,background:'#f5a623'}} transition={{type:'spring',stiffness:300,damping:30}}/>}
              <span style={{position:'relative',zIndex:1}}>{m}</span>
            </motion.button>
          ))}
        </div>

        {/* Party portraits */}
        <div style={{display:'flex',alignItems:'flex-end',gap:10,marginRight:32}}>
          {slots.map((slot,i)=>(
            <motion.div key={i} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:i*0.07}} layout>
              <PartyPortrait member={slot} active={slot?PARTY.indexOf(slot)===activeIdx:false} onClick={()=>{if(slot)setActiveIdx(PARTY.indexOf(slot));}} />
            </motion.div>
          ))}
        </div>

        {/* Find Match */}
        <div style={{display:'flex',flexDirection:'column',gap:6,alignItems:'center'}}>
          <AnimatePresence mode="wait">
            {!searching?(
              <motion.button key="fm" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}}
                whileHover={{scale:1.04}} whileTap={{scale:0.96}} onClick={startSearch}
                style={{padding:'14px 56px',borderRadius:14,cursor:'pointer',fontFamily:"'Orbitron',sans-serif",fontSize:13,fontWeight:900,letterSpacing:'0.15em',color:'#08080f',border:'none',background:'linear-gradient(135deg,#f5a623,#ffdd00,#f5a623)',boxShadow:'0 0 40px #f5a62366,0 6px 20px rgba(0,0,0,0.6)'}}>
                ▶ FIND MATCH
              </motion.button>
            ):(
              <motion.div key="srch" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} style={{display:'flex',flexDirection:'column',gap:6,alignItems:'center'}}>
                <div style={{padding:'12px 40px',borderRadius:14,display:'flex',alignItems:'center',gap:10,fontFamily:"'Orbitron',sans-serif",fontSize:12,fontWeight:900,letterSpacing:'0.12em',color:'#00d4ff',background:'rgba(0,212,255,0.08)',border:'1px solid #00d4ff44',boxShadow:'0 0 24px #00d4ff22'}}>
                  <div className="spinner" style={{width:18,height:18,borderRadius:'50%',border:'2.5px solid rgba(0,212,255,0.2)',borderTopColor:'#00d4ff'}}/>
                  SEARCHING... {secs}s
                </div>
                <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.97}} onClick={cancelSearch}
                  style={{padding:'6px 24px',borderRadius:10,cursor:'pointer',fontFamily:"'Rajdhani',sans-serif",fontSize:11,fontWeight:700,letterSpacing:'0.1em',color:'#ff6666',background:'rgba(255,50,50,0.08)',border:'1px solid rgba(255,50,50,0.3)'}}>
                  CANCEL
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ── Drawers ── */}
      <FriendsDrawer open={friendsOpen} onClose={()=>setFriendsOpen(false)}/>
      <RightDrawer open={rightOpen} onClose={()=>setRightOpen(false)}/>
    </div>
  );
}
