/* ════════════════════════════════════════════════
   ASTRA AI — script.js
   Rule-based conversational AI assistant
   ════════════════════════════════════════════════ */

'use strict';

/* ──────────────────────────────────────────────
   1.  KNOWLEDGE BASE  (40+ entries)
   Each entry has:
     keywords : string[] — any matched triggers a response
     replies  : string[] — one is chosen at random for variety
     category : string   — for future filtering
   ────────────────────────────────────────────── */
const KNOWLEDGE_BASE = [

  /* ── Greetings ── */
  {
    keywords: ['hello', 'hi', 'hey', 'hiya', 'howdy', 'good morning', 'good afternoon', 'good evening', 'good night', 'sup', "what's up", 'greetings'],
    category: 'greeting',
    replies: [
      "Hello there! ✨ I'm <strong>Astra</strong>, your smart digital companion. What can I help you with today?",
      "Hey! Great to see you! 👋 I'm Astra. Ask me anything about tech, productivity, health, or motivation!",
      "Hi! I'm Astra — ready to assist. What's on your mind today? 🚀",
    ]
  },

  /* ── About Astra ── */
  {
    keywords: ['who are you', 'what are you', 'your name', 'about you', 'introduce yourself', 'tell me about yourself', 'what is astra'],
    category: 'about',
    replies: [
      "I'm <strong>Astra</strong> 🌟 — your smart digital assistant. I'm designed to answer questions, share knowledge, and keep you motivated. Think of me as your always-available companion for learning and productivity!",
      "Great question! I'm Astra, a rule-based AI assistant built to feel like a real conversation. I can help with tech, health, motivation, study tips, and much more. Just ask! ✨",
    ]
  },

  /* ── Capabilities / Help ── */
  {
    keywords: ['help', 'what can you do', 'capabilities', 'features', 'how can you help', 'commands'],
    category: 'help',
    replies: [
      "I can help you with a wide range of topics! 💡 Try asking me about:\n• <strong>Technology</strong> — AI, Python, SQL, coding\n• <strong>Productivity</strong> — time management, focus, study tips\n• <strong>Health & Fitness</strong> — gym, sleep, nutrition\n• <strong>Motivation</strong> — quotes, discipline, confidence\n• <strong>Career & Business</strong> — growth, money, startups\n\nJust type your question naturally!",
    ]
  },

  /* ── Motivation ── */
  {
    keywords: ['motivate me', 'motivation', 'inspire me', 'inspiration', 'i feel unmotivated', "i'm feeling lazy", 'push me', 'encourage me'],
    category: 'motivation',
    replies: [
      "🔥 Remember this: <strong>Small progress every single day leads to massive results over time.</strong> You don't need to be great to start — but you need to start to be great. Keep going!",
      "💪 \"The only way to do great work is to love what you do.\" — Steve Jobs. Every step you take today is building the version of yourself you'll be proud of tomorrow!",
      "✨ You have what it takes! <strong>Discipline beats motivation every time</strong> — because motivation fades, but habits compound. Build your systems and trust the process. 🚀",
    ]
  },

  /* ── Quotes ── */
  {
    keywords: ['give me a quote', 'quote', 'inspirational quote', 'wise words', 'famous quote'],
    category: 'quotes',
    replies: [
      "Here's one for you 📖: <strong>\"Success is the progressive realization of a worthy goal.\"</strong> — Earl Nightingale",
      "✨ <strong>\"It does not matter how slowly you go as long as you do not stop.\"</strong> — Confucius",
      "💡 <strong>\"The secret of getting ahead is getting started.\"</strong> — Mark Twain",
      "🔥 <strong>\"We are what we repeatedly do. Excellence, then, is not an act, but a habit.\"</strong> — Aristotle",
      "🌟 <strong>\"Hard work beats talent when talent doesn't work hard.\"</strong> — Tim Notke",
    ]
  },

  /* ── Productivity ── */
  {
    keywords: ['how to stay productive', 'productivity', 'be more productive', 'productive tips', 'increase productivity'],
    category: 'productivity',
    replies: [
      "Productivity tip from Astra 🎯:\n1. <strong>Pick 3 priority tasks</strong> each morning — not 10.\n2. <strong>Block distractions</strong> — silence your phone, use focus mode.\n3. <strong>Work in 25-min sprints</strong> (Pomodoro technique).\n4. <strong>Take real breaks</strong> — rest is not wasted time.\n5. <strong>Review your day</strong> every evening for 5 minutes.\n\nSmall consistent actions beat occasional bursts of effort every time! 💪",
    ]
  },

  /* ── Time Management ── */
  {
    keywords: ['how to manage time', 'time management', 'better use of time', 'wasting time', 'schedule'],
    category: 'productivity',
    replies: [
      "⏰ Smart time management in 4 steps:\n1. <strong>Plan the night before</strong> — lay out tomorrow's tasks today.\n2. <strong>Use the Eisenhower Matrix</strong> — urgent vs important.\n3. <strong>Time-block your calendar</strong> — assign tasks to specific hours.\n4. <strong>Say no</strong> to low-value activities.\n\n\"Give me six hours to chop down a tree and I will spend the first four sharpening the axe.\" — Lincoln 🪓",
    ]
  },

  /* ── Focus ── */
  {
    keywords: ['how to focus', 'improve focus', 'concentration', 'cant focus', "can't concentrate", 'distraction'],
    category: 'productivity',
    replies: [
      "🎯 Boost your focus with these techniques:\n• <strong>Single-tasking</strong> — work on ONE thing at a time.\n• <strong>Phone in another room</strong> — out of sight, out of mind.\n• <strong>Pomodoro Method</strong> — 25 min on, 5 min off.\n• <strong>White noise or lo-fi music</strong> to block distractions.\n• <strong>Start with the hardest task</strong> first (eat the frog!).\n\nYour ability to focus is a competitive superpower. Train it daily! 🏋️",
    ]
  },

  /* ── Study Tips ── */
  {
    keywords: ['how to study better', 'study tips', 'study techniques', 'study more effectively', 'exam tips'],
    category: 'learning',
    replies: [
      "📚 Astra's top study tips:\n1. <strong>Spaced Repetition</strong> — review material over increasing intervals.\n2. <strong>Active Recall</strong> — test yourself instead of re-reading.\n3. <strong>Feynman Technique</strong> — explain the concept in simple terms.\n4. <strong>Pomodoro Sessions</strong> — study in focused blocks.\n5. <strong>Sleep!</strong> — memory consolidates during sleep.\n\nThe secret: <strong>test yourself more than you study.</strong> 🧠",
    ]
  },

  /* ── Learn Faster ── */
  {
    keywords: ['how to learn faster', 'learn quickly', 'speed learning', 'accelerated learning', 'fast learning'],
    category: 'learning',
    replies: [
      "🚀 The science-backed formula to learn faster:\n• <strong>Active recall</strong> > passive reading\n• <strong>Interleaving</strong> — mix topics while studying\n• <strong>Teach it</strong> — explain to someone else (Feynman)\n• <strong>Deliberate practice</strong> — focus on weak spots\n• <strong>Sleep 7–8 hours</strong> — consolidates memory\n\nRemember: learning is a skill. The more you practice it, the better you get! 🧠✨",
    ]
  },

  /* ── SQL ── */
  {
    keywords: ['what is sql', 'sql', 'database query', 'select query', 'sql tutorial', 'structured query language'],
    category: 'tech',
    replies: [
      "🗄️ <strong>SQL (Structured Query Language)</strong> is used to communicate with relational databases. Core commands include:\n• <code>SELECT</code> — retrieve data\n• <code>INSERT</code> — add new records\n• <code>UPDATE</code> — modify existing records\n• <code>DELETE</code> — remove records\n• <code>JOIN</code> — combine tables\n\nExample: <code>SELECT name FROM users WHERE age &gt; 18;</code>\n\nSQL powers databases like MySQL, PostgreSQL, SQLite, and SQL Server. 💡",
    ]
  },

  /* ── Python ── */
  {
    keywords: ['what is python', 'python programming', 'learn python', 'python language', 'python tutorial'],
    category: 'tech',
    replies: [
      "🐍 <strong>Python</strong> is one of the world's most popular programming languages — and for good reason!\n\n<strong>Why Python?</strong>\n• Clean, readable syntax — easy to learn\n• Huge ecosystem (NumPy, Pandas, TensorFlow, Django)\n• Used in AI/ML, data science, web dev & automation\n• Massive community and job demand\n\nStart with: <code>print(\"Hello, World!\")</code> 😄\n\nPython is the #1 language for data analysts and AI engineers! 🚀",
    ]
  },

  /* ── Coding ── */
  {
    keywords: ['how to learn coding', 'learn programming', 'learn to code', 'start coding', 'programming tips', 'coding tips'],
    category: 'tech',
    replies: [
      "💻 <strong>Astra's roadmap to learn coding:</strong>\n1. <strong>Pick one language</strong> first — Python or JavaScript are great starts\n2. <strong>Learn the basics</strong> — variables, loops, functions, data structures\n3. <strong>Build small projects</strong> — todo app, calculator, quiz game\n4. <strong>Read other people's code</strong> on GitHub\n5. <strong>Solve problems</strong> on LeetCode or HackerRank\n6. <strong>Never stop building</strong> — projects > tutorials\n\nConsistency is everything. 30 minutes a day beats 8 hours on weekends! ⏰",
    ]
  },

  /* ── Artificial Intelligence ── */
  {
    keywords: ['what is ai', 'artificial intelligence', 'what is machine learning', 'machine learning', 'deep learning', 'neural network'],
    category: 'tech',
    replies: [
      "🤖 <strong>Artificial Intelligence (AI)</strong> is the field of building machines that can simulate human intelligence.\n\n<strong>Key branches:</strong>\n• <strong>Machine Learning</strong> — systems that learn from data\n• <strong>Deep Learning</strong> — ML using neural networks\n• <strong>NLP</strong> — AI that understands human language\n• <strong>Computer Vision</strong> — AI that sees and interprets images\n\nAI is transforming every industry — from healthcare to finance to creative arts. The future is intelligent! ✨",
    ]
  },

  /* ── AI & Jobs ── */
  {
    keywords: ['will ai replace humans', 'ai replace jobs', 'future of ai', 'will ai take my job', 'ai and work'],
    category: 'tech',
    replies: [
      "🔮 Great question! Here's the nuanced truth:\n\n<strong>AI will transform jobs</strong> — not simply replace humans. Tasks that are repetitive and rule-based are most at risk. But <strong>human creativity, empathy, leadership, and complex problem-solving</strong> remain uniquely valuable.\n\nThe best strategy? <strong>Work WITH AI, not against it.</strong> Learn AI tools, stay adaptable, and invest in skills that complement machines.\n\nThe most in-demand skill of the future: <strong>Human + AI collaboration.</strong> 🤝",
    ]
  },

  /* ── Data Analyst ── */
  {
    keywords: ['what does a data analyst do', 'data analyst', 'data analysis', 'become a data analyst', 'data analyst skills'],
    category: 'tech',
    replies: [
      "📊 <strong>A Data Analyst</strong> turns raw data into actionable insights. Here's what the role involves:\n\n1. <strong>Collect</strong> data from various sources\n2. <strong>Clean</strong> messy, incomplete data\n3. <strong>Analyze</strong> using SQL, Python, or Excel\n4. <strong>Visualize</strong> with Tableau, Power BI, or Matplotlib\n5. <strong>Communicate</strong> findings to stakeholders\n\n<strong>Top skills:</strong> SQL, Python/R, Excel, data viz, statistics, storytelling\n\nData analysts are in huge demand across every industry! 🚀",
    ]
  },

  /* ── Gym / Muscle ── */
  {
    keywords: ['how to build muscle', 'build muscle', 'gym tips', 'workout tips', 'weightlifting', 'strength training', 'bodybuilding'],
    category: 'health',
    replies: [
      "💪 <strong>Astra's muscle-building formula:</strong>\n\n1. <strong>Progressive Overload</strong> — gradually increase weight/reps\n2. <strong>Protein Intake</strong> — aim for 1.6–2.2g per kg body weight\n3. <strong>Compound Movements</strong> — squats, deadlifts, bench press, rows\n4. <strong>Recovery & Sleep</strong> — muscles grow when you rest, not just train\n5. <strong>Consistency</strong> — 3–4 sessions/week beats sporadic intense sessions\n\n\"You don't grow in the gym — you grow when you recover.\" 🏋️ Sleep and eat well!",
    ]
  },

  /* ── Weight Loss ── */
  {
    keywords: ['how to lose weight', 'weight loss', 'lose fat', 'fat loss', 'diet tips', 'burn calories'],
    category: 'health',
    replies: [
      "⚖️ <strong>Sustainable fat loss — no gimmicks:</strong>\n\n1. <strong>Calorie deficit</strong> — burn more than you consume (start with -300 to -500 cal/day)\n2. <strong>High protein diet</strong> — keeps you full, preserves muscle\n3. <strong>Strength training</strong> — builds muscle, boosts metabolism\n4. <strong>Cardio you enjoy</strong> — walks, cycling, swimming\n5. <strong>Quality sleep</strong> — poor sleep spikes hunger hormones\n6. <strong>Consistency over perfection</strong> — 80% adherence beats 100% for 2 weeks\n\nRemember: <strong>the best diet is the one you can maintain long-term.</strong> 🥗",
    ]
  },

  /* ── Health ── */
  {
    keywords: ['how to stay healthy', 'healthy lifestyle', 'health tips', 'overall health', 'wellness tips'],
    category: 'health',
    replies: [
      "🌱 <strong>Astra's pillars of great health:</strong>\n\n1. 🏋️ <strong>Move daily</strong> — even a 20-min walk counts\n2. 🥗 <strong>Eat whole foods</strong> — more plants, less processed junk\n3. 💧 <strong>Stay hydrated</strong> — 2–3 liters of water per day\n4. 😴 <strong>Sleep 7–8 hours</strong> — it's your body's supercharger\n5. 🧘 <strong>Manage stress</strong> — meditation, journaling, or nature walks\n6. 🚫 <strong>Limit alcohol & ultra-processed foods</strong>\n\nHealth is wealth. Invest in your body — it's the only place you have to live! ✨",
    ]
  },

  /* ── Sleep ── */
  {
    keywords: ['how to sleep better', 'better sleep', 'sleep tips', 'insomnia', 'sleep hygiene', 'cant sleep'],
    category: 'health',
    replies: [
      "😴 <strong>Optimize your sleep with these tips:</strong>\n\n1. <strong>Consistent schedule</strong> — same bedtime and wake time daily\n2. <strong>No screens 1 hour before bed</strong> — blue light disrupts melatonin\n3. <strong>Cool, dark room</strong> — 65–68°F (18–20°C) is ideal\n4. <strong>Avoid caffeine after 2pm</strong>\n5. <strong>Wind-down routine</strong> — reading, light stretching, or meditation\n6. <strong>Limit alcohol</strong> — it fragments sleep quality\n\nQuality sleep = better focus, mood, metabolism & muscle recovery. It's the ultimate biohack! 🌙",
    ]
  },

  /* ── Water ── */
  {
    keywords: ['how much water', 'daily water intake', 'hydration', 'drink water', 'water tips'],
    category: 'health',
    replies: [
      "💧 <strong>Hydration guide:</strong>\n\nMost adults benefit from <strong>2–3 liters (8–12 cups) per day</strong>. Here's how to nail it:\n\n• <strong>Start morning</strong> with a large glass of water\n• Keep a <strong>water bottle visible</strong> at your desk\n• Eat water-rich foods — cucumber, watermelon, oranges\n• Drink more if you <strong>exercise, sweat, or live in heat</strong>\n• Check your urine — <strong>pale yellow = well hydrated</strong> ✅\n\nProper hydration improves focus, energy, skin, and digestion! 🌊",
    ]
  },

  /* ── Meditation ── */
  {
    keywords: ['how to meditate', 'meditation', 'mindfulness', 'meditation tips', 'start meditating'],
    category: 'health',
    replies: [
      "🧘 <strong>How to start meditating (even for beginners):</strong>\n\n1. Find a quiet, comfortable seat\n2. Close your eyes and breathe naturally\n3. <strong>Focus on your breath</strong> — in... and out...\n4. When your mind wanders (it will!), <strong>gently return</strong> to the breath\n5. Start with just <strong>5–10 minutes</strong> daily\n\nApps to help: Calm, Headspace, Insight Timer\n\nBenefits: reduced stress, better focus, improved sleep, and emotional resilience. Even 5 minutes counts! 🌿",
    ]
  },

  /* ── Brain / Memory ── */
  {
    keywords: ['how to improve memory', 'memory tips', 'better memory', 'brain power', 'improve brain', 'sharpen mind'],
    category: 'health',
    replies: [
      "🧠 <strong>Unlock your memory potential:</strong>\n\n1. <strong>Spaced Repetition</strong> — review at increasing intervals (use Anki)\n2. <strong>Active Recall</strong> — test yourself constantly\n3. <strong>Sleep 7–8 hours</strong> — memory consolidates during deep sleep\n4. <strong>Exercise</strong> — increases BDNF (brain fertilizer!)\n5. <strong>Teach what you learn</strong> — the ultimate memory anchor\n6. <strong>Minimize multitasking</strong> — focused attention strengthens memory\n7. <strong>Stay curious</strong> — learning new things grows new neural connections\n\nYour brain is neuroplastic — it can always improve! 🌟",
    ]
  },

  /* ── Confidence ── */
  {
    keywords: ['how to build confidence', 'confidence tips', 'be more confident', 'self confidence', 'build self esteem', 'overcome shyness'],
    category: 'mindset',
    replies: [
      "💪 <strong>Confidence is built, not born:</strong>\n\n1. <strong>Take action first</strong> — confidence follows action, not the other way around\n2. <strong>Do hard things regularly</strong> — courage compounds\n3. <strong>Keep promises to yourself</strong> — builds self-trust\n4. <strong>Posture & body language</strong> — stand tall, make eye contact\n5. <strong>Stop comparing yourself</strong> to others — compare to yesterday's you\n6. <strong>Celebrate small wins</strong> — track your progress\n\n\"You gain strength, courage, and confidence by every experience in which you really stop to look fear in the face.\" — Eleanor Roosevelt 🌟",
    ]
  },

  /* ── Discipline ── */
  {
    keywords: ['how to become disciplined', 'discipline', 'self discipline', 'stay consistent', 'build habits'],
    category: 'mindset',
    replies: [
      "⚔️ <strong>The discipline blueprint:</strong>\n\n1. <strong>Start with tiny habits</strong> — 2-minute rule (James Clear)\n2. <strong>Remove friction</strong> — make good habits easy, bad habits hard\n3. <strong>Anchor to existing routines</strong> — \"After I brush my teeth, I'll read 10 pages\"\n4. <strong>Track your streak</strong> — don't break the chain!\n5. <strong>Identity-based habits</strong> — think \"I am a fit person\" not \"I want to lose weight\"\n6. <strong>Forgive yourself</strong> for slip-ups and restart immediately\n\nDiscipline = freedom. The more disciplined you are, the freer your life becomes. 🚀",
    ]
  },

  /* ── Stoicism ── */
  {
    keywords: ['what is stoicism', 'stoic philosophy', 'stoicism tips', 'marcus aurelius', 'epictetus', 'stoic'],
    category: 'philosophy',
    replies: [
      "📜 <strong>Stoicism</strong> — the ancient philosophy for modern life:\n\n<strong>Core principle:</strong> Focus only on what you can control, accept what you cannot.\n\n<strong>4 Stoic virtues:</strong>\n1. <strong>Wisdom</strong> — knowing what is good\n2. <strong>Courage</strong> — acting rightly despite fear\n3. <strong>Justice</strong> — treating others fairly\n4. <strong>Temperance</strong> — self-control and moderation\n\n<strong>Key thinkers:</strong> Marcus Aurelius, Epictetus, Seneca\n\n\"You have power over your mind — not outside events. Realize this, and you will find strength.\" — Marcus Aurelius 🏛️",
    ]
  },

  /* ── Success ── */
  {
    keywords: ['what is success', 'definition of success', 'how to be successful', 'achieve success', 'path to success'],
    category: 'mindset',
    replies: [
      "🏆 <strong>Success — redefined:</strong>\n\nTrue success is <strong>achieving goals that align with your values and purpose</strong> — not just wealth or status.\n\n<strong>The success equation:</strong>\n• <strong>Clear goals</strong> + daily action\n• <strong>Resilience</strong> — failure is data, not defeat\n• <strong>Continuous learning</strong> — never stop growing\n• <strong>Strong relationships</strong> — your network shapes your trajectory\n• <strong>Patience</strong> — most overnight successes took a decade\n\n\"Success is not final; failure is not fatal: it is the courage to continue that counts.\" — Winston Churchill 💡",
    ]
  },

  /* ── Books ── */
  {
    keywords: ['recommend a book', 'book recommendation', 'best books', 'good books to read', 'books for success', 'reading list'],
    category: 'learning',
    replies: [
      "📚 <strong>Astra's essential reading list:</strong>\n\n1. 📗 <strong>Atomic Habits</strong> — James Clear (habits & systems)\n2. 📘 <strong>The 7 Habits of Highly Effective People</strong> — Covey\n3. 📙 <strong>Deep Work</strong> — Cal Newport (focus & mastery)\n4. 📕 <strong>Thinking, Fast and Slow</strong> — Daniel Kahneman\n5. 📗 <strong>Meditations</strong> — Marcus Aurelius (Stoicism)\n6. 📘 <strong>The Pragmatic Programmer</strong> — for coders\n7. 📙 <strong>Outliers</strong> — Malcolm Gladwell (what drives success)\n\nReading 15 minutes a day = ~15 books per year. Start today! 🌟",
    ]
  },

  /* ── Career ── */
  {
    keywords: ['how to grow career', 'career growth', 'career tips', 'advance my career', 'career advice', 'professional development'],
    category: 'career',
    replies: [
      "📈 <strong>Career growth strategy from Astra:</strong>\n\n1. <strong>Master your craft</strong> — be excellent at your core skill\n2. <strong>Learn adjacent skills</strong> — broaden your T-shaped profile\n3. <strong>Build a portfolio</strong> — projects speak louder than degrees\n4. <strong>Network authentically</strong> — give value before asking for it\n5. <strong>Find a mentor</strong> — borrow 10 years of experience\n6. <strong>Communicate well</strong> — writing and speaking are superpowers\n7. <strong>Stay curious</strong> — the world changes fast; learners win\n\n\"Career capital\" = rare & valuable skills. Build them relentlessly! 🚀",
    ]
  },

  /* ── Business ── */
  {
    keywords: ['how to start a business', 'start a startup', 'entrepreneurship', 'business tips', 'launch a product', 'build a company'],
    category: 'business',
    replies: [
      "🚀 <strong>Astra's startup playbook:</strong>\n\n1. <strong>Solve a real problem</strong> — find a pain point you deeply understand\n2. <strong>Validate first</strong> — talk to 10+ potential customers before building\n3. <strong>Build an MVP</strong> — smallest version that solves the problem\n4. <strong>Get feedback fast</strong> — ship, learn, iterate\n5. <strong>Find your first 10 customers</strong> — before worrying about 1,000\n6. <strong>Watch cash flow</strong> — businesses die from poor finances, not bad ideas\n\n\"The best time to plant a tree was 20 years ago. The second best time is now.\" 🌱 Start small. Start today.",
    ]
  },

  /* ── Money / Saving ── */
  {
    keywords: ['how to save money', 'money tips', 'personal finance', 'financial advice', 'budgeting', 'save money'],
    category: 'finance',
    replies: [
      "💰 <strong>Financial wisdom from Astra:</strong>\n\n<strong>The 50-30-20 Rule:</strong>\n• <strong>50%</strong> — Needs (rent, food, bills)\n• <strong>30%</strong> — Wants (entertainment, dining out)\n• <strong>20%</strong> — Savings & investments\n\n<strong>Pro tips:</strong>\n1. Automate your savings — pay yourself first\n2. Track every expense for 30 days (eye-opening!)\n3. Avoid lifestyle inflation as income grows\n4. Build a 3–6 month emergency fund\n5. Invest early — compound interest is the 8th wonder of the world\n\nWealth is built through consistency, not luck! 📊",
    ]
  },

  /* ── Gym & Fitness (general) ── */
  {
    keywords: ['fitness tips', 'get fit', 'exercise tips', 'stay fit', 'workout routine', 'beginner workout'],
    category: 'health',
    replies: [
      "🏃 <strong>Astra's fitness fundamentals:</strong>\n\n• <strong>Consistency beats intensity</strong> — 3–4 moderate workouts/week\n• <strong>Compound movements</strong> — squats, deadlifts, push-ups, rows\n• <strong>Progressive overload</strong> — keep challenging yourself\n• <strong>Rest days matter</strong> — muscles repair during recovery\n• <strong>Nutrition fuels performance</strong> — protein + complex carbs\n• <strong>Find activities you enjoy</strong> — sustainability is everything\n\nBest workout? The one you'll actually do consistently! 💪",
    ]
  },

  /* ── JavaScript ── */
  {
    keywords: ['what is javascript', 'javascript', 'js tutorial', 'learn js', 'javascript tips'],
    category: 'tech',
    replies: [
      "🌐 <strong>JavaScript</strong> is the programming language of the web!\n\n<strong>What it does:</strong>\n• Makes web pages interactive\n• Runs in every browser (no install needed)\n• Powers front-end (React, Vue) AND back-end (Node.js)\n• Used for mobile apps (React Native) and even AI!\n\n<strong>Why learn it?</strong> It's the #1 most-used language on GitHub and the core skill for full-stack web development.\n\n<code>console.log('Hello, World! 🌍');</code>\n\nIf you learn one language to build for the web — make it JavaScript! 💡",
    ]
  },

  /* ── HTML / CSS ── */
  {
    keywords: ['what is html', 'what is css', 'html css', 'web development', 'learn web dev', 'front end'],
    category: 'tech',
    replies: [
      "🌐 <strong>HTML & CSS — the building blocks of the web:</strong>\n\n• <strong>HTML</strong> (HyperText Markup Language) — the <em>structure</em> of web pages. Think of it as the skeleton.\n• <strong>CSS</strong> (Cascading Style Sheets) — the <em>styling</em>. It makes pages look beautiful.\n• <strong>JavaScript</strong> — adds <em>interactivity</em>.\n\nEvery website you visit is built with these three. Together they form the <strong>frontend trinity</strong> of web development! 🔱\n\nStart with HTML → CSS → JavaScript for a solid foundation. 🚀",
    ]
  },

  /* ── Cloud / AWS ── */
  {
    keywords: ['what is cloud computing', 'cloud computing', 'aws', 'azure', 'google cloud', 'devops'],
    category: 'tech',
    replies: [
      "☁️ <strong>Cloud Computing</strong> means storing, managing, and processing data on remote servers (the \"cloud\") instead of your local computer.\n\n<strong>The big 3 providers:</strong>\n• 🟠 <strong>AWS</strong> (Amazon Web Services) — market leader\n• 🔵 <strong>Azure</strong> (Microsoft) — great for enterprise\n• 🟡 <strong>Google Cloud</strong> — strong in AI/ML\n\n<strong>Key services:</strong> compute, storage, databases, AI, security, networking\n\nCloud skills are among the most in-demand and highest-paid in tech today! 💰",
    ]
  },

  /* ── Cybersecurity ── */
  {
    keywords: ['what is cybersecurity', 'cybersecurity', 'hacking', 'network security', 'stay safe online', 'cyber safety'],
    category: 'tech',
    replies: [
      "🔐 <strong>Cybersecurity</strong> is the practice of protecting systems, networks, and data from digital attacks.\n\n<strong>Online safety tips:</strong>\n1. Use a <strong>password manager</strong> (Bitwarden, 1Password)\n2. Enable <strong>2-factor authentication (2FA)</strong> everywhere\n3. <strong>Never reuse passwords</strong>\n4. Be wary of <strong>phishing emails</strong> — verify before clicking\n5. Keep software and OS <strong>updated</strong>\n6. Use a <strong>VPN</strong> on public Wi-Fi\n\nCybersecurity is one of the <strong>fastest-growing</strong> career fields in tech. 🚀",
    ]
  },

  /* ── Goal Setting ── */
  {
    keywords: ['how to set goals', 'goal setting', 'achieve goals', 'smart goals', 'goal planning'],
    category: 'mindset',
    replies: [
      "🎯 <strong>Goal setting mastery with SMART goals:</strong>\n\n• <strong>S</strong>pecific — clear and well-defined\n• <strong>M</strong>easurable — trackable with numbers\n• <strong>A</strong>chievable — challenging but realistic\n• <strong>R</strong>elevant — aligned with your values\n• <strong>T</strong>ime-bound — has a deadline\n\n<strong>Execution framework:</strong>\n1. Big goal → break into milestones → break into weekly actions\n2. Review progress weekly\n3. Celebrate milestones to maintain momentum\n\n\"A goal without a plan is just a wish.\" — Antoine de Saint-Exupéry 🌟",
    ]
  },

  /* ── Leadership ── */
  {
    keywords: ['how to be a good leader', 'leadership', 'leadership tips', 'lead a team', 'leadership skills'],
    category: 'career',
    replies: [
      "👑 <strong>Great leaders share these traits:</strong>\n\n1. <strong>Communicate clearly</strong> — clarity is kindness\n2. <strong>Listen actively</strong> — understand before you respond\n3. <strong>Lead by example</strong> — model the behavior you expect\n4. <strong>Empower others</strong> — great leaders build more leaders\n5. <strong>Stay calm under pressure</strong> — your energy is contagious\n6. <strong>Own mistakes</strong> — accountability builds trust\n7. <strong>Invest in people</strong> — develop your team relentlessly\n\n\"Leadership is not about being in charge. It's about taking care of those in your charge.\" — Simon Sinek 🚀",
    ]
  },

  /* ── Creativity ── */
  {
    keywords: ['how to be more creative', 'creativity tips', 'boost creativity', 'creative thinking', 'innovation'],
    category: 'mindset',
    replies: [
      "🎨 <strong>Supercharge your creativity:</strong>\n\n1. <strong>Consume widely</strong> — read, travel, explore other fields\n2. <strong>Combine ideas</strong> — creativity is connecting dots others miss\n3. <strong>Embrace boredom</strong> — great ideas emerge when you're not distracted\n4. <strong>Keep a journal</strong> — capture every idea, no matter how wild\n5. <strong>Create daily</strong> — creativity is a muscle, not a lightning bolt\n6. <strong>Collaborate</strong> — other minds spark new perspectives\n7. <strong>Remove judgment</strong> — brainstorm freely, edit later\n\n\"Creativity is intelligence having fun.\" — Albert Einstein ✨",
    ]
  },

  /* ── Stress Management ── */
  {
    keywords: ['how to manage stress', 'stress relief', 'reduce stress', 'overcome anxiety', 'calm down', 'stress tips', 'overwhelmed'],
    category: 'health',
    replies: [
      "🧘 <strong>Astra's stress management toolkit:</strong>\n\n<strong>Immediate relief:</strong>\n• <strong>Box breathing</strong> — inhale 4s, hold 4s, exhale 4s, hold 4s\n• 5-minute walk outside\n• Progressive muscle relaxation\n\n<strong>Long-term strategies:</strong>\n1. <strong>Regular exercise</strong> — nature's best antidepressant\n2. <strong>Journaling</strong> — process emotions on paper\n3. <strong>Limit news & social media</strong> — protect your mental diet\n4. <strong>Strong social connections</strong> — talk to people you trust\n5. <strong>Sleep consistently</strong> — exhaustion amplifies stress\n\nRemember: <strong>you can't pour from an empty cup.</strong> Rest is productive! 💙",
    ]
  },

  /* ── Networking ── */
  {
    keywords: ['how to network', 'networking tips', 'build connections', 'professional network', 'linkedin tips'],
    category: 'career',
    replies: [
      "🤝 <strong>Networking done right:</strong>\n\n1. <strong>Give before you take</strong> — share value, ask questions, be curious\n2. <strong>Be genuine</strong> — people remember authenticity\n3. <strong>Follow up</strong> — within 24 hours of meeting someone\n4. <strong>Online presence</strong> — LinkedIn, Twitter/X, GitHub\n5. <strong>Attend events</strong> — meetups, conferences, online communities\n6. <strong>Be consistent</strong> — invest in relationships over time\n\nYour network is your net worth — but only if built on genuine connections, not transactions! 🌐",
    ]
  },

  /* ── Gratitude ── */
  {
    keywords: ['gratitude', 'be grateful', 'thankful', 'how to be happy', 'happiness', 'positive mindset'],
    category: 'mindset',
    replies: [
      "🙏 <strong>The power of gratitude:</strong>\n\nStudies show that gratitude practice rewires your brain toward positivity, resilience, and well-being.\n\n<strong>3-minute daily practice:</strong>\n1. Write <strong>3 things you're grateful for</strong> each morning\n2. <strong>Why</strong> are you grateful for them? (depth matters)\n3. <strong>Express gratitude</strong> to one person weekly\n\n\"Gratitude turns what we have into enough, and more. It turns denial into acceptance, chaos into order, confusion into clarity.\" — Melody Beattie 🌟\n\nHappiness is not found — it's practiced. ✨",
    ]
  },

  /* ── Journaling ── */
  {
    keywords: ['how to start journaling', 'journaling', 'journal tips', 'daily journal', 'writing tips'],
    category: 'mindset',
    replies: [
      "📓 <strong>Start journaling today — here's how:</strong>\n\n<strong>Why journal?</strong> Reduces stress, improves clarity, tracks growth, sparks creativity, and processes emotions.\n\n<strong>Simple formats to try:</strong>\n• <strong>Morning Pages</strong> — 3 pages of stream-of-consciousness writing\n• <strong>Gratitude Journal</strong> — 3 things you're grateful for + why\n• <strong>Evening Reflection</strong> — What went well? What would I change?\n• <strong>5-Year Journal</strong> — one line a day\n\nYou don't need perfect sentences. Just start writing honestly. Your future self will thank you! 🌟",
    ]
  },

  /* ── Goodbye / Farewell ── */
  {
    keywords: ['bye', 'goodbye', 'see you', 'take care', 'later', 'farewell', 'thanks', 'thank you'],
    category: 'farewell',
    replies: [
      "Goodbye! 👋 It was great chatting with you. Come back anytime — Astra is always here to help! 🌟",
      "Take care! 🚀 Remember: small steps every day lead to extraordinary results. See you soon!",
      "You're welcome! 😊 Feel free to ask anything anytime. Until next time — stay curious, stay disciplined! ✨",
    ]
  },

  /* ── Easter egg: Joke ── */
  {
    keywords: ['tell me a joke', 'joke', 'make me laugh', 'funny'],
    category: 'fun',
    replies: [
      "😄 Why do programmers prefer dark mode?\n\nBecause <strong>light attracts bugs!</strong> 🐛",
      "😂 A SQL query walks into a bar, walks up to two tables, and asks...\n\n<strong>\"Can I JOIN you?\"</strong> 🍻",
      "🤖 Why don't scientists trust atoms?\n\nBecause they <strong>make up everything!</strong> 😂",
    ]
  },

  /* ── Default fallback (kept last — matched by empty keywords) ── */
  {
    keywords: [],
    category: 'fallback',
    replies: [
      "That's an interesting question! 🤔 I'm still growing my knowledge base. Try asking me about <strong>productivity</strong>, <strong>coding</strong>, <strong>health</strong>, <strong>motivation</strong>, or <strong>AI</strong>!",
      "I'm not sure I caught that — could you rephrase? 😊 I'm great at topics like <strong>technology</strong>, <strong>career</strong>, <strong>fitness</strong>, and <strong>mindset</strong>.",
      "Hmm, that one's a bit outside my current knowledge! 🌱 Ask me about <strong>Python</strong>, <strong>SQL</strong>, <strong>study tips</strong>, <strong>time management</strong>, or <strong>building habits</strong>!",
    ]
  }
];


