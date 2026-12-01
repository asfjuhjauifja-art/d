"use client";
import { createClient } from "@/lib/supabase/client";
import { useState } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
export default function Login(){
 const [busy,setBusy]=useState(false); const [error,setError]=useState("");
 async function google(){setBusy(true);setError("");const supabase=createClient();const {error}=await supabase.auth.signInWithOAuth({provider:"google",options:{redirectTo:`${window.location.origin}/auth/callback?next=/dashboard`}});if(error){setError(error.message);setBusy(false)}}
 return <main className="loginWrap"><Link className="brand" href="/">FLAG<span>_</span>HUNTER</Link><section className="loginCard"><div className="loginIcon"><ShieldCheck size={30}/></div><small>AUTHENTICATION REQUIRED</small><h1>أهلاً بك في المختبر</h1><p>سجّل دخولك لحفظ تقدمك ونقاطك وإنجازاتك.</p><button className="googleBtn" onClick={google} disabled={busy}><b>G</b>{busy?"جاري تحويلك إلى Google...":"المتابعة باستخدام Google"}</button>{error&&<p className="error">{error}</p>}<small className="legal">بتسجيل الدخول، توافق على استخدام المنصة للتعلم القانوني فقط.</small></section></main>
}