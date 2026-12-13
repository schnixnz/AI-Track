require('dotenv').config();
const express=require('express'),helmet=require('helmet'),multer=require('multer'),rateLimit=require('express-rate-limit'),OpenAI=require('openai'),path=require('path');
const app=express(),port=process.env.PORT||3000;
app.use(helmet({contentSecurityPolicy:{directives:{defaultSrc:["'self'"],scriptSrc:["'self'"],styleSrc:["'self'","'unsafe-inline'"],imgSrc:["'self'","data:","blob:"],connectSrc:["'self'","https://world.openfoodfacts.org"],fontSrc:["'self'","data:"]}}}));
app.use(express.static(path.join(__dirname,'public')));
const upload=multer({storage:multer.memoryStorage(),limits:{fileSize:8*1024*1024},fileFilter:(_r,f,cb)=>cb(['image/jpeg','image/png','image/webp'].includes(f.mimetype)?null:new Error('Nur JPG, PNG oder WEBP erlaubt.'))});
app.post('/api/analyze-meal',rateLimit({windowMs:60000,limit:5}),upload.single('photo'),async(req,res)=>{
 try{
  if(!process.env.OPENAI_API_KEY)return res.status(503).json({error:'Die Foto-KI ist noch nicht eingerichtet.'});
  if(!req.file)return res.status(400).json({error:'Kein Foto erhalten.'});
  const ai=new OpenAI({apiKey:process.env.OPENAI_API_KEY});
  const out=await ai.responses.create({model:process.env.OPENAI_MODEL||'gpt-4.1-mini',store:false,input:[{role:'user',content:[{type:'input_text',text:'Analysiere die Mahlzeit auf Deutsch. Antworte als JSON mit title, components (Array), proteinSources (Array), fiberSources (Array), note und confidence (niedrig|mittel|hoch). Keine Kalorienzahlen, keine Diät-/Abnehmtipps, keine Körperbewertungen. Sei vorsichtig, erfinde keine exakten Mengen und kennzeichne Unsicherheiten. Gib eine neutrale Beschreibung der Vielfalt.'},{type:'input_image',image_url:`data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`}]}],text:{format:{type:'json_object'}}});
  res.json(JSON.parse(out.output_text||'{}'));
 }catch(e){console.error(e.message);res.status(500).json({error:'Analyse fehlgeschlagen. Bitte später erneut versuchen.'});}
});
app.get('/health',(_r,s)=>s.json({ok:true}));
app.use((e,_r,s,_n)=>s.status(400).json({error:e.message||'Ungültige Anfrage'}));
app.listen(port,()=>console.log(`AI-Track läuft auf Port ${port}`));