/* ──────────────────────────────────────────────
   2.  SUGGESTION CHIPS shown on welcome card
   ────────────────────────────────────────────── */
const SUGGESTIONS = [
  '💬 Say hello',
  '🐍 What is Python?',
  '🎯 Motivate me!',
  '😴 Better sleep tips',
  '💰 How to save money',
  '🤖 What is AI?',
];


/* ──────────────────────────────────────────────
   3.  DOM REFERENCES
   ────────────────────────────────────────────── */
const chatContainer  = document.getElementById('chatContainer');
const userInput      = document.getElementById('userInput');
const sendBtn        = document.getElementById('sendBtn');
const clearBtn       = document.getElementById('clearBtn');
const typingIndicator = document.getElementById('typingIndicator');


/* ──────────────────────────────────────────────
   4.  UTILITY HELPERS
   ────────────────────────────────────────────── */

/** Format time as HH:MM AM/PM */
function formatTime(date = new Date()) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

/** Pick a random item from an array */
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/** Smooth-scroll chat to bottom */
function scrollToBottom() {
  chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: 'smooth' });
}

/** Escape HTML to prevent injection */
function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/** Auto-grow textarea height */
function autoGrow(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 160) + 'px';
}


/* ──────────────────────────────────────────────
   5.  MESSAGE RENDERING
   ────────────────────────────────────────────── */

