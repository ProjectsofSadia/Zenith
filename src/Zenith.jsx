import React, { useState, useMemo, useEffect } from "react";
import {
  LayoutGrid, Brain, Target, Search, FileText, Map, Cpu,
  Bell, Plus, Check, ChevronRight, TrendingUp, DollarSign,
  Terminal, PenTool, Loader, MapPin, Bookmark, Plug, Zap,
  Settings, Trash2, HelpCircle, Lock, ArrowUpRight, Circle, Briefcase
} from "lucide-react";

const LOGO = "data:image/png;base64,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";

/* ============================================================
   ZENITH — Career OS
   Editorial / monochrome executive theme.
   All scores are computed transparently from the user's profile.
   ============================================================ */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');

:root{
  --bg:#FCFCFB; --panel:#FFFFFF; --sidebar:#F6F5F1;
  --blue:#2D5BE3; --bluedim:#EAF0FE;
  --ink:#0B0B0A; --ink2:#2A2A28; --muted:#6B6B66; --faint:#A0A09B;
  --line:#E8E8E3; --line2:#D6D6D0; --hover:#F1F1EC;
  --serif:'Newsreader',Georgia,serif;
  --sans:'Inter',sans-serif;
  --mono:'JetBrains Mono',monospace;
}
*{box-sizing:border-box}
.zx{ all:initial; font-family:var(--sans); color:var(--ink); display:block;
  background:var(--bg); min-height:100vh; line-height:1.5; -webkit-font-smoothing:antialiased }
