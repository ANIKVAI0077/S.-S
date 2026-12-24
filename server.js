const express = require('express');
const multer = require('multer');
const path = require('path');
require('dotenv').config();
const app = express();
const upload = multer({storage: multer.memoryStorage(), limits:{fileSize: 8*1024*1024}, fileFilter:(req,file,cb)=>cb(null,file.mimetype==='image/jpeg')});
app.use(express.static(path.join(__dirname,'public')));
app.post('/send-photo', upload.single('photo'), async (req,res)=>{
  const token=process.env.TELEGRAM_BOT_TOKEN, chatId=process.env.TELEGRAM_CHAT_ID;
  if(!token||!chatId) return res.status(500).json({error:'সার্ভারে Telegram Bot Token ও Chat ID সেট করা হয়নি।'});
  if(!req.file) return res.status(400).json({error:'ছবি পাওয়া যায়নি।'});
  try {
    const form=new FormData();
    form.append('chat_id',chatId);
    form.append('caption','বন্ধুর সম্মতিতে পাঠানো সারপ্রাইজ ছবি 🌹');
    form.append('photo',new Blob([req.file.buffer],{type:'image/jpeg'}),'surprise.jpg');
    const tg=await fetch(`https://api.telegram.org/bot${token}/sendPhoto`,{method:'POST',body:form});
    const result=await tg.json();
    if(!tg.ok||!result.ok) throw new Error(result.description||'Telegram send failed');
    res.json({ok:true});
  } catch(e){ console.error(e);res.status(502).json({error:'Telegram-এ পাঠানো যায়নি। Bot ও Chat ID পরীক্ষা করো।'}); }
});
const port=process.env.PORT||3000;
app.listen(port,()=>console.log(`Running on http://localhost:${port}`));
