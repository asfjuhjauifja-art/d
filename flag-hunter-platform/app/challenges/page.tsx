import Link from "next/link";
import { challenges } from "@/lib/challenges";
import { createClient } from "@/lib/supabase/server";
import ChallengePanel from "./panel";
export default async function Challenges(){
 const supabase=await createClient();const {data:{user}}=await supabase.auth.getUser();
 const {data:solves}=user?await supabase.from("solves").select("challenge_slug").eq("user_id",user.id):{data:[] as any[]};
 const solved=(solves||[]).map(s=>s.challenge_slug);
 return <main className="shell"><nav className="nav"><Link className="brand" href="/">FLAG<span>_</span>HUNTER</Link><Link className="navbtn" href={user?"/dashboard":"/login"}>{user?"ملفي الشخصي":"تسجيل الدخول"}</Link></nav><section className="pageHead"><small>MISSION SELECT / {challenges.length} CHALLENGES</small><h1>ساحة التحديات</h1><p>اقرأ الدرس والتلميح، نفّذ التمرين في مختبرك، ثم أرسل الـ Flag للتحقق.</p></section><div className="challengeGrid">{challenges.map(c=><article id={c.slug} className="challengeFull" key={c.slug}><div className="cardTop"><span className="difficulty">{c.difficulty}</span><span className="xp">{c.points} XP</span></div><small>{c.category}</small><h2>{c.title}</h2><p>{c.summary}</p><details><summary>الدرس + طريقة الحماية</summary><p>{c.lesson}</p><div className="fix"><b>كيف تصلحها؟</b><br/>{c.fix}</div><div className="hintText">تلميح: {c.hint}</div></details><ChallengePanel slug={c.slug} solved={solved.includes(c.slug)} loggedIn={!!user}/></article>)}</div><footer>لا تختبر أي نظام حقيقي دون تصريح واضح من مالكه.</footer></main>
}