.zx *{font-family:inherit}
.zx button{cursor:pointer;border:none;background:none;color:inherit;font-family:var(--sans)}
.zx input,.zx textarea{font-family:var(--sans);color:var(--ink)}
.zx::selection,.zx *::selection{background:#111;color:#fff}

.app{display:flex; min-height:100vh}

/* ---- sidebar ---- */
.side{width:264px; flex:0 0 264px; background:var(--sidebar); border-right:1px solid var(--line);
  position:sticky; top:0; height:100vh; display:flex; flex-direction:column; padding:24px 16px}
.brandname{font-family:var(--serif); font-size:23px; font-weight:600; padding:2px 10px 0}
.brandsub{font-family:var(--mono); font-size:9px; letter-spacing:.26em; color:var(--faint); padding:6px 10px 24px; text-transform:uppercase}
.nav{display:flex; flex-direction:column; gap:2px}
.navitem{display:flex; align-items:center; gap:13px; padding:11px 12px; border-radius:8px; color:var(--muted);
  font-size:14px; font-weight:500; text-align:left; width:100%; transition:.14s}
.navitem:hover{background:rgba(0,0,0,.04); color:var(--ink)}
.navitem.on{background:#E9E9E4; color:var(--ink); font-weight:600}
.navfoot{margin-top:auto; display:flex; flex-direction:column}
.pro{background:var(--ink); color:#fff; border-radius:9px; padding:13px; font-weight:600; font-size:14px; text-align:center; margin-bottom:12px}
.pro:hover{background:#000}
.footlink{display:flex; align-items:center; gap:11px; padding:9px 12px; color:var(--muted); font-size:13.5px; width:100%; text-align:left; border-radius:7px}
.footlink:hover{color:var(--ink); background:rgba(0,0,0,.03)}

/* ---- content ---- */
.content{flex:1; min-width:0; display:flex; flex-direction:column}
.topbar{display:flex; align-items:center; gap:18px; padding:14px 32px; border-bottom:1px solid var(--line);
  background:var(--bg); position:sticky; top:0; z-index:5}
.search{display:flex; align-items:center; gap:10px; background:var(--panel); border:1px solid var(--line); border-radius:9px;
  padding:9px 13px; width:290px; color:var(--faint)}
.search input{border:none; outline:none; background:none; font-size:13px; width:100%; font-family:var(--mono); color:var(--ink)}
.search input::placeholder{color:var(--faint)}
.tabs{display:flex; gap:24px; margin-left:6px}
.tab{font-size:14px; color:var(--muted); padding:18px 0; font-weight:500; border-bottom:2px solid transparent; margin-bottom:-15px}
.tab.on{color:var(--ink); border-color:var(--ink)}
.tbacts{margin-left:auto; display:flex; align-items:center; gap:16px}
.createbtn{background:var(--ink); color:#fff; font-weight:600; font-size:13.5px; padding:10px 18px; border-radius:8px}
.createbtn:hover{background:#000}
.iconbtn{color:var(--muted)} .iconbtn:hover{color:var(--ink)}
.avatar{width:34px; height:34px; border-radius:50%; background:linear-gradient(135deg,#cfcfca,#9a9a94); border:1px solid var(--line2)}

.main{padding:28px 32px 72px; max-width:1340px; animation:fade .4s ease both}
@keyframes fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}

/* ---- type / primitives ---- */
.mlabel{font-family:var(--mono); font-size:10.5px; letter-spacing:.17em; text-transform:uppercase; color:var(--faint); font-weight:500}
.sh{font-family:var(--serif); font-weight:600; letter-spacing:-.01em; color:var(--ink)}
.pagehead{font-family:var(--serif); font-size:34px; font-weight:600; letter-spacing:-.015em; margin:0 0 4px}
.sub{color:var(--muted); font-size:14.5px; margin:0 0 26px; max-width:640px}
.card{background:var(--panel); border:1px solid var(--line); border-radius:13px; padding:24px}

.badge{font-family:var(--mono); font-size:11px; border:1px solid var(--line2); border-radius:6px; padding:4px 9px; color:var(--ink); white-space:nowrap}
.badge.solid{background:var(--ink); color:#fff; border-color:var(--ink)}
.btn{background:var(--ink); color:#fff; font-weight:600; font-size:13.5px; padding:11px 18px; border-radius:8px; display:inline-flex; align-items:center; gap:8px}
.btn:hover{background:#000}
.btn:disabled{opacity:.5; cursor:default}
.btn.ghost{background:none; color:var(--ink); border:1px solid var(--line2)}
.btn.ghost:hover{background:var(--hover)}

.check{width:22px;height:22px;border:1.5px solid var(--line2);border-radius:5px;flex:0 0 22px;display:flex;align-items:center;justify-content:center;transition:.15s;background:var(--panel)}
.check.on{background:var(--ink);border-color:var(--ink)}

.range{-webkit-appearance:none;appearance:none;height:4px;border-radius:99px;flex:1;background:var(--line);outline:none}
.range::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;border-radius:50%;background:var(--ink);cursor:pointer}
.range::-moz-range-thumb{width:16px;height:16px;border:none;border-radius:50%;background:var(--ink);cursor:pointer}

.field{background:var(--panel);border:1px solid var(--line2);border-radius:9px;padding:12px 14px;font-size:14px;width:100%;outline:none;resize:vertical}
.field:focus{border-color:var(--ink)}

.pbar{height:8px;background:var(--line);border-radius:99px;overflow:hidden}
.pbar>span{display:block;height:100%;background:var(--ink);border-radius:99px;transition:width .7s ease}

.iconbox{width:46px;height:46px;border-radius:9px;background:#F0F0EB;display:flex;align-items:center;justify-content:center;color:var(--ink);flex:0 0 46px}
.statbox{border:1px solid var(--line);border-radius:12px;padding:18px 20px;background:var(--panel)}

.chip{display:inline-flex;align-items:center;gap:6px;font-family:var(--mono);font-size:11px;padding:5px 10px;border-radius:6px;margin:6px 6px 0 0;border:1px solid var(--line2)}
.chip.have{background:#F1F1EC;border-color:transparent}
.chip.gap{border-style:dashed;color:var(--muted)}

.divline{height:1px;background:var(--line);margin:0}
.spin{animation:rot 1s linear infinite}
@keyframes rot{to{transform:rotate(360deg)}}
.bars{display:flex;align-items:flex-end;gap:14px;height:120px}
.barcol{flex:1;border-radius:5px 5px 0 0;background:#E9E9E4}
.barcol.dark{background:var(--ink)}
`;

/* ---------- engine: roles ---------- */
const TARGET = 70;
const ROLES = [
  { id:"pa", name:"Product Analyst", salary:"$85k–120k", comp:"High", yoy:"+18%", icon:"target",
    desc:"Pairs product sense with experimentation and SQL to drive roadmap decisions.",
    req:{ "SQL":2,"Python":2,"Data Visualization":2,"Product Sense":3,"Communication":2,"A/B Testing":2 } },
  { id:"da", name:"Data Analyst", salary:"$72k–95k", comp:"Moderate", yoy:"+9%", icon:"trend",
    desc:"Turns raw data into decisions through SQL, dashboards, and clear storytelling.",
    req:{ "SQL":3,"Excel":2,"Data Visualization":3,"Statistics":2,"Communication":2 } },
  { id:"bi", name:"BI Developer", salary:"$80k–115k", comp:"Moderate", yoy:"+11%", icon:"grid",
    desc:"Builds the reporting backbone with Power BI, modeling, and data pipelines.",
    req:{ "Power BI":3,"SQL":3,"Data Visualization":2,"Stakeholder Mgmt":1 } },
  { id:"ai", name:"AI Solutions Analyst", salary:"$95k–135k", comp:"Rising", yoy:"+27%", icon:"terminal",
    desc:"Bridges product and ML — prompt design, prototyping, and deployment.",
    req:{ "Prompt Engineering":3,"Python":2,"Product Sense":2,"Communication":2,"Cloud (AWS)":1 } },
  { id:"pm", name:"Product Manager", salary:"$110k–160k", comp:"Very High", yoy:"+14%", icon:"pen",
    desc:"Owns the why and the what — strategy, stakeholders, and outcomes.",
    req:{ "Product Sense":3,"Communication":3,"Stakeholder Mgmt":3,"Project Management":2,"Data Visualization":1 } },
  { id:"ml", name:"ML Engineer", salary:"$130k–185k", comp:"Very High", yoy:"+22%", icon:"cpu",
    desc:"Ships models to production with Python, ML fundamentals, and cloud.",
    req:{ "Python":3,"Machine Learning":3,"Statistics":2,"Cloud (AWS)":2,"SQL":1 } },
];
const roleIcon = (id,size=22)=>({
  target:<Target size={size}/>, trend:<TrendingUp size={size}/>, grid:<LayoutGrid size={size}/>,
  terminal:<Terminal size={size}/>, pen:<PenTool size={size}/>, cpu:<Cpu size={size}/>
}[id]||<Target size={size}/>);

const SEED_SKILLS = [
  ["SQL",80],["Python",70],["Data Visualization",60],["Statistics",45],["Communication",75],
  ["Product Sense",55],["Excel",65],["A/B Testing",30],["Machine Learning",20],["Power BI",25],
  ["Stakeholder Mgmt",50],["Cloud (AWS)",15],["Prompt Engineering",60],["Project Management",40],
];

function scoreRole(role, skillMap){
  let earned=0,total=0; const have=[],gap=[];
  for(const [sk,w] of Object.entries(role.req)){
    total+=w; const lvl=skillMap[sk]??0; earned+=w*Math.min(lvl/TARGET,1);
    if(lvl>=TARGET) have.push({sk,lvl}); else gap.push({sk,lvl,w});
  }
  gap.sort((a,b)=> b.w*(TARGET-b.lvl)-a.w*(TARGET-a.lvl));
  return { pct:Math.round((earned/total)*100), have, gap };
}

const PROVIDERS = [
  { id:"claude", name:"Claude (Anthropic)", note:"runs natively inside Zenith", native:true },
  { id:"gpt", name:"GPT-4o (OpenAI)", note:"backend · needs API key" },
  { id:"gemini", name:"Gemini (Google)", note:"backend · needs API key" },
  { id:"deepseek", name:"DeepSeek", note:"backend · needs API key" },
  { id:"llama", name:"Llama 3 (local/OSS)", note:"self-hosted endpoint" },
];
const TASKS = [["rank","Rank & explain job matches"],["resume","Rewrite resume bullets"],["research","Company / market research"],["interview","Mock interview prep"]];

/* =================== persistence (localStorage) =================== */
const STORE_KEY = "zenith_state_v1";
function loadStore(){ try{ const r = localStorage.getItem(STORE_KEY); return r ? JSON.parse(r) : {}; }catch(e){ return {}; } }
function saveStore(data){ try{ localStorage.setItem(STORE_KEY, JSON.stringify(data)); }catch(e){} }
const SAVED = loadStore();

/* =================== APP =================== */
export default function Zenith(){
  const [view,setView]=useState("today");
  const [skills,setSkills]=useState(()=>SAVED.skills||SEED_SKILLS.map(([name,level])=>({name,level})));
  const [target,setTarget]=useState(SAVED.target||"pa");
  const [done,setDone]=useState(SAVED.done||{});
  const [atsScore,setAtsScore]=useState(null);
  const [connected,setConnected]=useState(["claude"]);
  const [routing,setRouting]=useState({rank:"claude",resume:"claude",research:"claude",interview:"claude"});
  const [applications,setApplications]=useState(SAVED.applications||{});

  useEffect(()=>{ saveStore({skills,target,done,applications}); },[skills,target,done,applications]);

  const skillMap=useMemo(()=>Object.fromEntries(skills.map(s=>[s.name,s.level])),[skills]);
  const ranked=useMemo(()=>ROLES.map(r=>({...r,...scoreRole(r,skillMap)})).sort((a,b)=>b.pct-a.pct),[skillMap]);
  const targetRole=ROLES.find(r=>r.id===target);
  const targetScored=scoreRole(targetRole,skillMap);

  const roadmap=useMemo(()=>{
    const steps=targetScored.gap.map(g=>({id:"sk-"+g.sk,t:`Reach working proficiency in ${g.sk}`,meta:`currently ${g.lvl}% · target ${TARGET}%`,w:g.w}));
    steps.push(
      {id:"port",t:"Ship one portfolio project using your strongest skills",meta:"evidence beats claims",w:2},
      {id:"resume",t:`Tailor resume to "${targetRole.name}" keywords`,meta:"run the ATS check",w:2},
      {id:"apply",t:"Apply to 10 well-matched roles",meta:"quality over volume",w:1},
    );
    return steps;
  },[targetScored,targetRole]);
  const doneCount=roadmap.filter(s=>done[s.id]).length;
  const roadmapPct=Math.round((doneCount/roadmap.length)*100);

  const nav=[["today","Dashboard",LayoutGrid],["memory","Memory",Brain],["match","Career Match",Target],
    ["jobs","Job Match",Search],["apps","Applications",Briefcase],["ats","ATS Checker",FileText],["roadmap","Roadmap",Map],["models","AI Harness",Cpu]];
  const titles={today:["Overview","Analytics","Reports"]};

  return (
    <div className="zx">
      <style>{CSS}</style>
      <div className="app">
        <aside className="side">
          <img src={LOGO} alt="Zenith" style={{height:30,marginLeft:8,marginTop:2}}/>
          <div className="brandsub">Career Intelligence</div>
          <nav className="nav">
            {nav.map(([id,lbl,Icon])=>(
              <button key={id} className={"navitem"+(view===id?" on":"")} onClick={()=>setView(id)}>
                <Icon size={18} strokeWidth={view===id?2.2:1.8}/>{lbl}
              </button>
            ))}
          </nav>
          <div className="navfoot">
            <button className="pro">Upgrade to Pro</button>
            <button className="footlink"><HelpCircle size={16}/>Help</button>
            <button className="footlink"><Lock size={16}/>Privacy</button>
          </div>
        </aside>

        <div className="content">
          <header className="topbar">
            <div className="search"><Search size={15}/><input placeholder="Command + K to search..." /></div>
            <div className="tabs">
              <button className="tab on">Overview</button>
              <button className="tab">Analytics</button>
              <button className="tab">Reports</button>
            </div>
            <div className="tbacts">
              <button className="createbtn">Create New</button>
              <button className="iconbtn"><Bell size={19}/></button>
              <div className="avatar"/>
            </div>
          </header>

          <main className="main" key={view}>
            {view==="today"   && <Today {...{ranked,targetRole,targetScored,roadmap,done,setDone,roadmapPct,doneCount,skills,atsScore,setView}}/>}
            {view==="memory"  && <Memory {...{skills,setSkills}}/>}
            {view==="match"   && <Match {...{ranked,target,setTarget}}/>}
            {view==="jobs"    && <Jobs {...{skillMap,applications,setApplications}}/>}
            {view==="apps"    && <Applications {...{applications,setApplications}}/>}
            {view==="ats"     && <Ats {...{targetRole,atsScore,setAtsScore}}/>}
            {view==="roadmap" && <Roadmap {...{targetRole,target,setTarget,roadmap,done,setDone,roadmapPct,doneCount,targetScored}}/>}
            {view==="models"  && <Models {...{connected,setConnected,routing,setRouting}}/>}
          </main>
        </div>
      </div>
    </div>
  );
}

/* =================== TODAY / DASHBOARD =================== */
function Today({ranked,targetRole,targetScored,roadmap,done,setDone,roadmapPct,doneCount,skills,atsScore,setView}){
  const score=targetScored.pct;
  const verdict=score>=80?"Optimized for Growth":score>=60?"On a Strong Track":"Building Momentum";
  const avg=Math.round(skills.reduce((a,s)=>a+s.level,0)/skills.length);
  const conf=(avg/10).toFixed(1);
  const high="$"+(targetRole.salary.split("–")[1]||"—");
  const tasks=roadmap.filter(s=>true).slice(0,3);
  const bars=[36,52,44,63,80,94];
  const timeline=[
    ["Profile synced","14 skills tracked · matches recomputed",true],
    ["Top match updated",ranked[0].name+" at "+ranked[0].pct+"%",false],
    ["Roadmap generated",roadmap.length+" steps toward "+targetRole.name,false],
  ];

  return (
    <>
      {/* row 1 */}
      <div style={{display:"grid",gridTemplateColumns:"1.7fr 1fr",gap:18,marginBottom:18}}>
        <div className="card">
          <div className="mlabel">Overall Career Health</div>
          <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginTop:12}}>
            <div className="sh" style={{fontSize:30}}>{verdict}</div>
            <div style={{fontFamily:"var(--sans)",fontWeight:700,fontSize:46,lineHeight:1}}>{score}<span style={{color:"var(--faint)",fontSize:24,fontWeight:600}}>/100</span></div>
          </div>
          <div className="bars" style={{marginTop:26}}>
            {bars.map((h,i)=><div key={i} className={"barcol"+(i>=4?" dark":"")} style={{height:h+"%"}}/>)}
          </div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          <div className="statbox">
            <div className="mlabel">Ready</div>
            <div style={{fontWeight:700,fontSize:26,marginTop:8}}>{score}%</div>
            <div style={{height:3,background:"var(--ink)",width:"60%",marginTop:12,borderRadius:2}}/>
          </div>
          <div className="statbox">
            <div className="mlabel">Demand</div>
            <div className="sh" style={{fontSize:24,marginTop:8}}>{ranked[0].comp}</div>
            <div className="sub" style={{margin:0,fontSize:12.5,marginTop:8}}>Top match: {ranked[0].name}</div>
          </div>
          <div className="statbox">
            <div className="mlabel">Salary</div>
            <div style={{fontWeight:700,fontSize:24,marginTop:8}}>{high}</div>
            <div className="sub" style={{margin:0,fontSize:12.5,marginTop:8}}>{targetRole.yoy} vs avg</div>
          </div>
          <div className="statbox">
            <div className="mlabel">Confidence</div>
            <div style={{fontWeight:700,fontSize:24,marginTop:8}}>{conf}</div>
            <div className="sub" style={{margin:0,fontSize:12.5,marginTop:8}}>{avg>=65?"Strong":avg>=45?"Steady":"Emerging"}</div>
          </div>
        </div>
      </div>

      {/* row 2 */}
      <div style={{display:"grid",gridTemplateColumns:"1.7fr 1fr",gap:18}}>
        <div style={{display:"flex",flexDirection:"column",gap:18}}>
          {/* recommended paths */}
          <div>
            <div style={{display:"flex",alignItems:"center",marginBottom:14}}>
              <div className="sh" style={{fontSize:21,flex:1}}>Recommended Career Paths</div>
              <button className="mlabel" style={{letterSpacing:".14em"}} onClick={()=>setView("match")}>Explore All</button>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
              {ranked.slice(0,2).map(r=>(
                <div className="path" key={r.id}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                    <div className="iconbox">{roleIcon(r.icon,22)}</div>
                    <span className="badge">{r.pct}% Match</span>
                  </div>
                  <div className="sh" style={{fontSize:19,marginTop:16}}>{r.name}</div>
                  <div className="sub" style={{margin:"8px 0 0",fontSize:13.5}}>{r.desc}</div>
                  <div className="divline" style={{margin:"18px 0 14px"}}/>
                  <div style={{display:"flex",gap:18,color:"var(--muted)",fontSize:12.5,fontFamily:"var(--mono)"}}>
                    <span style={{display:"inline-flex",alignItems:"center",gap:6}}><TrendingUp size={13}/>{r.yoy} YoY</span>
                    <span style={{display:"inline-flex",alignItems:"center",gap:6}}><DollarSign size={13}/>{r.salary}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* priority actions */}
          <div className="card">
            <div className="sh" style={{fontSize:19,marginBottom:6}}>Priority Actions</div>
            {tasks.map((s,i)=>{
              const on=!!done[s.id];
              return (
                <div key={s.id}>
                  <div style={{display:"flex",alignItems:"flex-start",gap:14,padding:"16px 0"}}>
                    <button className={"check"+(on?" on":"")} onClick={()=>setDone(d=>({...d,[s.id]:!d[s.id]}))}>
                      {on&&<Check size={14} strokeWidth={3} color="#fff"/>}
                    </button>
                    <div style={{flex:1}}>
                      <div style={{fontWeight:500,fontSize:14.5,textDecoration:on?"line-through":"none",color:on?"var(--faint)":"var(--ink)"}}>{s.t}</div>
                      <div className="sub" style={{margin:"3px 0 0",fontSize:12.5}}>{on?"Completed":s.meta}</div>
                    </div>
                    {i===0&&!on&&<span className="mlabel" style={{color:"var(--ink)",letterSpacing:".14em",marginTop:3}}>Urgent</span>}
                  </div>
                  {i<tasks.length-1&&<div className="divline"/>}
                </div>
              );
            })}
          </div>
        </div>

        {/* right column */}
        <div style={{display:"flex",flexDirection:"column",gap:18}}>
          <div className="card">
            <div className="sh" style={{fontSize:19,marginBottom:18}}>Progress Timeline</div>
            {timeline.map(([t,d,fill],i)=>(
              <div className="tl" key={i} style={{paddingBottom:i<timeline.length-1?22:0}}>
                <div className={"tldot"+(fill?" fill":"")}>{fill?<Check size={11} strokeWidth={3}/>:<Circle size={7} fill="currentColor"/>}</div>
                {i<timeline.length-1&&<div className="tlline"/>}
                <div className="mlabel">Step {i+1}</div>
                <div style={{fontWeight:600,fontSize:14.5,marginTop:3}}>{t}</div>
                <div className="sub" style={{margin:"2px 0 0",fontSize:12.5}}>{d}</div>
              </div>
            ))}
          </div>
          <div className="card" style={{borderLeft:"3px solid var(--ink)"}}>
            <div className="mlabel">Upcoming Goal</div>
            <div className="sh" style={{fontSize:21,marginTop:8}}>{targetRole.name}</div>
            <div className="sub" style={{margin:"4px 0 18px",fontSize:13}}>Target achievement · Q2 2026</div>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
              <span className="mlabel">Total Preparation</span>
              <span style={{fontWeight:700,fontSize:13}}>{roadmapPct}%</span>
            </div>
            <div className="pbar"><span style={{width:roadmapPct+"%"}}/></div>
            <button className="btn ghost" style={{width:"100%",justifyContent:"center",marginTop:18}} onClick={()=>setView("roadmap")}>View Strategy</button>
          </div>
        </div>
      </div>
    </>
  );
}

/* =================== MEMORY =================== */
function Memory({skills,setSkills}){
  const [newSkill,setNewSkill]=useState("");
  const set=(i,v)=>setSkills(s=>s.map((x,j)=>j===i?{...x,level:v}:x));
  const add=()=>{const n=newSkill.trim();if(!n)return;if(skills.some(s=>s.name.toLowerCase()===n.toLowerCase()))return;setSkills(s=>[...s,{name:n,level:30}]);setNewSkill("");};
  const remove=i=>setSkills(s=>s.filter((_,j)=>j!==i));
  return (
    <>
      <h1 className="pagehead">Memory</h1>
      <p className="sub">What Zenith remembers about you. Adjust a slider and every score, match, and roadmap recomputes instantly.</p>
      <div className="card">
        <div className="mlabel" style={{marginBottom:8}}>Skills &amp; Proficiency</div>
        {skills.map((s,i)=>(
          <div key={s.name} style={{display:"flex",alignItems:"center",gap:16,padding:"12px 0",borderBottom:"1px solid var(--line)"}}>
            <div style={{width:170,flex:"0 0 170px",fontSize:14}}>{s.name}</div>
            <input className="range" type="range" min="0" max="100" value={s.level} onChange={e=>set(i,+e.target.value)}/>
            <div style={{fontFamily:"var(--mono)",fontSize:12.5,color:"var(--muted)",width:42,textAlign:"right"}}>{s.level}%</div>
            <button onClick={()=>remove(i)} style={{color:"var(--faint)"}}><Trash2 size={15}/></button>
          </div>
        ))}
        <div style={{display:"flex",gap:10,marginTop:18}}>
          <input className="field" placeholder="Add a skill…" value={newSkill} onChange={e=>setNewSkill(e.target.value)} onKeyDown={e=>e.key==="Enter"&&add()} style={{flex:1}}/>
          <button className="btn" onClick={add}><Plus size={15}/>Add</button>
        </div>
      </div>
    </>
  );
}

/* =================== CAREER MATCH =================== */
function Match({ranked,target,setTarget}){
  const [open,setOpen]=useState(ranked[0]?.id);
  return (
    <>
      <h1 className="pagehead">Career Match</h1>
      <p className="sub">Each score is weighted coverage of the skills a role demands. Expand a role to see which strengths earned points and which gaps cost them.</p>
      {ranked.map((r,idx)=>(
        <div className="card" key={r.id} style={{padding:0,marginBottom:14,overflow:"hidden"}}>
          <button onClick={()=>setOpen(o=>o===r.id?null:r.id)} style={{display:"flex",alignItems:"center",gap:16,padding:"20px 22px",width:"100%",textAlign:"left"}}>
            <div className="iconbox">{roleIcon(r.icon,22)}</div>
            <div style={{flex:1}}>
              <div className="sh" style={{fontSize:18}}>{r.name}</div>
              <div className="sub" style={{margin:"3px 0 0",fontSize:12.5,fontFamily:"var(--mono)"}}>{r.salary} · {r.comp} competition</div>
            </div>
            <span className="badge solid">{r.pct}% Match</span>
            <ChevronRight size={18} style={{color:"var(--faint)",transform:open===r.id?"rotate(90deg)":"none",transition:".2s"}}/>
          </button>
          {open===r.id&&(
            <div style={{padding:"0 22px 22px",borderTop:"1px solid var(--line)"}}>
              <div className="pbar" style={{margin:"18px 0 20px"}}><span style={{width:r.pct+"%"}}/></div>
              <div style={{display:"flex",gap:40,flexWrap:"wrap"}}>
                <div style={{flex:1,minWidth:220}}>
                  <div className="mlabel" style={{marginBottom:4}}>Strengths that earned points</div>
                  {r.have.length?r.have.map(h=><span key={h.sk} className="chip have"><Check size={11}/>{h.sk} {h.lvl}%</span>):<div className="sub" style={{fontSize:13}}>None at target proficiency yet.</div>}
                </div>
                <div style={{flex:1,minWidth:220}}>
                  <div className="mlabel" style={{marginBottom:4}}>Gaps that cost points</div>
                  {r.gap.length?r.gap.map(g=><span key={g.sk} className="chip gap">{g.sk} {g.lvl}%</span>):<div className="sub" style={{fontSize:13}}>Fully covered.</div>}
                </div>
              </div>
              <button className={"btn"+(target===r.id?" ghost":"")} style={{marginTop:20}} onClick={()=>setTarget(r.id)}>
                {target===r.id?<><Check size={14}/>Current target</>:<><Target size={14}/>Set as target</>}
              </button>
            </div>
          )}
        </div>
      ))}
    </>
  );
}

/* =================== JOB MATCH =================== */
function Jobs({skillMap,applications,setApplications}){
  const API=(typeof window!=="undefined"&&window.ZENITH_API)||"http://localhost:8000";
  const [req,setReq]=useState("Remote product or data analyst role, at least $95k, using SQL and Product Sense");
  const [loading,setLoading]=useState(false);
  const [results,setResults]=useState(null);
  const [error,setError]=useState(null);
  const run=async()=>{
    setResults(null); setError(null); setLoading(true);
    try{
      const res=await fetch(API+"/api/jobs/search",{
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({requirement:req, skills:skillMap})
      });
      if(!res.ok){ const e=await res.json().catch(()=>({})); throw new Error(e.detail||("Request failed ("+res.status+")")); }
      const data=await res.json();
      setResults({parsed:data.parsed, jobs:data.jobs});
    }catch(err){
      const m=String(err.message||err);
      setError(m.includes("Failed to fetch")||m.includes("NetworkError")
        ? "Couldn't reach the Zenith backend at "+API+". Start it first — see backend/README.md."
        : m);
    }finally{ setLoading(false); }
  };
  return (
    <>
      <h1 className="pagehead">Job Match</h1>
      <p className="sub">Describe what you want in plain language. Zenith pulls live listings from Adzuna, then ranks and explains them against your profile.</p>
      <div className="card">
        <div className="mlabel" style={{marginBottom:10}}>What are you looking for?</div>
        <textarea className="field" rows={3} value={req} onChange={e=>setReq(e.target.value)}/>
        <button className="btn" style={{marginTop:14}} onClick={run} disabled={loading}>
          {loading?<><Loader size={15} className="spin"/>Searching live listings…</>:<><Search size={15}/>Find &amp; rank</>}
        </button>
      </div>
      {error&&(
        <div className="card" style={{marginTop:18,borderColor:"var(--line2)"}}>
          <div className="mlabel" style={{marginBottom:6}}>Couldn't fetch jobs</div>
          <div className="sub" style={{margin:0,fontSize:13.5}}>{error}</div>
        </div>
      )}
      {results&&(
        <div style={{marginTop:22}}>
          <div className="mlabel" style={{marginBottom:14}}>
            Parsed: {results.parsed.remote&&"remote · "}{results.parsed.salary_floor&&"$"+results.parsed.salary_floor+"k+ · "}{results.parsed.skills.length?results.parsed.skills.join(", ")+" · ":""}{results.jobs.length} live listings ranked
          </div>
          {results.jobs.length===0&&<div className="sub">No matching listings came back — try broadening the requirement.</div>}
          {results.jobs.slice(0,10).map((jb,idx)=>(
            <div className="card" key={jb.id||idx} style={{marginBottom:12}}>
              <div style={{display:"flex",alignItems:"flex-start",gap:14}}>
                <div style={{flex:1}}>
                  <div className="sh" style={{fontSize:17}}>{jb.title}</div>
                  <div className="sub" style={{margin:"4px 0 0",fontSize:12.5,fontFamily:"var(--mono)",display:"flex",gap:12,flexWrap:"wrap"}}>
                    <span>{jb.co}</span><span><MapPin size={12} style={{verticalAlign:-2}}/> {jb.loc}</span>
                    <span>{jb.min&&jb.max?"$"+jb.min+"k–"+jb.max+"k":"Salary n/a"}</span>{jb.remote&&<span style={{color:"var(--ink)"}}>Remote</span>}
                  </div>
                </div>
                <span className="badge solid">{jb.score}% Match</span>
                <button title="Save to Applications" onClick={()=>setApplications(a=>{const n={...a}; if(n[jb.id]){delete n[jb.id];} else {n[jb.id]={id:jb.id,title:jb.title,co:jb.co,loc:jb.loc,min:jb.min,max:jb.max,remote:jb.remote,score:jb.score,url:jb.url,status:"interested"};} return n;})} style={{color:applications[jb.id]?"var(--ink)":"var(--faint)"}}>
                  <Bookmark size={17} fill={applications[jb.id]?"var(--ink)":"none"}/>
                </button>
              </div>
              <div style={{marginTop:10,display:"flex",flexWrap:"wrap"}}>
                {jb.reasons.map((r,i)=><span key={i} className="chip have"><Check size={11}/>{r}</span>)}
                {jb.flags.map((f,i)=><span key={i} className="chip gap">{f}</span>)}
              </div>
              {jb.url&&<a href={jb.url} target="_blank" rel="noreferrer" style={{display:"inline-flex",alignItems:"center",gap:6,marginTop:12,fontSize:13,fontWeight:600,color:"var(--ink)",textDecoration:"none"}}>View posting <ArrowUpRight size={14}/></a>}
            </div>
          ))}
        </div>
      )}
    </>
  );
}

/* =================== ATS CHECKER =================== */
const STOP=new Set("the a an and or to of in for with on at by is are be as your you we our this that will from has have they their them it its into across using able strong work works working role team teams plus etc who what when".split(" "));
const PHRASES=["power bi","machine learning","stakeholder management","a/b testing","product management","data visualization","prompt engineering","project management"];
function extractKeywords(jd){
  const lower=" "+jd.toLowerCase()+" "; const found=new Set();
  PHRASES.forEach(p=>{if(lower.includes(p))found.add(p);});
  let masked=lower; PHRASES.forEach(p=>masked=masked.split(p).join(" "));
  masked.split(/[^a-z0-9+#]+/).forEach(w=>{if(w.length>3&&!STOP.has(w))found.add(w);});
  return [...found];
}
function Ats({targetRole,atsScore,setAtsScore}){
  const [jd,setJd]=useState(`We're hiring a ${targetRole.name}. You'll write SQL queries, build dashboards with Power BI and data visualization, run A/B testing, and partner on stakeholder management. Strong Python and communication skills required. Product sense and statistics a plus.`);
  const [resume,setResume]=useState("Analyst experienced in SQL, Excel, and Python. Built reporting dashboards and improved data visualization for monthly reviews. Strong communication; partnered with cross-functional teams. Comfortable with statistics and experimentation.");
  const [result,setResult]=useState(null);
  const run=()=>{
    const kws=extractKeywords(jd); const rl=" "+resume.toLowerCase()+" ";
    const matched=kws.filter(k=>rl.includes(k)); const missing=kws.filter(k=>!rl.includes(k));
    const score=kws.length?Math.round((matched.length/kws.length)*100):0;
    setResult({matched,missing,score}); setAtsScore(score);
  };
  return (
    <>
      <h1 className="pagehead">ATS Checker</h1>
      <p className="sub">Paste a job description and your resume. Zenith extracts the keywords the posting emphasizes and checks how many your resume contains.</p>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        <div className="card"><div className="mlabel" style={{marginBottom:10}}>Job description</div><textarea className="field" rows={9} value={jd} onChange={e=>setJd(e.target.value)}/></div>
        <div className="card"><div className="mlabel" style={{marginBottom:10}}>Your resume text</div><textarea className="field" rows={9} value={resume} onChange={e=>setResume(e.target.value)}/></div>
      </div>
      <button className="btn" style={{marginTop:18}} onClick={run}><FileText size={15}/>Analyze match</button>
      {result&&(
        <div className="card" style={{marginTop:20}}>
          <div style={{display:"flex",alignItems:"center",gap:20,marginBottom:18}}>
            <div style={{fontWeight:700,fontSize:42,lineHeight:1}}>{result.score}<span style={{color:"var(--faint)",fontSize:18,fontWeight:600}}>/100</span></div>
            <div className="pbar" style={{flex:1}}><span style={{width:result.score+"%"}}/></div>
          </div>
          <div className="mlabel" style={{marginBottom:6}}>Matched keywords ({result.matched.length})</div>
          <div style={{marginBottom:18}}>{result.matched.map(k=><span key={k} className="chip have">{k}</span>)}</div>
          <div className="mlabel" style={{marginBottom:6}}>Missing — add if true for you ({result.missing.length})</div>
          <div>{result.missing.length?result.missing.map(k=><span key={k} className="chip gap">{k}</span>):<span className="sub" style={{fontSize:13}}>Strong coverage.</span>}</div>
        </div>
      )}
    </>
  );
}

/* =================== ROADMAP =================== */
function Roadmap({targetRole,target,setTarget,roadmap,done,setDone,roadmapPct,doneCount,targetScored}){
  return (
    <>
      <h1 className="pagehead">Roadmap</h1>
      <p className="sub">A plan built from your real gaps, ordered by what moves your fit score the most.</p>
      <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:24}}>
        {ROLES.map(r=>(
          <button key={r.id} className={"btn"+(target===r.id?"":" ghost")} style={{padding:"8px 14px",fontSize:12.5}} onClick={()=>setTarget(r.id)}>{r.name}</button>
        ))}
      </div>
      <div className="card">
        <div style={{display:"flex",alignItems:"center",marginBottom:16}}>
          <div className="mlabel" style={{flex:1}}>Plan · {targetScored.pct}% current fit for {targetRole.name}</div>
          <div style={{fontFamily:"var(--mono)",fontSize:13,color:"var(--muted)"}}>{doneCount}/{roadmap.length} · {roadmapPct}%</div>
        </div>
        <div className="pbar" style={{marginBottom:8}}><span style={{width:roadmapPct+"%"}}/></div>
        <div style={{marginTop:10}}>
          {roadmap.map((s,i)=>{
            const on=!!done[s.id];
            return (
              <div key={s.id}>
                <div style={{display:"flex",alignItems:"flex-start",gap:14,padding:"15px 0"}}>
                  <button className={"check"+(on?" on":"")} onClick={()=>setDone(d=>({...d,[s.id]:!d[s.id]}))}>{on&&<Check size={14} strokeWidth={3} color="#fff"/>}</button>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:500,fontSize:14.5,textDecoration:on?"line-through":"none",color:on?"var(--faint)":"var(--ink)"}}>{s.t}</div>
                    <div className="sub" style={{margin:"3px 0 0",fontSize:12.5}}>{s.meta}</div>
                  </div>
                  <span className="mlabel">{i<targetScored.gap.length?"Skill":"Milestone"}</span>
                </div>
                {i<roadmap.length-1&&<div className="divline"/>}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

/* =================== AI HARNESS =================== */
function Models({connected,setConnected,routing,setRouting}){
  const [keyFor,setKeyFor]=useState(null);
  const [keyVal,setKeyVal]=useState("");
  const connect=id=>{const p=PROVIDERS.find(x=>x.id===id);if(p.native){setConnected(c=>c.includes(id)?c:[...c,id]);return;}setKeyFor(id);setKeyVal("");};
  const saveKey=()=>{if(keyVal.trim())setConnected(c=>c.includes(keyFor)?c:[...c,keyFor]);setKeyFor(null);setKeyVal("");};
  const disconnect=id=>{if(id==="claude")return;setConnected(c=>c.filter(x=>x!==id));setRouting(r=>Object.fromEntries(Object.entries(r).map(([k,v])=>[k,v===id?"claude":v])));};
  return (
    <>
      <h1 className="pagehead">AI Harness</h1>
      <p className="sub">Connect any model and route each task to the model you choose.</p>
      <div className="card" style={{marginBottom:18}}>
        <div className="mlabel" style={{marginBottom:10}}>Providers</div>
        {PROVIDERS.map((p,i)=>{
          const on=connected.includes(p.id);
          return (
            <div key={p.id} style={{display:"flex",alignItems:"center",gap:14,padding:"15px 0",borderBottom:i<PROVIDERS.length-1?"1px solid var(--line)":"none"}}>
              <div className="iconbox" style={{width:38,height:38,flex:"0 0 38px"}}><Cpu size={18}/></div>
              <div style={{flex:1}}>
                <div style={{fontWeight:600,fontSize:14.5}}>{p.name}</div>
                <div className="sub" style={{margin:0,fontSize:12,fontFamily:"var(--mono)"}}>{p.note}</div>
              </div>
              {keyFor===p.id?(
                <div style={{display:"flex",gap:8}}>
                  <input className="field" type="password" placeholder="paste API key" value={keyVal} onChange={e=>setKeyVal(e.target.value)} style={{width:170}} autoFocus/>
                  <button className="btn" style={{padding:"8px 14px"}} onClick={saveKey}>Save</button>
                </div>
              ):on?(
                <button className="btn ghost" style={{padding:"8px 14px"}} onClick={()=>disconnect(p.id)}>{p.id==="claude"?<><Zap size={13}/>Active</>:<><Check size={13}/>Connected</>}</button>
              ):(
                <button className="btn" style={{padding:"8px 14px"}} onClick={()=>connect(p.id)}><Plug size={13}/>Connect</button>
              )}
            </div>
          );
        })}
      </div>
      <div className="card">
        <div className="mlabel" style={{marginBottom:10}}>Task routing</div>
        {TASKS.map(([id,label],i)=>(
          <div key={id} style={{display:"flex",alignItems:"center",gap:14,padding:"13px 0",borderBottom:i<TASKS.length-1?"1px solid var(--line)":"none"}}>
            <Settings size={15} style={{color:"var(--faint)"}}/>
            <span style={{flex:1,fontSize:14}}>{label}</span>
            <select className="field" style={{width:210,padding:"8px 10px",fontFamily:"var(--mono)",fontSize:12.5}} value={routing[id]} onChange={e=>setRouting(r=>({...r,[id]:e.target.value}))}>
              {connected.map(c=><option key={c} value={c}>{PROVIDERS.find(p=>p.id===c).name}</option>)}
            </select>
          </div>
        ))}
      </div>
    </>
  );
}


/* =================== APPLICATIONS BOARD =================== */
function Applications({applications,setApplications}){
  const list=Object.values(applications);
  const cols=[["interested","Interested"],["applied","Applied"],["interviewing","Interviewing"]];
  const order=["interested","applied","interviewing"];
  const move=(id,dir)=>setApplications(a=>{const cur=order.indexOf(a[id].status);const ni=Math.max(0,Math.min(order.length-1,cur+dir));return {...a,[id]:{...a[id],status:order[ni]}};});
  const remove=id=>setApplications(a=>{const n={...a};delete n[id];return n;});
  return (
    <>
      <h1 className="pagehead">Applications</h1>
      <p className="sub">Jobs you've saved from Job Match. Move each through your pipeline as you apply and interview \u2014 it's saved automatically.</p>
      {list.length===0 ? (
        <div className="card"><div className="sub" style={{margin:0}}>Nothing saved yet. Open <b>Job Match</b>, run a search, and tap the bookmark on a listing to add it here.</div></div>
      ) : (
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16,alignItems:"start"}}>
          {cols.map(([key,label],ci)=>{
            const items=list.filter(j=>j.status===key);
            const dot=key==="interested"?"#9C9C98":key==="applied"?"var(--blue)":"#DB7E6F";
            return (
              <div key={key}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
                  <span style={{width:9,height:9,borderRadius:"50%",background:dot,display:"inline-block"}}/>
                  <span className="mlabel" style={{letterSpacing:".14em"}}>{label}</span>
                  <span className="mono" style={{fontSize:12,color:"var(--faint)"}}>{items.length}</span>
                </div>
                {items.length===0 && <div className="sub" style={{fontSize:12.5,opacity:.7,padding:"4px 2px"}}>Empty</div>}
                {items.map(j=>(
                  <div className="card" key={j.id} style={{marginBottom:12,padding:18}}>
                    <div style={{display:"flex",justifyContent:"space-between",gap:10}}>
                      <div className="sh" style={{fontSize:15.5,lineHeight:1.25}}>{j.title}</div>
                      <span className="badge" style={{height:"fit-content"}}>{j.score}%</span>
                    </div>
                    <div className="sub" style={{margin:"4px 0 0",fontSize:12,fontFamily:"var(--mono)"}}>{j.co} \u00b7 {j.loc}{j.min&&j.max?" \u00b7 $"+j.min+"k\u2013$"+j.max+"k":""}</div>
                    <div style={{display:"flex",alignItems:"center",gap:8,marginTop:14}}>
                      <button className="btn ghost" style={{padding:"6px 11px",fontSize:13}} disabled={ci===0} onClick={()=>move(j.id,-1)}>\u2190</button>
                      <button className="btn ghost" style={{padding:"6px 11px",fontSize:13}} disabled={ci===2} onClick={()=>move(j.id,1)}>\u2192</button>
                      {j.url&&<a href={j.url} target="_blank" rel="noreferrer" style={{fontSize:12.5,fontWeight:600,color:"var(--ink)",textDecoration:"none",display:"inline-flex",alignItems:"center",gap:4}}>Open <ArrowUpRight size={13}/></a>}
                      <button title="Remove" onClick={()=>remove(j.id)} style={{marginLeft:"auto",color:"var(--faint)"}}><Trash2 size={14}/></button>
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
