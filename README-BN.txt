Funny Rose Surprise ওয়েবসাইট

যা লাগবে: Node.js 18 বা তার পরের সংস্করণ।

লোকাল কম্পিউটারে চালানো:
1. ZIP ফাইল Extract করো।
2. ফোল্ডারে Terminal/CMD খুলে চালাও: npm install
3. .env.example ফাইলের কপি করে .env নাম দাও।
4. Telegram Bot Token এবং Chat ID বসাও।
5. চালাও: npm start
6. ব্রাউজারে http://localhost:3000 খোলো।

Telegram সেটআপ:
1. Telegram-এ @BotFather খুলে /newbot পাঠিয়ে Bot তৈরি করো।
2. BotFather থেকে পাওয়া token .env ফাইলে TELEGRAM_BOT_TOKEN-এর পাশে বসাও।
3. নিজের Telegram account থেকে নতুন Bot-টি খুলে Start চাপো।
4. নিজের Chat ID জানতে Telegram-এ @userinfobot ব্যবহার করতে পারো। পাওয়া সংখ্যাটি TELEGRAM_CHAT_ID-তে বসাও।
5. সার্ভার পুনরায় চালু করো।

গুরুত্বপূর্ণ:
- ক্যামেরা ব্যবহারের জন্য ওয়েবসাইট HTTPS-এ প্রকাশ করতে হবে (localhost-এ ডেভেলপমেন্টের সময় ব্যতিক্রম)।
- t.me/SBLOCK00 কোনো Bot API গন্তব্য নয়। ছবি পাঠাতে Bot Token এবং chat ID প্রয়োজন।
- এই সাইটে ক্যামেরা চালু হলে লাইভ প্রিভিউ দেখা যায়। ব্যবহারকারী নিজে ছবি তোলার বাটনে চাপ দেয় এবং ছবিটি দেখে Telegram-এ পাঠানোর সম্মতি দেয়।
- Bot Token কখনো HTML/JavaScript-এ রেখো না; শুধু সার্ভারের .env ফাইলে রাখবে।
