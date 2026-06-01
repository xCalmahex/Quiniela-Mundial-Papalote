import { useState, useEffect } from "react";

const C = {
  bg:'#06080f', bg2:'#0a0e1a', bg3:'#0f1525', card:'#121929', card2:'#18213a',
  line:'#1c2a45', line2:'#243252',
  blue:'#0033A0', blueV:'#1a5cff',
  lime:'#A8B400', limeV:'#c8da00',
  orange:'#EFA016', orangeV:'#ffb730',
  cyan:'#009FDA', cyanV:'#22c0ff',
  red:'#ff3b5c',
  txt:'#eef2ff', txt2:'#8ca0c8', txt3:'#4a5f88',
};

// Mapeo de id → código ISO para flagcdn.com
const FLAG_CODE = {
  mex:'mx', rsa:'za', kor:'kr', cze:'cz',
  can:'ca', bih:'ba', qat:'qa', sui:'ch',
  bra:'br', mar:'ma', hai:'ht', sco:'gb-sct',
  usa:'us', par:'py', aus:'au', tur:'tr',
  ger:'de', cuw:'cw', civ:'ci', ecu:'ec',
  ned:'nl', jpn:'jp', swe:'se', tun:'tn',
  bel:'be', egy:'eg', iri:'ir', nzl:'nz',
  esp:'es', cpv:'cv', ksa:'sa', uru:'uy',
  fra:'fr', sen:'sn', irq:'iq', nor:'no',
  arg:'ar', alg:'dz', aut:'at', jor:'jo',
  por:'pt', cgo:'cd', uzb:'uz', col:'co',
  eng:'gb-eng', cro:'hr', gha:'gh', pan:'pa',
};

const Flag = ({ id, size = 24 }) => {
  const code = FLAG_CODE[id];
  if (!code) return <span style={{fontSize: size * 0.8 + 'px'}}>🏳️</span>;
  return (
    <img
      src={`https://flagcdn.com/w40/${code}.png`}
      alt={id}
      style={{
        width: size * 1.4 + 'px',
        height: size * 0.93 + 'px',
        objectFit: 'cover',
        borderRadius: '3px',
        flexShrink: 0,
        display: 'block',
      }}
      onError={e => { e.target.style.display = 'none'; }}
    />
  );
};

const AREAS = ['PAPALOTE CHAPULTEPEC','PAPALOTE CUERNAVACA','RECAUDACIÓN DE FONDOS','DIRECCIÓN GENERAL','RECURSOS HUMANOS','VENTAS','ESTRATEGIA Y TECNOLOGÍA','ADMINISTRACIÓN Y FINANZAS','MERCADOTECNIA','EXPERIENCIA'];

const GROUPS = [
  {id:'A',teams:[{id:'mex',n:'México'},{id:'rsa',n:'Sudáfrica'},{id:'kor',n:'Corea del Sur'},{id:'cze',n:'Rep. Checa'}]},
  {id:'B',teams:[{id:'can',n:'Canadá'},{id:'bih',n:'Bosnia y Herz.'},{id:'qat',n:'Catar'},{id:'sui',n:'Suiza'}]},
  {id:'C',teams:[{id:'bra',n:'Brasil'},{id:'mar',n:'Marruecos'},{id:'hai',n:'Haití'},{id:'sco',n:'Escocia'}]},
  {id:'D',teams:[{id:'usa',n:'EE.UU.'},{id:'par',n:'Paraguay'},{id:'aus',n:'Australia'},{id:'tur',n:'Turquía'}]},
  {id:'E',teams:[{id:'ger',n:'Alemania'},{id:'cuw',n:'Curazao'},{id:'civ',n:'C. de Marfil'},{id:'ecu',n:'Ecuador'}]},
  {id:'F',teams:[{id:'ned',n:'Países Bajos'},{id:'jpn',n:'Japón'},{id:'swe',n:'Suecia'},{id:'tun',n:'Túnez'}]},
  {id:'G',teams:[{id:'bel',n:'Bélgica'},{id:'egy',n:'Egipto'},{id:'iri',n:'Irán'},{id:'nzl',n:'Nueva Zelanda'}]},
  {id:'H',teams:[{id:'esp',n:'España'},{id:'cpv',n:'Cabo Verde'},{id:'ksa',n:'Arabia Saudita'},{id:'uru',n:'Uruguay'}]},
  {id:'I',teams:[{id:'fra',n:'Francia'},{id:'sen',n:'Senegal'},{id:'irq',n:'Irak'},{id:'nor',n:'Noruega'}]},
  {id:'J',teams:[{id:'arg',n:'Argentina'},{id:'alg',n:'Argelia'},{id:'aut',n:'Austria'},{id:'jor',n:'Jordania'}]},
  {id:'K',teams:[{id:'por',n:'Portugal'},{id:'cgo',n:'R. del Congo'},{id:'uzb',n:'Uzbekistán'},{id:'col',n:'Colombia'}]},
  {id:'L',teams:[{id:'eng',n:'Inglaterra'},{id:'cro',n:'Croacia'},{id:'gha',n:'Ghana'},{id:'pan',n:'Panamá'}]},
];
const ALL = GROUPS.flatMap(g => g.teams);
const gt = id => ALL.find(t => t.id === id) || {id:'?', n:'Por definir'};
const allSorted = [...ALL].sort((a,b) => a.n.localeCompare(b.n));