/**
 * Append a message bubble to the chat.
 * @param {'user'|'bot'} role
 * @param {string} html — safe HTML string
 */
function appendMessage(role, html) {
  const isUser = role === 'user';
  const time = formatTime();

  const row = document.createElement('div');
  row.className = `message-row ${isUser ? 'user' : 'bot'}`;

  // Avatar
  const avatar = document.createElement('div');
  avatar.className = `msg-avatar ${isUser ? 'user-av' : 'bot-av'}`;

  if (isUser) {
    avatar.textContent = 'ME';
  } else {
    // Astra SVG avatar
    avatar.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="11" stroke="url(#av1)" stroke-width="1.5"/>
        <circle cx="12" cy="12" r="4" fill="url(#av2)"/>
        <defs>
          <linearGradient id="av1" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
            <stop stop-color="#60a5fa"/><stop offset="1" stop-color="#818cf8"/>
          </linearGradient>
          <radialGradient id="av2" cx="50%" cy="50%" r="50%">
            <stop stop-color="#60a5fa"/><stop offset="1" stop-color="#818cf8"/>
          </radialGradient>
        </defs>
      </svg>`;
  }

  // Content wrapper
  const content = document.createElement('div');
  content.className = 'msg-content';

  // Sender label
  const sender = document.createElement('div');
  sender.className = 'msg-sender';
  sender.textContent = isUser ? 'You' : 'Astra';

  // Bubble
  const bubble = document.createElement('div');
  bubble.className = `bubble ${isUser ? 'user-bubble' : 'bot-bubble'}`;
  bubble.innerHTML = html;

  // Timestamp
  const timestamp = document.createElement('div');
  timestamp.className = 'msg-time';
  timestamp.textContent = time;

  content.appendChild(sender);
  content.appendChild(bubble);
  content.appendChild(timestamp);

  row.appendChild(avatar);
  row.appendChild(content);

  chatContainer.appendChild(row);
  scrollToBottom();
  return bubble;
}


/* ──────────────────────────────────────────────
   6.  AI RESPONSE ENGINE
   ────────────────────────────────────────────── */

/**
 * Find the best matching knowledge-base entry.
 * @param {string} input — normalized lowercase user input
 * @returns {object} matched entry
 */
function findResponse(input) {
  // Try each entry (skip last "fallback" with empty keywords)
  for (const entry of KNOWLEDGE_BASE.slice(0, -1)) {
    for (const kw of entry.keywords) {
      if (input.includes(kw)) return entry;
    }
  }
  // Return fallback
  return KNOWLEDGE_BASE[KNOWLEDGE_BASE.length - 1];
}

/**
 * Process user message and show Astra's reply with typing delay.
 * @param {string} rawText
 */
function processMessage(rawText) {
  const trimmed = rawText.trim();
  if (!trimmed) return;

  // Render user bubble (escape user input)
  const safeHtml = escapeHtml(trimmed).replace(/\n/g, '<br>');
  appendMessage('user', safeHtml);

  // Reset input
  userInput.value = '';
  userInput.style.height = 'auto';
  sendBtn.disabled = true;

  // Show typing indicator
  typingIndicator.classList.add('visible');
  scrollToBottom();

  // Simulate thinking delay (800 – 1500ms)
  const delay = 800 + Math.random() * 700;

  setTimeout(() => {
    typingIndicator.classList.remove('visible');

    // Find and display response
    const entry = findResponse(trimmed.toLowerCase());
    const reply = pick(entry.replies);
    appendMessage('bot', reply);

    sendBtn.disabled = false;
    userInput.focus();
  }, delay);
}


/* ──────────────────────────────────────────────
   7.  WELCOME SCREEN
   ────────────────────────────────────────────── */
function renderWelcome() {
  const card = document.createElement('div');
  card.className = 'welcome-card';
  card.id = 'welcomeCard';

  const chipsHtml = SUGGESTIONS
    .map(s => `<button class="chip">${s}</button>`)
    .join('');

  card.innerHTML = `
    <svg class="welcome-icon" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="19" stroke="url(#wl1)" stroke-width="2"/>
      <circle cx="20" cy="20" r="8" fill="url(#wl2)"/>
      <line x1="20" y1="1" x2="20" y2="11" stroke="url(#wl1)" stroke-width="2" stroke-linecap="round"/>
      <line x1="20" y1="29" x2="20" y2="39" stroke="url(#wl1)" stroke-width="2" stroke-linecap="round"/>
      <line x1="1" y1="20" x2="11" y2="20" stroke="url(#wl1)" stroke-width="2" stroke-linecap="round"/>
      <line x1="29" y1="20" x2="39" y2="20" stroke="url(#wl1)" stroke-width="2" stroke-linecap="round"/>
      <defs>
        <linearGradient id="wl1" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stop-color="#60a5fa"/><stop offset="1" stop-color="#818cf8"/>
        </linearGradient>
        <radialGradient id="wl2" cx="50%" cy="50%" r="50%">
          <stop stop-color="#60a5fa"/><stop offset="1" stop-color="#818cf8"/>
        </radialGradient>
      </defs>
    </svg>
    <h2 class="welcome-title">Hi, I'm <span>Astra</span> ✨</h2>
    <p class="welcome-sub">Your smart digital companion — ready to answer questions about technology, health, productivity, coding, and motivation. Ask me anything!</p>
    <div class="suggestion-chips">${chipsHtml}</div>
  `;

  chatContainer.appendChild(card);

  // Chip click — strip emoji prefix, send as query
  card.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const label = chip.textContent.replace(/^\S+\s/, '').trim(); // remove leading emoji
      card.remove();
      processMessage(label);
    });
  });
}


/* ──────────────────────────────────────────────
   8.  CLEAR CHAT
   ────────────────────────────────────────────── */
function clearChat() {
  // Fade out
  chatContainer.style.opacity = '0';
  chatContainer.style.transition = 'opacity .25s ease';

  setTimeout(() => {
    chatContainer.innerHTML = '';
    chatContainer.style.opacity = '1';
    renderWelcome();
  }, 250);
}


/* ──────────────────────────────────────────────
   9.  EVENT LISTENERS
   ────────────────────────────────────────────── */

// Send on button click
sendBtn.addEventListener('click', () => {
  processMessage(userInput.value);
});

// Send on Enter (but not Shift+Enter)
userInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    processMessage(userInput.value);
  }
});

// Auto-grow textarea
userInput.addEventListener('input', () => {
  autoGrow(userInput);
  sendBtn.disabled = userInput.value.trim().length === 0;
});

// Clear chat
clearBtn.addEventListener('click', clearChat);

// Initial send button state
sendBtn.disabled = true;


/* ──────────────────────────────────────────────
   10.  INIT
   ────────────────────────────────────────────── */
(function init() {
  renderWelcome();

  // Show first bot greeting after a short delay
  setTimeout(() => {
    appendMessage('bot', "Hello! 👋 I'm <strong>Astra</strong>, your AI companion. Type a question or click one of the suggestions above to get started!");
  }, 600);

  userInput.focus();
})();
