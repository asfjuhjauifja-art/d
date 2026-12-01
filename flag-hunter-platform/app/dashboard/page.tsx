import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
export default async function Dashboard(){
 const supabase=await createClient();const {data:{user}}=await supabase.auth.getUser();if(!user)redirect("/login");
 const {data:solves}=await supabase.from("solves").select("challenge_slug,points,created_at").eq("user_id",user.id).order("created_at",{ascending:false});
 const score=(solves||[]).reduce((a,s)=>a+(s.points||0),0);
 return <main className="shell"><nav className="nav"><Link className="brand" href="/">FLAG<span>_</span>HUNTER</Link><Link className="navbtn" href="/challenges">التحديات</Link></nav><section className="dashboardHero"><small>PLAYER PROFILE</small><h1>مرحباً، {user.user_metadata.full_name||user.email}</h1><p>واصل التدريب. كل تحدٍ تحله يضيف خبرة إلى ملفك.</p><div className="metrics"><div><small>النقاط</small><b>{score} XP</b></div><div><small>التحديات المحلولة</small><b>{solves?.length||0}</b></div><div><small>البريد</small><b className="emailValue">{user.email}</b></div></div><Link className="primary" href="/challenges">تابع التحديات ←</Link></section><section className="section"><div className="sectionTitle"><h2>آخر إنجازاتك</h2></div>{solves?.length?<div className="leaderRows">{solves.map(s=><div className="leaderRow" key={s.challenge_slug}><span>{s.challenge_slug}</span><strong>+{s.points} XP</strong></div>)}</div>:<div className="empty">ما حليت أي تحدٍ للحين. البداية من صفحة التحديات.</div>}</section></main>
}