const Tag = ({children, color=C.lime}) => (
  <span style={{display:'inline-block',fontSize:'9px',fontWeight:'800',letterSpacing:'0.12em',
    padding:'3px 8px',borderRadius:'4px',background:`${color}22`,
    border:`1px solid ${color}50`,color,textTransform:'uppercase'}}>
    {children}
  </span>
);

const GlowBtn = ({onClick, disabled, children, color=C.orange, full}) => (
  <button onClick={()=>!disabled&&onClick()} style={{
    width:full?'100%':undefined, padding:'14px 28px', border:'none', borderRadius:'10px',
    cursor:disabled?'not-allowed':'pointer',
    background:disabled?C.card2:`linear-gradient(135deg,${color},${color}cc)`,
    color:disabled?C.txt3:'#fff', fontWeight:'800', fontSize:'15px', fontFamily:'inherit',
    boxShadow:disabled?'none':`0 0 24px ${color}55, 0 4px 12px ${color}30`,
    transition:'all .2s', letterSpacing:'0.02em',
  }}>{children}</button>
);

const OutlineBtn = ({onClick, children}) => (
  <button onClick={onClick} style={{
    padding:'13px 20px', borderRadius:'10px', cursor:'pointer',
    border:`1.5px solid ${C.line2}`, background:'transparent',
    color:C.txt2, fontWeight:'600', fontSize:'13px', fontFamily:'inherit',
  }}>{children}</button>
);

