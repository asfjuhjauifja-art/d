"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
export default function ChallengePanel({slug,solved,loggedIn}:{slug:string;solved:boolean;loggedIn:boolean}){
 const [flag,setFlag]=useState("");const [message,setMessage]=useState("");const [busy,setBusy]=useState(false);
 async function submit(e:React.FormEvent){e.preventDefault();if(!loggedIn){setMessage("سجّل دخولك أولاً لحفظ الحل.");return}setBusy(true);setMessage("");const supabase=createClient();const {data:{session}}=await supabase.auth.getSession();const res=await fetch("/api/submit-flag",{method:"POST",headers:{"Content-Type":"application/json","Authorization":`Bearer ${session?.access_token||""}`},body:JSON.stringify({slug,flag})});const data=await res.json();setMessage(data.message||"تعذر التحقق.");if(data.correct)window.location.reload();setBusy(false)}
 return <form className="flagSubmit" onSubmit={submit}><input value={flag} onChange={e=>setFlag(e.target.value)} placeholder="FLAG{...}" disabled={solved} aria-label="Flag"/><button disabled={solved||busy}>{solved?"تم الحل":busy?"يفحص...":"تحقق من FLAG"}</button>{message&&<small className="feedback">{message}</small>}</form>
}