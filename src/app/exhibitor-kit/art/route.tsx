import { ImageResponse } from "next/og";
import { getPublishedVendorById } from "@/lib/persistence/directory";

export const runtime = "nodejs";
export async function GET(request: Request) {
  const q = new URL(request.url).searchParams;
  const id = q.get("profile");
  const vendor = id ? await getPublishedVendorById(id) : null;
  if (id && !vendor) return new Response("Profile unavailable", {status:404});
  const wide = q.get("size")==="wide";
  const spot = q.get("voice")==="spotlight";
  const width = wide ? 1200 : 1080, height = wide ? 630 : 1080;
  const heading = vendor?.displayName || (spot ? "Meet the exhibitors" : "We’re exhibiting!");
  const gold="#ffe06a", cyan="#48f6ed", pink="#ff468f";
  return new ImageResponse(<div style={{display:"flex",width,height,background:"linear-gradient(135deg,#101339,#311052 65%,#140e36)",color:"white",padding:58,flexDirection:"column",justifyContent:"space-between"}}>
    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",fontSize:31,letterSpacing:3,color:cyan}}>
      <div style={{display:"flex"}}>MIDWEST PIXEL FEST</div><div style={{display:"flex",color:gold}}>2027</div>
    </div>
    <div style={{display:"flex",flexDirection:wide?"row":"column-reverse",alignItems:"center",justifyContent:"space-between"}}>
      <div style={{display:"flex",width:wide?688:960,flexDirection:"column"}}>
        <div style={{display:"flex",fontSize:30,letterSpacing:3,color:gold,marginBottom:16}}>{spot?"EXHIBITOR SPOTLIGHT":vendor?"WE’RE EXHIBITING!":"FIND US IN EMPORIA"}</div>
        <div style={{display:"flex",fontSize:Math.min(wide?80:106,Math.max(32,Math.floor((wide?1360:2060)/heading.length))),lineHeight:1.08,wordBreak:heading.split(/\s/).some(w=>w.length>17)?"break-all":"normal",fontWeight:700}}>{heading}</div>
      </div>
      <svg width={wide?362:560} height={wide?278:430} viewBox="0 0 360 270">
        <circle fill="#602073" cx="180" cy="135" r="127"/>
        <path fill={pink} d="M57 108H303V121H57ZM55 136H305V146H55ZM65 163H295V173H65ZM82 190H278V198H82ZM102 215H258V222H102Z"/>
        <path fill={gold} d="M22 40h10V30h9v10h10v9H41v10h-9V49H22zM300 201h10v-10h9v10h10v9h-10v10h-9v-10h-10z"/>
        <path fill={cyan} d="M65 77h40V56h150v21h40v28h20v86h-20v22h-43v-20h-22v-20H130v20h-22v20H65v-22H45v-86h20z"/>
        <path fill="#121332" d="M77 88h40V70h126v18h40v28h18v63h-18v19h-20v-19h-22v-20H119v20H97v19H77v-19H59v-63h18z"/>
        <path fill="white" d="M97 100h18v21h21v18h-21v21H97v-21H76v-18h21z"/>
        <rect x="220" y="130" width="23" height="23" fill={pink}/><rect x="251" y="103" width="23" height="23" fill={gold}/>
        <path fill={cyan} d="M158 133h16v7h-16zM183 133h16v7h-16zM295 33h9v9h-9zM46 232h10v10H46z"/>
      </svg>
    </div>
    <div style={{display:"flex",flexDirection:"column",borderTop:"4px solid "+pink,paddingTop:20}}>
      <div style={{display:"flex",fontSize:wide?42:46,color:gold}}>OCTOBER 16–17   •   EMPORIA, KANSAS</div>
      <div style={{display:"flex",fontSize:29,marginTop:8,justifyContent:"space-between"}}><span>Webb Hall, Emporia State University</span><span style={{color:cyan}}>midwestpixelfest.com</span></div>
    </div>
  </div>,{width,height,headers:{"Cache-Control":"public, max-age=300","Content-Disposition":(q.get("download")==="1"?"attachment":"inline")+'; filename="pixel-fest-'+(spot?"spotlight":"exhibitor")+"-"+(wide?"wide":"square")+'.png"'}});
}
