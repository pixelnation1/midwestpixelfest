"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {series,commonRules} from "@/lib/tournaments/series";
type Board={slug:string;stage:string;lines:string[]};
type Feed={updated:string|null;boards:Board[]};
const action="inline-flex min-h-11 items-center justify-center border border-cyan px-4 py-2 font-display uppercase text-cyan hover:bg-cyan/10";
export function Circuit({published}:{published:string[]}){
 const [selected,pick]=useState(0);
 const [feed,setFeed]=useState<Feed>({updated:null,boards:[]});
 const [error,setError]=useState(false);
 const [pending,setPending]=useState(false);
 const [version,refresh]=useState(0);
 useEffect(()=>{
  const controller=new AbortController();
  async function read(){
   if(document.hidden)return;
   setPending(true);
   try{
    const res=await fetch("/tournament-results.json",{cache:"no-store",signal:controller.signal});
    if(!res.ok)throw Error();
    const data:Feed=await res.json();
    if(!Array.isArray(data.boards)||data.boards.some(b=>typeof b.stage!=="string"||!Array.isArray(b.lines)||b.lines.some(l=>typeof l!=="string"))||
       (data.boards.length&&(!data.updated||!Number.isFinite(Date.parse(data.updated)))))throw Error();
    setFeed(data);setError(false);
   }catch{if(!controller.signal.aborted)setError(true)}
   finally{if(!controller.signal.aborted)setPending(false)}
  }
  void read();
  const timer=setInterval(read,30000);
  document.addEventListener("visibilitychange",read);
  return ()=>{controller.abort();clearInterval(timer);document.removeEventListener("visibilitychange",read)};
 },[version]);
 const [slug,title,kind,rules]=series[selected];
 const boards=feed.boards.filter(b=>b.slug===slug&&published.includes(slug));
 return <section id="competition" className="mb-8 scroll-mt-32 border border-cyan/40 bg-ink-2 p-4 sm:p-8">
 <p className="font-pixel text-xs uppercase tracking-widest text-gold">2027 • Competition preview</p>
 <h2 className="mt-3 font-display text-4xl uppercase text-paper">Choose your challenge</h2>
 <p className="my-4 max-w-2xl text-muted">Explore proposed games and formats. Only confirmed listings below accept entry requests. Plans can change.</p>
 <div className="grid gap-2 sm:grid-cols-3" aria-label="Choose a competition">
 {series.map(([id,name],i)=><button key={id} type="button" aria-pressed={i===selected} onClick={()=>pick(i)} className={"min-h-12 px-3 py-3 font-display text-lg uppercase "+(selected===i?"bg-cyan text-ink":"border border-line bg-ink text-paper hover:border-cyan")}>{name}</button>)}</div>
 <div className="mt-6 grid gap-6 md:grid-cols-2"><div>
 <p className="text-sm text-gold">{kind} · {published.includes(slug)?"Listed":"Proposed"}</p>
 <h3 className="my-2 font-display text-3xl uppercase text-paper">{title}</h3>
 <p className="leading-relaxed text-paper">{rules}</p>
 {slug==="pixel-cup"&&<p className="mt-3 text-cyan">Saturday qualifiers · Sunday final. Check return admission terms before entering.</p>}
 <details className="my-4 text-muted"><summary className="min-h-11 cursor-pointer py-2 font-bold text-paper">Entry and check-in guidelines</summary>{commonRules}</details>
 {published.includes(slug)?<Link className={action} href={"/tournaments/"+slug}>Rules and registration</Link>:<Link className={action} href="/schedule#updates">Get festival updates</Link>}
 </div><div id="scores" className="min-w-0 border border-line bg-ink p-4">
 <h3 className="font-display text-2xl uppercase text-paper">Scores &amp; brackets</h3>
 <div aria-live="polite" className="my-3 text-muted">{error&&<p className="text-gold">Update unavailable. Showing the last available results, if any.</p>}
 {!boards.length&&!error&&<p>No published results for {title} yet.</p>}
 {boards.map(b=><div key={b.stage}><h4 className="my-2 font-bold text-cyan">{b.stage}</h4>{b.lines.map((l,i)=><p className="border-t border-line py-2 break-words text-paper" key={i}>{l}</p>)}</div>)}
 {boards.length>0&&feed.updated&&<p>Board updated {new Date(feed.updated).toLocaleString("en-US",{timeZone:"America/Chicago"})} CT</p>}</div>
 <button className={action} disabled={pending} onClick={()=>refresh(v=>v+1)}>Refresh scores</button>
 <p className="mt-3 text-sm text-muted">Checks every 30 seconds while visible. Results appear after organizer review.</p></div></div>
 <div className="mt-6 border-t border-line pt-5"><Link className="inline-block py-2 font-bold text-cyan underline" href="/sponsors/inquiry?area=gaming">Ask about sponsoring a tournament →</Link><p className="text-sm text-muted">Support equipment, awards or a competition area. Benefits depend on organizer approval.</p></div>
 </section>
}
