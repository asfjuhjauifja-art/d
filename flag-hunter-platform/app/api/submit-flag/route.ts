import { NextResponse } from "next/server";
import { createClient as createSupabase } from "@supabase/supabase-js";
import { adminDb } from "@/lib/supabase/admin";
import { challenges } from "@/lib/challenges";
export async function POST(req:Request){
 try{
  const token=req.headers.get("authorization")?.replace(/^Bearer\s+/i,"");
  if(!token)return NextResponse.json({message:"سجّل الدخول أولاً."},{status:401});
  const auth=createSupabase(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  const {data:{user},error}=await auth.auth.getUser(token);
  if(error||!user)return NextResponse.json({message:"جلسة الدخول غير صالحة."},{status:401});
  const body=await req.json();const slug=String(body.slug||"");const flag=String(body.flag||"").trim();
  if(flag.length>120||!/^FLAG\\{[A-Za-z0-9_\\-]+\\}$/.test(flag))return NextResponse.json({message:"صيغة الـ Flag غير صحيحة."},{status:400});
  const challenge=challenges.find(c=>c.slug===slug);if(!challenge)return NextResponse.json({message:"التحدي غير موجود."},{status:404});
  const {data:secret}=await adminDb.from("challenge_flags").select("flag_value").eq("challenge_slug",slug).single();
  if(!secret||flag!==secret.flag_value)return NextResponse.json({correct:false,message:"مو هذا الـ Flag. راجع الدرس والتلميح."});
  const {data:existing}=await adminDb.from("solves").select("id").eq("user_id",user.id).eq("challenge_slug",slug).maybeSingle();
  if(existing)return NextResponse.json({correct:true,message:"أنت حال التحدي من قبل."});
  const {error:insertError}=await adminDb.from("solves").insert({user_id:user.id,challenge_slug:slug,points:challenge.points});
  if(insertError)return NextResponse.json({message:"تعذر حفظ الحل. حاول لاحقاً."},{status:500});
  return NextResponse.json({correct:true,message:`ممتاز! حصلت على ${challenge.points} XP.`});
 }catch{return NextResponse.json({message:"طلب غير صالح."},{status:400})}
}