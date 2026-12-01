import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { challenges } from "@/lib/challenges";
import { Shield, Terminal, Trophy, Flag, LockKeyhole, ArrowUpLeft } from "lucide-react";

export default async function Home() {
 const supabase = await createClient();
 const { data:{ user } } = await supabase.auth.getUser();
 let solved = 0;
 if (user) {
   const { count } = await supabase.from("solves").select("*",{count:"exact",head:true}).eq("user_id",user.id);
   solved = count || 0;
 }
 const { data: leaders } = await supabase.from("leaderboard").select("display_name,avatar_url,score").limit(5);
 return <main className="shell">
  <nav className="nav"><Link className="brand" href="/">FLAG<span>_</span>HUNTER</Link><div className="navright"><span className="online"><i/> LAB ONLINE</span>{user ? <Link className="navbtn" href="/dashboard">{user.user_metadata.full_name || "حسابي"}</Link> : <Link className="navbtn" href="/login">دخول Google <ArrowUpLeft size={16}/></Link>}</div></nav>
  <section className="hero"><div className="eyebrow"><span/> CAPTURE THE FLAG / LEARN SECURITY</div><h1>اكتشف الثغرة.<br/><em>احمِ النظام.</em></h1><p>أكاديمية عملية للأمن السيبراني. تعلّم اكتشاف أخطاء الويب، حل تحديات CTF، وافهم كيف تصلح الثغرات داخل مختبرات تدريبية مصرح بها.</p><div className="heroActions"><Link className="primary" href="/challenges">استكشف التحديات <ArrowUpLeft size={18}/></Link><Link className="ghost" href="/login">ابدأ رحلتك</Link></div><div className="heroNote"><Shield size={16}/> جميع التمارين تعليمية ومصممة لبيئات تملك تصريحاً لاختبارها.</div></section>
  <section className="metrics"><div><small>التحديات المتاحة</small><b>{challenges.length.toString().padStart(2,"0")}</b></div><div><small>تقدمك</small><b>{solved}/{challenges.length}</b></div><div><small>نظام التقييم</small><b>XP + FLAGS</b></div></section>
  <section className="section"><div className="sectionTitle"><div><small>TRAINING TRACKS</small><h2>اختر ساحة التدريب</h2></div><Link href="/challenges">كل التحديات ←</Link></div><div className="cards">{challenges.slice(0,3).map((c,i)=><Link href={`/challenges#${c.slug}`} className="challengeCard" key={c.slug}><div className="cardTop"><span className="cardIcon">{i===0?<Terminal/>:i===1?<LockKeyhole/>:<Flag/>}</span><span className="difficulty">{c.difficulty}</span></div><small>{c.category} / {String(i+1).padStart(2,"0")}</small><h3>{c.title}</h3><p>{c.summary}</p><b>{c.points} XP <ArrowUpLeft size={15}/></b></Link>)}</div></section>
  <section className="section leaderboard"><div className="sectionTitle"><div><small>TOP OPERATORS</small><h2><Trophy size={22}/> لوحة المتصدرين</h2></div><span className="muted">تتحدث تلقائياً مع حلول اللاعبين</span></div><div className="leaderRows">{(leaders||[]).length ? leaders!.map((l,i)=><div className="leaderRow" key={i}><b>#{i+1}</b><span>{l.display_name||"Hunter"}</span><strong>{l.score||0} XP</strong></div>) : <div className="empty">لا يوجد متصدرون بعد. أول Flag بانتظارك.</div>}</div></section>
  <footer>FLAG_HUNTER // ETHICAL SECURITY TRAINING <span>v1.0</span></footer>
 </main>;
}