// ─── HEADER ───────────────────────────────────────────────────────────────────
function Header({nombre, step}){
  const steps = ['registro','grupos','final','email','exito'];
  const idx = steps.indexOf(step);
  const pct = idx <= 0 ? 0 : Math.round(idx/(steps.length-1)*100);
  return(
    <div style={{background:'rgba(6,8,15,0.97)',backdropFilter:'blur(12px)',borderBottom:`1px solid ${C.line}`,padding:'0 16px',position:'sticky',top:0,zIndex:200}}>
      <div style={{maxWidth:'960px',margin:'0 auto',display:'flex',alignItems:'center',gap:'14px',height:'56px'}}>
        <div style={{display:'flex',alignItems:'center',gap:'8px',flexShrink:0}}>
          <div style={{width:'32px',height:'32px',borderRadius:'8px',background:`linear-gradient(135deg,${C.blue},${C.blueV})`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'16px',boxShadow:`0 0 16px ${C.blueV}60`}}>⚽</div>
          <div style={{lineHeight:1}}>
            <div style={{fontSize:'12px',fontWeight:'800',color:C.txt,letterSpacing:'0.05em'}}>QUINIELA</div>
            <div style={{fontSize:'9px',color:C.txt3,letterSpacing:'0.1em'}}>MUNDIAL 2026</div>
          </div>
        </div>
        {nombre && (
          <div style={{flex:1,maxWidth:'400px',margin:'0 auto'}}>
            <div style={{display:'flex',gap:'4px',marginBottom:'4px'}}>
              {['Grupos','Final','Correo','Listo'].map((l,i)=>{
                const done=steps.indexOf(step)>i+1, active=steps.indexOf(step)===i+1;
                return(
                  <div key={l} style={{flex:1,textAlign:'center'}}>
                    <div style={{height:'3px',borderRadius:'2px',marginBottom:'3px',background:done||active?(done?C.lime:C.orange):C.line,boxShadow:active?`0 0 8px ${C.orange}`:done?`0 0 6px ${C.lime}`:'none',transition:'all .3s'}}/>
                    <div style={{fontSize:'8px',fontWeight:'700',color:done||active?(done?C.lime:C.orange):C.txt3,letterSpacing:'0.06em',textTransform:'uppercase'}}>{l}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
        {nombre && (
          <div style={{flexShrink:0,display:'flex',alignItems:'center',gap:'8px'}}>
            <div style={{width:'30px',height:'30px',borderRadius:'999px',background:`linear-gradient(135deg,${C.blue},${C.cyan})`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'12px',fontWeight:'800',color:'#fff'}}>{nombre[0]}</div>
            <div style={{textAlign:'right'}}>
              <div style={{fontSize:'11px',fontWeight:'700',color:C.txt,maxWidth:'90px',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{nombre.split(' ')[0]}</div>
              <div style={{fontSize:'9px',color:C.lime,fontWeight:'700'}}>{pct}% listo</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── REGISTRO ─────────────────────────────────────────────────────────────────
function Registro({onNext}){
  const [nombre,setNombre]=useState('');
  const [area,setArea]=useState('');
  const [tick,setTick]=useState(0);
  useEffect(()=>{const t=setInterval(()=>setTick(x=>x+1),1400);return()=>clearInterval(t);},[]);
  const icons=['⚽','🏆','🥅','🎯','🌍'];
  const ok=nombre.trim()&&area;
  return(
    <div style={{minHeight:'calc(100vh - 56px)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:'20px 14px',position:'relative',overflow:'hidden'}}>
      <div style={{position:'absolute',inset:0,pointerEvents:'none'}}>
        <div style={{position:'absolute',top:'-20%',left:'-10%',width:'60%',height:'60%',borderRadius:'999px',background:`radial-gradient(circle,${C.blue}18 0%,transparent 70%)`,filter:'blur(50px)'}}/>
        <div style={{position:'absolute',bottom:'-20%',right:'-10%',width:'60%',height:'60%',borderRadius:'999px',background:`radial-gradient(circle,${C.lime}12 0%,transparent 70%)`,filter:'blur(50px)'}}/>
        <div style={{position:'absolute',top:'40%',right:'20%',width:'30%',height:'30%',borderRadius:'999px',background:`radial-gradient(circle,${C.orange}10 0%,transparent 70%)`,filter:'blur(35px)'}}/>
      </div>
      <div style={{position:'relative',width:'100%',maxWidth:'440px'}}>
        <div style={{textAlign:'center',marginBottom:'16px'}}><Tag color={C.orange}>🔴 EN VIVO · JUN 11 – JUL 19, 2026</Tag></div>
        <div style={{textAlign:'center',marginBottom:'24px'}}>
          <div style={{fontSize:'72px',lineHeight:1,marginBottom:'8px',filter:`drop-shadow(0 0 30px ${C.lime}80) drop-shadow(0 0 60px ${C.orange}40)`,transition:'all .4s'}}>{icons[tick%icons.length]}</div>
          <h1 style={{fontSize:'32px',fontWeight:'900',margin:'0 0 6px',lineHeight:1.05,background:`linear-gradient(135deg,#fff 0%,${C.lime} 50%,${C.cyan} 100%)`,WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>
            TU QUINIELA<br/>DEL MUNDIAL
          </h1>
          <p style={{fontSize:'13px',color:C.txt2,margin:'10px 0 0'}}>EE.UU. · México · Canadá · 48 selecciones · 1 campeón</p>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'6px',marginBottom:'20px'}}>
          {[['48','Equipos',C.cyan],['12','Grupos',C.lime],['1','Campeón',C.orange]].map(([n,l,col])=>(
            <div key={l} style={{background:C.card,border:`1px solid ${col}30`,borderRadius:'10px',padding:'12px 8px',textAlign:'center',boxShadow:`inset 0 0 20px ${col}08`}}>
              <div style={{fontSize:'24px',fontWeight:'900',color:col,lineHeight:1,textShadow:`0 0 12px ${col}80`}}>{n}</div>
              <div style={{fontSize:'10px',color:C.txt3,marginTop:'3px',letterSpacing:'0.06em',textTransform:'uppercase'}}>{l}</div>
            </div>
          ))}
        </div>
        <div style={{background:C.card,border:`1px solid ${C.line2}`,borderRadius:'16px',padding:'22px 20px',marginBottom:'12px',boxShadow:`0 0 40px rgba(0,0,0,0.5),inset 0 1px 0 rgba(255,255,255,0.04)`}}>
          <div style={{marginBottom:'14px'}}>
            <label style={{display:'block',fontSize:'10px',fontWeight:'700',letterSpacing:'0.1em',color:C.txt3,textTransform:'uppercase',marginBottom:'7px'}}>Tu nombre</label>
            <input value={nombre} onChange={e=>setNombre(e.target.value)} onKeyDown={e=>e.key==='Enter'&&ok&&onNext({nombre:nombre.trim().toUpperCase(),area})} placeholder="Ej. María García López"
              style={{width:'100%',boxSizing:'border-box',background:C.bg3,border:`1.5px solid ${nombre?C.line2:C.line}`,borderRadius:'10px',padding:'13px 14px',color:C.txt,fontSize:'14px',fontFamily:'inherit',outline:'none'}}/>
          </div>
          <div style={{marginBottom:'20px'}}>
            <label style={{display:'block',fontSize:'10px',fontWeight:'700',letterSpacing:'0.1em',color:C.txt3,textTransform:'uppercase',marginBottom:'7px'}}>Tu área</label>
            <select value={area} onChange={e=>setArea(e.target.value)} style={{width:'100%',boxSizing:'border-box',background:C.bg3,border:`1.5px solid ${area?C.line2:C.line}`,borderRadius:'10px',padding:'13px 14px',color:area?C.txt:C.txt3,fontSize:'14px',fontFamily:'inherit',outline:'none',appearance:'none'}}>
              <option value="">Selecciona tu área...</option>
              {AREAS.map(a=><option key={a} value={a}>{a}</option>)}
            </select>
          </div>
          <GlowBtn onClick={()=>onNext({nombre:nombre.trim().toUpperCase(),area})} disabled={!ok} full>COMENZAR MI QUINIELA →</GlowBtn>
        </div>
        <div style={{display:'flex',gap:'8px',justifyContent:'center'}}>
          <button onClick={()=>onNext({_v:'resultados'})} style={{padding:'8px 16px',borderRadius:'8px',border:`1px solid ${C.line2}`,background:'transparent',color:C.txt2,fontSize:'12px',fontWeight:'600',cursor:'pointer',fontFamily:'inherit'}}>📊 Resultados</button>
          <button onClick={()=>onNext({_v:'admin'})} style={{padding:'8px 16px',borderRadius:'8px',border:`1px solid ${C.line}`,background:'transparent',color:C.txt3,fontSize:'12px',fontWeight:'600',cursor:'pointer',fontFamily:'inherit'}}>🔒 Admin</button>
        </div>
      </div>
    </div>
  );
}

// ─── GRUPOS ───────────────────────────────────────────────────────────────────
function Grupos({onNext,onBack}){
  const [picks,setPicks]=useState({});
  const done=Object.keys(picks).length, total=GROUPS.length;
  return(
    <div style={{padding:'16px 12px',maxWidth:'960px',margin:'0 auto'}}>
      <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',gap:'12px',marginBottom:'14px',flexWrap:'wrap'}}>
        <div>
          <div style={{display:'flex',alignItems:'center',gap:'8px',marginBottom:'4px'}}>
            <Tag color={C.cyan}>Paso 1 de 2</Tag>
            <Tag color={done===total?C.lime:C.txt3}>{done}/{total} grupos</Tag>
          </div>
          <h2 style={{fontSize:'22px',fontWeight:'900',margin:0,color:C.txt}}>¿Quién gana cada grupo?</h2>
        </div>
        <div style={{display:'flex',gap:'3px',flexWrap:'wrap',maxWidth:'200px'}}>
          {GROUPS.map(g=>(
            <div key={g.id} style={{width:'22px',height:'22px',borderRadius:'5px',background:picks[g.id]?`${C.lime}28`:C.card2,border:`1px solid ${picks[g.id]?C.lime+'80':C.line}`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'8px',fontWeight:'800',color:picks[g.id]?C.lime:C.txt3,transition:'all .2s',boxShadow:picks[g.id]?`0 0 6px ${C.lime}50`:'none'}}>{g.id}</div>
          ))}
        </div>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(192px,1fr))',gap:'8px',marginBottom:'16px'}}>
        {GROUPS.map(g=>{
          const w=picks[g.id], wt=w?gt(w):null;
          return(
            <div key={g.id} style={{background:C.card,borderRadius:'12px',overflow:'hidden',border:`1px solid ${w?C.lime+'70':C.line}`,boxShadow:w?`0 0 20px ${C.lime}18,0 4px 16px rgba(0,0,0,0.4)`:`0 2px 8px rgba(0,0,0,0.3)`,transition:'all .25s'}}>
              <div style={{padding:'7px 10px',background:w?`linear-gradient(90deg,${C.lime}22,${C.lime}08)`:`rgba(255,255,255,0.025)`,borderBottom:`1px solid ${w?C.lime+'40':C.line}`,display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                <span style={{fontSize:'10px',fontWeight:'800',letterSpacing:'0.08em',color:w?C.lime:C.txt3}}>GRUPO {g.id}</span>
                {wt && <div style={{display:'flex',alignItems:'center',gap:'5px'}}><Flag id={wt.id} size={14}/><span style={{fontSize:'9px',color:C.lime,fontWeight:'700'}}>✓</span></div>}
              </div>
              <div style={{padding:'5px'}}>
                {g.teams.map(team=>{
                  const sel=w===team.id;
                  return(
                    <div key={team.id} onClick={()=>setPicks(p=>({...p,[g.id]:team.id}))}
                      style={{display:'flex',alignItems:'center',gap:'8px',padding:'8px 9px',borderRadius:'8px',marginBottom:'2px',cursor:'pointer',background:sel?`linear-gradient(90deg,${C.lime}18,${C.lime}06)`:'rgba(255,255,255,0.01)',border:`1px solid ${sel?C.lime+'55':'transparent'}`,opacity:w&&!sel?0.35:1,transition:'all .15s'}}>
                      <Flag id={team.id} size={20}/>
                      <span style={{fontSize:'12px',fontWeight:sel?'700':'400',color:sel?C.txt:C.txt2,flex:1,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{team.n}</span>
                      {sel&&<span style={{color:C.lime,fontSize:'10px',flexShrink:0}}>✓</span>}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{display:'grid',gridTemplateColumns:'auto 1fr',gap:'10px',maxWidth:'600px'}}>
        <OutlineBtn onClick={onBack}>← Atrás</OutlineBtn>
        <GlowBtn onClick={()=>done===total&&onNext(picks)} disabled={done<total} full>
          {done<total?`Selecciona ${total-done} grupo${total-done!==1?'s':''} más`:'Elegir Campeón →'}
        </GlowBtn>
      </div>
    </div>
  );
}

// ─── FINAL ────────────────────────────────────────────────────────────────────
function Final({ganadores,onNext,onBack}){
  const [campeon,setCampeon]=useState('');
  const [sub,setSub]=useState('');
  const cT=campeon?gt(campeon):null;
  const sT=sub?gt(sub):null;
  const ready=campeon&&sub&&campeon!==sub;

  const PickCard=({value,onChange,label,color,glowColor,medal,exclude,big})=>{
    const sel=value?gt(value):null;
    return(
      <div style={{background:C.card,borderRadius:'14px',overflow:'hidden',border:`1.5px solid ${value?color+'80':C.line2}`,boxShadow:value?`0 0 32px ${glowColor},inset 0 1px 0 rgba(255,255,255,0.03)`:'none',transition:'all .35s'}}>
        <div style={{padding:big?'12px 18px 9px':'9px 16px 7px',background:value?`linear-gradient(90deg,${color}18,transparent)`:`rgba(255,255,255,0.02)`,borderBottom:`1px solid ${value?color+'35':C.line}`,display:'flex',alignItems:'center',gap:'10px'}}>
          <span style={{fontSize:big?'22px':'16px',filter:value?`drop-shadow(0 0 10px ${glowColor})`:'none'}}>{medal}</span>
          <div style={{flex:1}}>
            <div style={{fontSize:'9px',fontWeight:'800',letterSpacing:'0.12em',textTransform:'uppercase',color:value?color:C.txt3}}>{label}</div>
            {sel&&<div style={{fontSize:'12px',fontWeight:'700',color:C.txt,marginTop:'1px'}}>{sel.n}</div>}
          </div>
          {value&&<Tag color={color}>{sel.n}</Tag>}
        </div>
        <div style={{padding:big?'16px 18px':'12px 16px'}}>
          {sel?(
            <div style={{display:'flex',alignItems:'center',gap:'14px',background:`${color}10`,borderRadius:'10px',padding:big?'16px 18px':'11px 14px',border:`1px solid ${color}30`}}>
              <Flag id={sel.id} size={big?52:36}/>
              <div style={{flex:1}}>
                <div style={{fontWeight:'900',fontSize:big?'22px':'16px',color:C.txt}}>{sel.n}</div>
                <div style={{fontSize:'11px',color,marginTop:'3px',fontWeight:'600'}}>{label}</div>
              </div>
              <button onClick={()=>onChange('')} style={{width:'32px',height:'32px',borderRadius:'8px',cursor:'pointer',border:`1px solid ${C.line2}`,background:C.card2,color:C.txt3,fontSize:'16px',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>×</button>
            </div>
          ):(
            <select value={value} onChange={e=>onChange(e.target.value)} style={{width:'100%',background:C.bg3,border:`1px solid ${C.line2}`,borderRadius:'10px',padding:big?'14px':'12px',color:value?C.txt:C.txt3,fontSize:big?'15px':'13px',fontFamily:'inherit',outline:'none',appearance:'none',cursor:'pointer',boxSizing:'border-box'}}>
              <option value="">— Selecciona un país —</option>
              {allSorted.filter(t=>t.id!==exclude).map(t=><option key={t.id} value={t.id}>{t.n}</option>)}
            </select>
          )}
        </div>
      </div>
    );
  };

  return(
    <div style={{padding:'16px 12px',maxWidth:'540px',margin:'0 auto'}}>
      <div style={{marginBottom:'18px'}}>
        <div style={{display:'flex',alignItems:'center',gap:'8px',marginBottom:'6px'}}>
          <Tag color={C.orange}>Paso 2 de 2</Tag>
          <Tag color={C.txt3}>19 Jul 2026 · MetLife Stadium</Tag>
        </div>
        <h2 style={{fontSize:'24px',fontWeight:'900',margin:0,color:C.txt,lineHeight:1.1}}>
          ¿Quién levanta<br/>
          <span style={{background:`linear-gradient(90deg,${C.orange},${C.limeV})`,WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>la Copa del Mundo?</span>
        </h2>
      </div>

      {cT&&sT&&(
        <div style={{background:`linear-gradient(135deg,${C.card},${C.bg3})`,borderRadius:'16px',padding:'20px',marginBottom:'16px',border:`1px solid ${C.line2}`,position:'relative',overflow:'hidden'}}>
          <div style={{position:'absolute',inset:0,background:`radial-gradient(ellipse at 25% 50%,${C.orange}10 0%,transparent 60%),radial-gradient(ellipse at 75% 50%,${C.cyan}10 0%,transparent 60%)`,pointerEvents:'none'}}/>
          <div style={{position:'relative',display:'flex',alignItems:'center',justifyContent:'space-around',gap:'12px'}}>
            <div style={{textAlign:'center',flex:1}}>
              <div style={{display:'flex',justifyContent:'center',marginBottom:'8px'}}><Flag id={cT.id} size={52}/></div>
              <div style={{fontSize:'14px',fontWeight:'800',color:C.txt,marginBottom:'4px'}}>{cT.n}</div>
              <Tag color={C.orange}>🏆 Campeón</Tag>
            </div>
            <div style={{fontSize:'16px',fontWeight:'900',color:C.txt3,background:C.bg3,borderRadius:'999px',width:'44px',height:'44px',display:'flex',alignItems:'center',justifyContent:'center',border:`1px solid ${C.line}`,flexShrink:0}}>VS</div>
            <div style={{textAlign:'center',flex:1}}>
              <div style={{display:'flex',justifyContent:'center',marginBottom:'8px'}}><Flag id={sT.id} size={52}/></div>
              <div style={{fontSize:'14px',fontWeight:'800',color:C.txt,marginBottom:'4px'}}>{sT.n}</div>
              <Tag color={C.cyan}>🥈 Subcampeón</Tag>
            </div>
          </div>
        </div>
      )}

      <div style={{marginBottom:'10px'}}>
        <PickCard value={campeon} onChange={v=>{setCampeon(v);if(v===sub)setSub('');}} label="Campeón del Mundo" color={C.orange} glowColor="rgba(239,160,22,0.28)" medal="🏆" exclude={sub} big/>
      </div>
      <div style={{marginBottom:'18px'}}>
        <PickCard value={sub} onChange={v=>{setSub(v);if(v===campeon)setCampeon('');}} label="Subcampeón (finalista)" color={C.cyan} glowColor="rgba(0,159,218,0.22)" medal="🥈" exclude={campeon}/>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'auto 1fr',gap:'10px'}}>
        <OutlineBtn onClick={onBack}>← Grupos</OutlineBtn>
        <GlowBtn onClick={()=>ready&&onNext({campeon,subcampeon:sub})} disabled={!ready} full>GUARDAR MI QUINIELA →</GlowBtn>
      </div>
    </div>
  );
}

// ─── EMAIL ────────────────────────────────────────────────────────────────────
function EmailOpt({registro,ganadores,finalData,onNext}){
  const [wants,setWants]=useState(null);
  const [email,setEmail]=useState('');
  const camp=gt(finalData.campeon), subT=gt(finalData.subcampeon);
  if(wants===false){onNext();return null;}
  return(
    <div style={{padding:'16px 12px',maxWidth:'500px',margin:'0 auto'}}>
      <div style={{position:'relative',overflow:'hidden',background:C.card,borderRadius:'20px',padding:'28px 20px',textAlign:'center',marginBottom:'14px',border:`1.5px solid ${C.orange}50`,boxShadow:`0 0 60px ${C.orange}15,0 8px 32px rgba(0,0,0,0.5)`}}>
        <div style={{position:'absolute',inset:0,background:`radial-gradient(ellipse at 50% 0%,${C.orange}18 0%,transparent 65%)`,pointerEvents:'none'}}/>
        <div style={{position:'relative'}}>
          <div style={{marginBottom:'4px'}}><Tag color={C.orange}>🏆 Tu Campeón</Tag></div>
          <div style={{display:'flex',justifyContent:'center',margin:'14px 0'}}><Flag id={camp.id} size={72}/></div>
          <div style={{fontSize:'26px',fontWeight:'900',color:C.txt,marginBottom:'6px'}}>{camp.n}</div>
          <div style={{fontSize:'13px',color:C.txt2}}>vs. {subT.n} · Subcampeón</div>
        </div>
      </div>

      <div style={{background:C.card,border:`1px solid ${C.line}`,borderRadius:'14px',padding:'14px',marginBottom:'10px'}}>
        <div style={{fontSize:'10px',fontWeight:'800',letterSpacing:'0.1em',color:C.lime,textTransform:'uppercase',marginBottom:'10px'}}>Ganadores por grupo</div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'5px'}}>
          {GROUPS.map(g=>{
            const t=ganadores[g.id]?gt(ganadores[g.id]):null;
            return(<div key={g.id} style={{background:C.bg3,borderRadius:'7px',padding:'7px 8px',border:`1px solid ${C.line}`}}>
              <div style={{fontSize:'9px',fontWeight:'700',letterSpacing:'0.08em',color:C.txt3,marginBottom:'4px'}}>GR.{g.id}</div>
              {t?<div style={{display:'flex',alignItems:'center',gap:'4px'}}><Flag id={t.id} size={14}/><span style={{fontSize:'10px',fontWeight:'600',color:C.txt}}>{t.n}</span></div>:<div style={{fontSize:'11px',color:C.txt3}}>—</div>}
            </div>);
          })}
        </div>
      </div>

      <div style={{background:C.card,border:`1px solid ${C.line}`,borderRadius:'14px',padding:'18px'}}>
        <div style={{fontSize:'16px',fontWeight:'700',color:C.txt,marginBottom:'4px'}}>📧 ¿Copia por correo?</div>
        <div style={{fontSize:'12px',color:C.txt2,marginBottom:'16px'}}>Opcional. Te enviamos el resumen a tu mail.</div>
        {wants===null&&(
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'8px'}}>
            <button onClick={()=>setWants(true)} style={{padding:'12px',borderRadius:'9px',border:`1.5px solid ${C.orange}60`,background:`${C.orange}12`,color:C.orange,fontWeight:'700',fontSize:'13px',cursor:'pointer',fontFamily:'inherit'}}>Sí, quiero copia</button>
            <button onClick={()=>setWants(false)} style={{padding:'12px',borderRadius:'9px',border:`1px solid ${C.line2}`,background:'transparent',color:C.txt2,fontWeight:'600',fontSize:'13px',cursor:'pointer',fontFamily:'inherit'}}>No, gracias</button>
          </div>
        )}
        {wants===true&&(
          <div>
            <input value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="tu@correo.com"
              style={{width:'100%',boxSizing:'border-box',background:C.bg3,border:`1.5px solid ${C.line2}`,borderRadius:'10px',padding:'13px 14px',color:C.txt,fontSize:'14px',fontFamily:'inherit',outline:'none',marginBottom:'10px'}}/>
            <div style={{display:'grid',gridTemplateColumns:'1fr 2fr',gap:'8px'}}>
              <OutlineBtn onClick={()=>setWants(null)}>Cancelar</OutlineBtn>
              <GlowBtn onClick={onNext} disabled={!email.trim()} full>Enviar ✉️</GlowBtn>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── ÉXITO ────────────────────────────────────────────────────────────────────
function Exito({registro,finalData,onRestart}){
  const camp=gt(finalData.campeon);
  const [show,setShow]=useState(false);
  useEffect(()=>{const t=setTimeout(()=>setShow(true),100);return()=>clearTimeout(t);},[]);
  return(
    <div style={{padding:'20px 14px',maxWidth:'480px',margin:'0 auto',textAlign:'center'}}>
      <div style={{position:'relative',overflow:'hidden',background:C.card,borderRadius:'24px',padding:'44px 24px',border:`1.5px solid ${C.lime}50`,boxShadow:`0 0 60px ${C.lime}18,0 8px 40px rgba(0,0,0,0.6)`,marginBottom:'16px',transform:show?'translateY(0)':'translateY(16px)',opacity:show?1:0,transition:'all .5s ease'}}>
        <div style={{position:'absolute',inset:0,background:`radial-gradient(ellipse at 50% 0%,${C.lime}14 0%,transparent 60%)`,pointerEvents:'none'}}/>
        <div style={{position:'relative'}}>
          <div style={{fontSize:'60px',marginBottom:'14px',filter:`drop-shadow(0 0 30px ${C.lime})`}}>🎉</div>
          <div style={{marginBottom:'8px'}}><Tag color={C.lime}>Quiniela Registrada</Tag></div>
          <h2 style={{fontSize:'26px',fontWeight:'900',margin:'10px 0 6px',background:`linear-gradient(135deg,${C.lime},${C.cyan})`,WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>¡Bien jugado,<br/>{registro.nombre.split(' ')[0]}!</h2>
          <p style={{fontSize:'13px',color:C.txt2,margin:'0 0 24px'}}>Tu pronóstico está guardado. Que gane el mejor.</p>
          <div style={{background:`${C.lime}10`,border:`1.5px solid ${C.lime}40`,borderRadius:'14px',padding:'18px 24px',display:'inline-block',boxShadow:`0 0 24px ${C.lime}18`}}>
            <div style={{fontSize:'10px',fontWeight:'700',letterSpacing:'0.12em',color:C.lime,marginBottom:'10px',textTransform:'uppercase'}}>Tu Campeón del Mundo</div>
            <div style={{display:'flex',justifyContent:'center',marginBottom:'8px'}}><Flag id={camp.id} size={56}/></div>
            <div style={{fontSize:'20px',fontWeight:'900',color:C.txt}}>{camp.n} 🏆</div>
          </div>
        </div>
      </div>
      <GlowBtn onClick={onRestart} color={C.blueV} full>Registrar otra quiniela</GlowBtn>
    </div>
  );
}

// ─── RESULTADOS ───────────────────────────────────────────────────────────────
function Resultados({onBack}){
  const demo=[{c:'mex'},{c:'arg'},{c:'bra'},{c:'mex'},{c:'fra'},{c:'mex'},{c:'eng'},{c:'arg'},{c:'bra'},{c:'mex'},{c:'esp'},{c:'arg'}];
  const cv={};demo.forEach(q=>{cv[q.c]=(cv[q.c]||0)+1;});
  const top=Object.entries(cv).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([id,v])=>({team:gt(id),v}));
  const maxV=Math.max(...top.map(x=>x.v),1);
  return(
    <div style={{padding:'16px 12px',maxWidth:'600px',margin:'0 auto'}}>
      <div style={{display:'flex',alignItems:'center',gap:'10px',marginBottom:'18px'}}>
        <OutlineBtn onClick={onBack}>← Volver</OutlineBtn>
        <div>
          <div style={{fontSize:'18px',fontWeight:'800',color:C.txt}}>📊 Resultados</div>
          <div style={{fontSize:'12px',color:C.txt2}}>{demo.length} participantes · datos demo</div>
        </div>
      </div>
      <div style={{background:C.card,border:`1px solid ${C.line}`,borderRadius:'16px',padding:'20px'}}>
        <div style={{fontSize:'10px',fontWeight:'800',letterSpacing:'0.1em',color:C.lime,marginBottom:'18px',textTransform:'uppercase'}}>🏆 Favoritos para campeón</div>
        {top.map(({team,v},i)=>(
          <div key={team.id} style={{marginBottom:'14px'}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'6px'}}>
              <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
                {i===0&&<span style={{fontSize:'12px',fontWeight:'800',color:C.orange}}>👑</span>}
                <Flag id={team.id} size={24}/>
                <span style={{fontSize:'14px',fontWeight:'700',color:C.txt}}>{team.n}</span>
              </div>
              <div style={{display:'flex',alignItems:'center',gap:'8px'}}>
                <span style={{fontSize:'11px',color:C.txt2}}>{v} votos</span>
                <Tag color={i===0?C.orange:C.cyan}>{Math.round(v/demo.length*100)}%</Tag>
              </div>
            </div>
            <div style={{height:'7px',background:C.bg3,borderRadius:'99px',overflow:'hidden'}}>
              <div style={{height:'100%',borderRadius:'99px',width:`${(v/maxV)*100}%`,background:i===0?`linear-gradient(90deg,${C.orange},${C.limeV})`:`linear-gradient(90deg,${C.blue},${C.cyan})`,boxShadow:i===0?`0 0 10px ${C.orange}60`:`0 0 8px ${C.cyan}50`,transition:'width .7s ease'}}/>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── ADMIN ────────────────────────────────────────────────────────────────────
function Admin({onBack}){
  const [pass,setPass]=useState('');
  const [auth,setAuth]=useState(false);
  const [err,setErr]=useState('');
  const rows=[
    {id:1,nombre:'MARÍA GARCÍA LÓPEZ',area:'PAPALOTE CHAPULTEPEC',email:'maria@papalote.org.mx',campeon:'mex',sub:'arg',ts:'2026-06-08T10:23:00Z'},
    {id:2,nombre:'CARLOS RAMÍREZ',area:'RECURSOS HUMANOS',email:null,campeon:'arg',sub:'fra',ts:'2026-06-08T11:05:00Z'},
    {id:3,nombre:'LUISA TORRES',area:'VENTAS',email:'luisa@papalote.org.mx',campeon:'bra',sub:'eng',ts:'2026-06-08T11:42:00Z'},
    {id:4,nombre:'PEDRO HERNÁNDEZ',area:'MERCADOTECNIA',email:null,campeon:'mex',sub:'bra',ts:'2026-06-08T12:10:00Z'},
    {id:5,nombre:'ANA JIMÉNEZ',area:'EXPERIENCIA',email:'ana@papalote.org.mx',campeon:'fra',sub:'esp',ts:'2026-06-08T13:00:00Z'},
  ];
  if(!auth) return(
    <div style={{padding:'16px 12px',maxWidth:'340px',margin:'0 auto'}}>
      <OutlineBtn onClick={onBack}>← Volver</OutlineBtn>
      <div style={{background:C.card,border:`1px solid ${C.line2}`,borderRadius:'16px',padding:'24px 20px',marginTop:'14px'}}>
        <div style={{textAlign:'center',marginBottom:'20px'}}>
          <div style={{fontSize:'40px',marginBottom:'10px',filter:`drop-shadow(0 0 20px ${C.cyan}80)`}}>🔒</div>
          <div style={{fontSize:'17px',fontWeight:'700',color:C.txt}}>Panel Admin</div>
          <div style={{fontSize:'12px',color:C.txt3,marginTop:'3px'}}>Solo uso interno · RRHH Papalote</div>
        </div>
        <input type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="Contraseña"
          onKeyDown={e=>e.key==='Enter'&&(pass==='MundialPapalote26'?setAuth(true):setErr('Contraseña incorrecta'))}
          style={{width:'100%',boxSizing:'border-box',background:C.bg3,border:`1.5px solid ${C.line2}`,borderRadius:'10px',padding:'13px 14px',color:C.txt,fontSize:'14px',fontFamily:'inherit',outline:'none',marginBottom:'10px'}}/>
        {err&&<div style={{color:C.red,fontSize:'12px',marginBottom:'10px'}}>⚠️ {err}</div>}
        <GlowBtn onClick={()=>pass==='MundialPapalote26'?setAuth(true):setErr('Contraseña incorrecta')} color={C.blueV} full>Entrar</GlowBtn>
        <div style={{textAlign:'center',marginTop:'10px',fontSize:'11px',color:C.txt3}}>Demo: MundialPapalote26</div>
      </div>
    </div>
  );
  return(
    <div style={{padding:'16px 12px',maxWidth:'960px',margin:'0 auto'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'16px',flexWrap:'wrap',gap:'8px'}}>
        <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
          <OutlineBtn onClick={onBack}>← Volver</OutlineBtn>
          <Tag color={C.blueV}>{rows.length} registros demo</Tag>
        </div>
      </div>
      <div style={{overflowX:'auto',borderRadius:'12px',border:`1px solid ${C.line}`}}>
        <table style={{width:'100%',borderCollapse:'collapse',background:C.card,fontSize:'12px',minWidth:'580px'}}>
          <thead>
            <tr style={{background:C.bg2}}>
              {['Nombre','Área','Correo','Campeón','Subcampeón','Fecha'].map(h=>(
                <th key={h} style={{padding:'12px',textAlign:'left',color:C.txt3,fontSize:'9px',letterSpacing:'0.1em',fontWeight:'700',textTransform:'uppercase',borderBottom:`1px solid ${C.line}`}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((q,i)=>{
              const c=gt(q.campeon), s=gt(q.sub);
              return(<tr key={q.id} style={{borderBottom:`1px solid ${C.line}`,background:i%2===0?C.card:C.bg3}}>
                <td style={{padding:'11px 12px',fontWeight:'600',color:C.txt}}>{q.nombre}</td>
                <td style={{padding:'11px 12px'}}><Tag color={C.cyan}>{q.area}</Tag></td>
                <td style={{padding:'11px 12px',color:C.txt2}}>{q.email||<span style={{color:C.txt3}}>—</span>}</td>
                <td style={{padding:'11px 12px'}}><div style={{display:'flex',alignItems:'center',gap:'6px'}}><Flag id={c.id} size={18}/><span style={{color:C.txt}}>{c.n}</span></div></td>
                <td style={{padding:'11px 12px'}}><div style={{display:'flex',alignItems:'center',gap:'6px'}}><Flag id={s.id} size={18}/><span style={{color:C.txt2}}>{s.n}</span></div></td>
                <td style={{padding:'11px 12px',color:C.txt3,fontSize:'11px'}}>{new Date(q.ts).toLocaleDateString('es-MX',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})}</td>
              </tr>);
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App(){
  const [step,setStep]=useState('registro');
  const [reg,setReg]=useState(null);
  const [gan,setGan]=useState({});
  const [fin,setFin]=useState(null);
  const restart=()=>{setStep('registro');setReg(null);setGan({});setFin(null);};
  return(
    <div style={{background:C.bg,minHeight:'100vh',fontFamily:"'Segoe UI',system-ui,sans-serif",color:C.txt}}>
      <Header nombre={reg?.nombre} step={step}/>
      {step==='registro'&&<Registro onNext={r=>{if(r._v==='resultados'){setStep('resultados');return;}if(r._v==='admin'){setStep('admin');return;}setReg(r);setStep('grupos');}}/>}
      {step==='grupos'&&<Grupos onNext={g=>{setGan(g);setStep('final');}} onBack={()=>setStep('registro')}/>}
      {step==='final'&&<Final ganadores={gan} onNext={f=>{setFin(f);setStep('email');}} onBack={()=>setStep('grupos')}/>}
      {step==='email'&&<EmailOpt registro={reg} ganadores={gan} finalData={fin} onNext={()=>setStep('exito')}/>}
      {step==='exito'&&<Exito registro={reg} finalData={fin} onRestart={restart}/>}
      {step==='resultados'&&<Resultados onBack={restart}/>}
      {step==='admin'&&<Admin onBack={restart}/>}
    </div>
  );
}
