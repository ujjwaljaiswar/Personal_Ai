# 🌟 Astra AI — Complete Reference Guide

> **Your Smart Digital Companion** · No API · No Backend · Runs 100% in the Browser


https://3000-ib9iya3v5ts4gq39g712b-8f57ffe2.sandbox.novita.ai/

---

## 📋 Table of Contents

1. [Project Overview](#1-project-overview)
2. [File Structure](#2-file-structure)
3. [How to Open & Run](#3-how-to-open--run)
4. [How the Chat Works — Step by Step](#4-how-the-chat-works--step-by-step)
5. [Complete Prompt Guide — What to Type](#5-complete-prompt-guide--what-to-type)
   - [Greetings](#-greetings)
   - [About Astra](#-about-astra)
   - [Help & Capabilities](#-help--capabilities)
   - [Motivation & Inspiration](#-motivation--inspiration)
   - [Quotes](#-quotes)
   - [Productivity](#-productivity)
   - [Time Management](#-time-management)
   - [Focus & Concentration](#-focus--concentration)
   - [Study Tips](#-study-tips)
   - [Learning Faster](#-learning-faster)
   - [Technology — SQL](#-technology--sql)
   - [Technology — Python](#-technology--python)
   - [Technology — JavaScript](#-technology--javascript)
   - [Technology — HTML & CSS](#-technology--html--css)
   - [Technology — AI & Machine Learning](#-technology--ai--machine-learning)
   - [Technology — AI & Jobs](#-technology--ai--jobs)
   - [Technology — Data Analyst](#-technology--data-analyst)
   - [Technology — Coding](#-technology--coding)
   - [Technology — Cloud Computing](#-technology--cloud-computing)
   - [Technology — Cybersecurity](#-technology--cybersecurity)
   - [Health — Gym & Muscle Building](#-health--gym--muscle-building)
   - [Health — Weight Loss](#-health--weight-loss)
   - [Health — General Health](#-health--general-health)
   - [Health — Sleep](#-health--sleep)
   - [Health — Hydration](#-health--hydration)
   - [Health — Meditation](#-health--meditation)
   - [Health — Memory & Brain](#-health--memory--brain)
   - [Health — Fitness](#-health--fitness)
   - [Health — Stress Management](#-health--stress-management)
   - [Mindset — Confidence](#-mindset--confidence)
   - [Mindset — Discipline](#-mindset--discipline)
   - [Mindset — Goal Setting](#-mindset--goal-setting)
   - [Mindset — Creativity](#-mindset--creativity)
   - [Mindset — Gratitude & Happiness](#-mindset--gratitude--happiness)
   - [Mindset — Journaling](#-mindset--journaling)
   - [Philosophy — Stoicism](#-philosophy--stoicism)
   - [Mindset — Success](#-mindset--success)
   - [Learning — Books](#-learning--books)
   - [Career — Growth](#-career--growth)
   - [Career — Leadership](#-career--leadership)
   - [Career — Networking](#-career--networking)
   - [Business](#-business)
   - [Finance — Saving Money](#-finance--saving-money)
   - [Fun — Jokes](#-fun--jokes)
   - [Farewell](#-farewell)
   - [Default / Fallback](#-default--fallback)
6. [UI Features Explained](#6-ui-features-explained)
7. [How the AI Engine Works (Technical Deep Dive)](#7-how-the-ai-engine-works-technical-deep-dive)
8. [How Each File Works](#8-how-each-file-works)
9. [Design System](#9-design-system)
10. [How to Add Your Own Responses](#10-how-to-add-your-own-responses)
11. [Keyboard Shortcuts](#11-keyboard-shortcuts)
12. [Tech Stack & Dependencies](#12-tech-stack--dependencies)

---

## 1. Project Overview

**Astra AI** is a fully client-side conversational AI assistant website. It looks and feels like a real chatbot (ChatGPT-inspired dark UI) but uses a **rule-based keyword matching engine** instead of any external API.

| Property | Value |
|---|---|
| **Name** | Astra AI |
| **Tagline** | Your Smart Digital Companion |
| **Backend** | None — 100% browser-based |
| **External APIs** | None |
| **Total Knowledge Entries** | 43 categories (140+ keyword triggers) |
| **Response Variants** | Multiple random replies per topic |
| **Tech** | Pure HTML + CSS + Vanilla JavaScript |

---

## 2. File Structure

```
webapp/
│
├── index.html          ← Page layout, header, chat UI, input bar
├── style.css           ← All visual styling (dark mode, bubbles, animations)
├── script.js           ← AI engine, knowledge base, all chat logic
├── ecosystem.config.cjs ← PM2 server config (for sandbox/server use)
├── .gitignore          ← Git ignore rules
└── README.md           ← This file
```

---

## 3. How to Open & Run

### Option A — Open directly in browser (simplest)
```
1. Download or clone the project folder
2. Double-click  index.html
3. It opens in your browser — no server needed!
```

### Option B — Run with a local server (recommended)
```bash
# Using Python (built-in on Mac/Linux)
cd webapp
python3 -m http.server 3000
# Then open: http://localhost:3000

# Using Node.js serve
npx serve . -p 3000
# Then open: http://localhost:3000
```

### Option C — Using PM2 (sandbox / production)
```bash
cd webapp
pm2 start ecosystem.config.cjs
# Access at: http://localhost:3000
```

---

## 4. How the Chat Works — Step by Step

Here is the exact flow from when you type a message to when Astra replies:

```
┌─────────────────────────────────────────────────────────────┐
│  STEP 1 — You type a message and press Enter or click Send  │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────────┐
│  STEP 2 — processMessage() is called                        │
│  • Trims whitespace from your text                          │
│  • Escapes HTML characters (security — prevents injection)  │
│  • Renders YOUR message bubble on the right side            │
│  • Clears the input box                                     │
│  • Disables the Send button temporarily                     │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────────┐
│  STEP 3 — Typing indicator appears                          │
│  • "Astra is typing..." with 3 bouncing animated dots       │
│  • Simulates realistic AI response delay                    │
│  • Random delay between 800ms and 1,500ms                   │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────────┐
│  STEP 4 — findResponse() scans the Knowledge Base           │
│  • Converts your text to LOWERCASE                          │
│  • Loops through all 43 entries in KNOWLEDGE_BASE array     │
│  • For each entry, checks if your text INCLUDES any keyword │
│  • First match wins — returns that entry                    │
│  • If NOTHING matches → returns the fallback entry          │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────────┐
│  STEP 5 — Random reply is selected                          │
│  • pick() randomly selects one reply from the entry's       │
│    replies[] array                                          │
│  • This gives variety — same question can get diff answers  │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────────┐
│  STEP 6 — Astra's reply is rendered                         │
│  • Typing indicator hides                                   │
│  • appendMessage('bot', reply) creates the left-side bubble │
│  • Timestamp is added automatically                         │
│  • Chat scrolls smoothly to the bottom                      │
│  • Send button is re-enabled                                │
└─────────────────────────────────────────────────────────────┘
```

---

## 5. Complete Prompt Guide — What to Type

> **How keyword matching works:**
> You do NOT need to type the exact phrase. Astra checks if your message **contains** the keyword anywhere.
> Example: typing `"I want to learn about Python programming"` matches the keyword `"python"` ✅

---

### 💬 Greetings

**Trigger keywords:** `hello` · `hi` · `hey` · `hiya` · `howdy` · `good morning` · `good afternoon` · `good evening` · `good night` · `sup` · `what's up` · `greetings`

**Example prompts you can type:**
```
hello
hi there
hey Astra
good morning
good evening!
what's up?
greetings
```

**What Astra says:** A warm welcome message introducing herself and inviting you to ask anything.

---

### 🤖 About Astra

**Trigger keywords:** `who are you` · `what are you` · `your name` · `about you` · `introduce yourself` · `tell me about yourself` · `what is astra`

**Example prompts:**
```
who are you?
what is your name?
tell me about yourself
introduce yourself
what are you exactly?
what is Astra?
```

**What Astra says:** Explains she is a smart rule-based AI assistant designed for learning, knowledge, and productivity.

---

### ❓ Help & Capabilities

**Trigger keywords:** `help` · `what can you do` · `capabilities` · `features` · `how can you help` · `commands`

**Example prompts:**
```
help
what can you do?
show me your features
how can you help me?
what are your capabilities?
```

**What Astra says:** A full menu of topics she can help with — technology, productivity, health, motivation, career, and business.

---

### 🔥 Motivation & Inspiration

**Trigger keywords:** `motivate me` · `motivation` · `inspire me` · `inspiration` · `i feel unmotivated` · `i'm feeling lazy` · `push me` · `encourage me`

**Example prompts:**
```
motivate me
I need motivation
inspire me please
I feel unmotivated today
I'm feeling lazy
push me
encourage me
give me motivation
```

**What Astra says:** One of 3 randomly selected motivational messages about progress, discipline, and building momentum.

---

### 📖 Quotes

**Trigger keywords:** `give me a quote` · `quote` · `inspirational quote` · `wise words` · `famous quote`

**Example prompts:**
```
give me a quote
inspirational quote
tell me a wise saying
famous quote
wise words
share a quote
```

**What Astra says:** One of 5 randomly chosen famous quotes from Aristotle, Confucius, Mark Twain, Earl Nightingale, or Tim Notke.

---

### 🎯 Productivity

**Trigger keywords:** `how to stay productive` · `productivity` · `be more productive` · `productive tips` · `increase productivity`

**Example prompts:**
```
how to stay productive?
productivity tips
help me be more productive
increase my productivity
productive habits
give me productive tips
```

**What Astra says:** A 5-step productivity system — priority tasks, distraction blocking, Pomodoro sprints, breaks, and daily review.

---

### ⏰ Time Management

**Trigger keywords:** `how to manage time` · `time management` · `better use of time` · `wasting time` · `schedule`

**Example prompts:**
```
how to manage time?
time management tips
I keep wasting time
better use of time
help me with my schedule
how do I manage my time better?
```

**What Astra says:** A 4-step system — plan the night before, Eisenhower Matrix, time-blocking, and saying no to low-value tasks.

---

### 🎯 Focus & Concentration

**Trigger keywords:** `how to focus` · `improve focus` · `concentration` · `cant focus` · `can't concentrate` · `distraction`

**Example prompts:**
```
how to focus?
improve my focus
I can't concentrate
concentration tips
too many distractions
can't focus on work
how to improve focus?
```

**What Astra says:** A focus toolkit — single-tasking, phone removal, Pomodoro, white noise, and "eat the frog" method.

---

### 📚 Study Tips

**Trigger keywords:** `how to study better` · `study tips` · `study techniques` · `study more effectively` · `exam tips`

**Example prompts:**
```
how to study better?
study tips
study techniques that work
how to study more effectively?
exam tips
help me study
```

**What Astra says:** Top 5 science-backed study methods — Spaced Repetition, Active Recall, Feynman Technique, Pomodoro, and sleep.

---

### 🚀 Learning Faster

**Trigger keywords:** `how to learn faster` · `learn quickly` · `speed learning` · `accelerated learning` · `fast learning`

**Example prompts:**
```
how to learn faster?
learn quickly
speed learning techniques
accelerated learning
fast learning methods
how can I learn things fast?
```

**What Astra says:** A science-backed formula — active recall, interleaving, the Feynman method, deliberate practice, and sleep.

---

### 🗄️ Technology — SQL

**Trigger keywords:** `what is sql` · `sql` · `database query` · `select query` · `sql tutorial` · `structured query language`

**Example prompts:**
```
what is SQL?
SQL tutorial
how do I write a database query?
what is structured query language?
SELECT query help
explain SQL to me
teach me SQL
```

**What Astra says:** A full SQL explanation with the 5 core commands (SELECT, INSERT, UPDATE, DELETE, JOIN) and a real example query.

---

### 🐍 Technology — Python

**Trigger keywords:** `what is python` · `python programming` · `learn python` · `python language` · `python tutorial`

**Example prompts:**
```
what is Python?
Python programming
learn Python
Python tutorial
Python language
tell me about Python
```

**What Astra says:** Why Python is popular, its ecosystem (NumPy, Pandas, TensorFlow), use cases, and a Hello World example.

---

### 🌐 Technology — JavaScript

**Trigger keywords:** `what is javascript` · `javascript` · `js tutorial` · `learn js` · `javascript tips`

**Example prompts:**
```
what is JavaScript?
JavaScript tutorial
learn JS
JS tips
explain JavaScript
how does JavaScript work?
```

**What Astra says:** JavaScript's role on the web, front-end and back-end use cases, and why it's the #1 language on GitHub.

---

### 🌐 Technology — HTML & CSS

**Trigger keywords:** `what is html` · `what is css` · `html css` · `web development` · `learn web dev` · `front end`

**Example prompts:**
```
what is HTML?
what is CSS?
HTML and CSS explained
web development basics
learn web dev
front end development
how does a website work?
```

**What Astra says:** The "frontend trinity" — HTML (structure), CSS (styling), JavaScript (interactivity) and how they work together.

---

### 🤖 Technology — AI & Machine Learning

**Trigger keywords:** `what is ai` · `artificial intelligence` · `what is machine learning` · `machine learning` · `deep learning` · `neural network`

**Example prompts:**
```
what is AI?
artificial intelligence explained
what is machine learning?
deep learning
neural network
explain AI to me
what is AI in simple terms?
```

**What Astra says:** Definition of AI and its four key branches — Machine Learning, Deep Learning, NLP, and Computer Vision.

---

### 🔮 Technology — AI & Jobs

**Trigger keywords:** `will ai replace humans` · `ai replace jobs` · `future of ai` · `will ai take my job` · `ai and work`

**Example prompts:**
```
will AI replace humans?
will AI take my job?
future of AI
AI replace jobs
AI and work
is AI dangerous for employment?
```

**What Astra says:** A nuanced view — AI transforms jobs but human creativity, empathy, and judgment remain valuable. Key advice: work WITH AI.

---

### 📊 Technology — Data Analyst

**Trigger keywords:** `what does a data analyst do` · `data analyst` · `data analysis` · `become a data analyst` · `data analyst skills`

**Example prompts:**
```
what does a data analyst do?
data analyst career
data analysis explained
how to become a data analyst?
data analyst skills
what is data analysis?
```

**What Astra says:** The 5-step data analyst workflow (collect → clean → analyze → visualize → communicate) and top skills needed.

---

### 💻 Technology — Coding

**Trigger keywords:** `how to learn coding` · `learn programming` · `learn to code` · `start coding` · `programming tips` · `coding tips`

**Example prompts:**
```
how to learn coding?
learn programming
learn to code
start coding
programming tips
coding tips for beginners
how do I start coding?
```

**What Astra says:** A 6-step coding roadmap — pick one language, learn basics, build projects, read code, solve problems, never stop building.

---

### ☁️ Technology — Cloud Computing

**Trigger keywords:** `what is cloud computing` · `cloud computing` · `aws` · `azure` · `google cloud` · `devops`

**Example prompts:**
```
what is cloud computing?
explain AWS
Azure vs Google Cloud
cloud computing basics
DevOps explained
what is the cloud?
```

**What Astra says:** Cloud computing explained + comparison of the big 3 providers (AWS, Azure, Google Cloud) and key cloud services.

---

### 🔐 Technology — Cybersecurity

**Trigger keywords:** `what is cybersecurity` · `cybersecurity` · `hacking` · `network security` · `stay safe online` · `cyber safety`

**Example prompts:**
```
what is cybersecurity?
cybersecurity basics
hacking explained
network security
how to stay safe online?
cyber safety tips
how do hackers work?
```

**What Astra says:** Definition of cybersecurity + 6 practical online safety tips covering passwords, 2FA, phishing, and VPNs.

---

### 💪 Health — Gym & Muscle Building

**Trigger keywords:** `how to build muscle` · `build muscle` · `gym tips` · `workout tips` · `weightlifting` · `strength training` · `bodybuilding`

**Example prompts:**
```
how to build muscle?
gym tips
workout tips for beginners
weightlifting advice
strength training guide
bodybuilding tips
build muscle fast
```

**What Astra says:** The muscle-building formula — progressive overload, protein intake (1.6–2.2g/kg), compound movements, recovery, and consistency.

---

### ⚖️ Health — Weight Loss

**Trigger keywords:** `how to lose weight` · `weight loss` · `lose fat` · `fat loss` · `diet tips` · `burn calories`

**Example prompts:**
```
how to lose weight?
weight loss tips
how to lose fat?
fat loss strategy
diet tips
how to burn calories?
sustainable weight loss
```

**What Astra says:** Sustainable fat loss — calorie deficit, high protein, strength training, enjoyable cardio, sleep, and long-term consistency.

---

### 🌱 Health — General Health

**Trigger keywords:** `how to stay healthy` · `healthy lifestyle` · `health tips` · `overall health` · `wellness tips`

**Example prompts:**
```
how to stay healthy?
healthy lifestyle tips
health tips
overall wellness
wellness advice
how to live healthier?
healthy living
```

**What Astra says:** The 6 pillars of great health — movement, whole foods, hydration, sleep, stress management, and limiting alcohol.

---

### 😴 Health — Sleep

**Trigger keywords:** `how to sleep better` · `better sleep` · `sleep tips` · `insomnia` · `sleep hygiene` · `cant sleep`

**Example prompts:**
```
how to sleep better?
better sleep tips
sleep hygiene
I have insomnia
can't sleep at night
sleep tips
how to fix my sleep?
```

**What Astra says:** 6 sleep optimization tips — consistent schedule, no screens before bed, cool dark room, no caffeine after 2pm, wind-down routine.

---

### 💧 Health — Hydration

**Trigger keywords:** `how much water` · `daily water intake` · `hydration` · `drink water` · `water tips`

**Example prompts:**
```
how much water should I drink?
daily water intake
hydration tips
how to drink more water?
water tips
am I drinking enough water?
```

**What Astra says:** The 2–3 litre/day recommendation with 5 practical tips to stay consistently hydrated throughout the day.

---

### 🧘 Health — Meditation

**Trigger keywords:** `how to meditate` · `meditation` · `mindfulness` · `meditation tips` · `start meditating`

**Example prompts:**
```
how to meditate?
meditation for beginners
mindfulness practice
meditation tips
how to start meditating?
guide me through meditation
```

**What Astra says:** A 5-step beginner meditation guide — posture, natural breathing, breath focus, returning attention, starting with 5–10 min daily.

---

### 🧠 Health — Memory & Brain

**Trigger keywords:** `how to improve memory` · `memory tips` · `better memory` · `brain power` · `improve brain` · `sharpen mind`

**Example prompts:**
```
how to improve memory?
memory tips
brain power techniques
improve my brain
sharpen my mind
better memory strategies
how to remember more?
```

**What Astra says:** 7 memory-boosting techniques — spaced repetition, active recall, sleep, exercise (BDNF), teaching, focus, and staying curious.

---

### 🏃 Health — Fitness

**Trigger keywords:** `fitness tips` · `get fit` · `exercise tips` · `stay fit` · `workout routine` · `beginner workout`

**Example prompts:**
```
fitness tips
how to get fit?
exercise tips
stay fit
beginner workout routine
how to start exercising?
workout advice
```

**What Astra says:** Core fitness fundamentals — consistency, compound movements, progressive overload, rest days, nutrition, and enjoyable activities.

---

### 🧘 Health — Stress Management

**Trigger keywords:** `how to manage stress` · `stress relief` · `reduce stress` · `overcome anxiety` · `calm down` · `stress tips` · `overwhelmed`

**Example prompts:**
```
how to manage stress?
stress relief techniques
reduce stress
overcome anxiety
I feel overwhelmed
calm down tips
how to deal with stress?
stress management strategies
```

**What Astra says:** Immediate relief (box breathing, walks) + long-term strategies (exercise, journaling, limiting news, social connections, sleep).

---

### 💪 Mindset — Confidence

**Trigger keywords:** `how to build confidence` · `confidence tips` · `be more confident` · `self confidence` · `build self esteem` · `overcome shyness`

**Example prompts:**
```
how to build confidence?
confidence tips
be more confident
self confidence advice
build self esteem
how to overcome shyness?
I lack confidence
```

**What Astra says:** 6-step confidence blueprint — action first, do hard things, keep promises to yourself, body language, stop comparing, celebrate wins.

---

### ⚔️ Mindset — Discipline

**Trigger keywords:** `how to become disciplined` · `discipline` · `self discipline` · `stay consistent` · `build habits`

**Example prompts:**
```
how to become disciplined?
discipline tips
self discipline strategies
stay consistent
how to build habits?
I have no discipline
build good habits
```

**What Astra says:** The discipline blueprint — tiny habits, remove friction, habit anchoring, streak tracking, identity-based habits, and self-forgiveness.

---

### 🎯 Mindset — Goal Setting

**Trigger keywords:** `how to set goals` · `goal setting` · `achieve goals` · `smart goals` · `goal planning`

**Example prompts:**
```
how to set goals?
goal setting strategies
how to achieve my goals?
SMART goals explained
goal planning tips
help me set goals
```

**What Astra says:** The SMART goal framework (Specific, Measurable, Achievable, Relevant, Time-bound) plus an execution system with milestones.

---

### 🎨 Mindset — Creativity

**Trigger keywords:** `how to be more creative` · `creativity tips` · `boost creativity` · `creative thinking` · `innovation`

**Example prompts:**
```
how to be more creative?
creativity tips
boost my creativity
creative thinking techniques
innovation mindset
how to think creatively?
I want to be more creative
```

**What Astra says:** 7 creativity boosters — wide consumption, combining ideas, embracing boredom, journaling, daily creation, collaboration, removing judgment.

---

### 🙏 Mindset — Gratitude & Happiness

**Trigger keywords:** `gratitude` · `be grateful` · `thankful` · `how to be happy` · `happiness` · `positive mindset`

**Example prompts:**
```
gratitude practice
how to be grateful?
thankful mindset
how to be happy?
happiness tips
positive mindset
how to practice gratitude?
```

**What Astra says:** The science of gratitude + a 3-minute daily practice — write 3 things you're grateful for, explain why, and express gratitude to one person weekly.

---

### 📓 Mindset — Journaling

**Trigger keywords:** `how to start journaling` · `journaling` · `journal tips` · `daily journal` · `writing tips`

**Example prompts:**
```
how to start journaling?
journaling tips
daily journal routine
writing tips
journal for beginners
should I keep a journal?
how to journal every day?
```

**What Astra says:** Why journaling works + 4 beginner-friendly formats — Morning Pages, Gratitude Journal, Evening Reflection, and the 5-Year Journal.

---

### 🏛️ Philosophy — Stoicism

**Trigger keywords:** `what is stoicism` · `stoic philosophy` · `stoicism tips` · `marcus aurelius` · `epictetus` · `stoic`

**Example prompts:**
```
what is stoicism?
stoic philosophy explained
stoicism tips
tell me about Marcus Aurelius
Epictetus quotes
how to be stoic?
stoic mindset
```

**What Astra says:** Stoicism explained — the core principle (control what you can), 4 virtues, and key thinkers (Marcus Aurelius, Epictetus, Seneca).

---

### 🏆 Mindset — Success

**Trigger keywords:** `what is success` · `definition of success` · `how to be successful` · `achieve success` · `path to success`

**Example prompts:**
```
what is success?
definition of success
how to be successful?
achieve success
path to success
what does success mean?
how do successful people think?
```

**What Astra says:** Success redefined beyond wealth — goals + values + resilience + learning + relationships + patience.

---

### 📚 Learning — Books

**Trigger keywords:** `recommend a book` · `book recommendation` · `best books` · `good books to read` · `books for success` · `reading list`

**Example prompts:**
```
recommend a book
book recommendation
best books to read
good books for growth
books for success
reading list
what should I read?
```

**What Astra says:** A curated reading list of 7 books — Atomic Habits, 7 Habits, Deep Work, Thinking Fast and Slow, Meditations, Pragmatic Programmer, Outliers.

---

### 📈 Career — Growth

**Trigger keywords:** `how to grow career` · `career growth` · `career tips` · `advance my career` · `career advice` · `professional development`

**Example prompts:**
```
how to grow my career?
career growth tips
career advice
advance my career
professional development
how do I get promoted?
career tips
```

**What Astra says:** A 7-point career growth strategy — master your craft, learn adjacent skills, build a portfolio, network, find a mentor, communicate well, stay curious.

---

### 👑 Career — Leadership

**Trigger keywords:** `how to be a good leader` · `leadership` · `leadership tips` · `lead a team` · `leadership skills`

**Example prompts:**
```
how to be a good leader?
leadership tips
leadership skills
how to lead a team?
what makes a great leader?
leadership advice
```

**What Astra says:** 7 leadership traits — clear communication, active listening, leading by example, empowering others, staying calm, owning mistakes, investing in people.

---

### 🤝 Career — Networking

**Trigger keywords:** `how to network` · `networking tips` · `build connections` · `professional network` · `linkedin tips`

**Example prompts:**
```
how to network?
networking tips
build professional connections
LinkedIn tips
how to grow my network?
professional networking advice
```

**What Astra says:** Networking done right — give first, be genuine, follow up fast, maintain online presence, attend events, be consistent.

---

### 🚀 Business

**Trigger keywords:** `how to start a business` · `start a startup` · `entrepreneurship` · `business tips` · `launch a product` · `build a company`

**Example prompts:**
```
how to start a business?
startup tips
entrepreneurship advice
how to launch a product?
build a company
business tips
how do I become an entrepreneur?
```

**What Astra says:** A 6-step startup playbook — solve a real problem, validate first, build MVP, get feedback fast, find first 10 customers, watch cash flow.

---

### 💰 Finance — Saving Money

**Trigger keywords:** `how to save money` · `money tips` · `personal finance` · `financial advice` · `budgeting` · `save money`

**Example prompts:**
```
how to save money?
money tips
personal finance basics
financial advice
budgeting help
how to manage finances?
save money strategies
```

**What Astra says:** The 50-30-20 rule + 5 pro tips — automate savings, track expenses, avoid lifestyle inflation, build emergency fund, invest early.

---

### 😂 Fun — Jokes

**Trigger keywords:** `tell me a joke` · `joke` · `make me laugh` · `funny`

**Example prompts:**
```
tell me a joke
joke please
make me laugh
something funny
funny joke
```

**What Astra says:** One of 3 randomly chosen programmer/science jokes. (They're actually funny 😄)

---

### 👋 Farewell

**Trigger keywords:** `bye` · `goodbye` · `see you` · `take care` · `later` · `farewell` · `thanks` · `thank you`

**Example prompts:**
```
bye
goodbye Astra
see you later
take care
thanks
thank you so much
farewell
later!
```

**What Astra says:** A warm farewell message, one of 3 randomly chosen goodbyes.

---

### 🤷 Default / Fallback

**Triggered when:** Your message does NOT match any keyword in the knowledge base.

**Example prompts that trigger fallback:**
```
what is quantum physics?
tell me about the Roman Empire
how does a black hole work?
what's the weather today?
(anything not in the knowledge base)
```

**What Astra says:** One of 3 friendly "I don't know that yet" responses that redirect you to topics she DOES know.

---

## 6. UI Features Explained

| Feature | How to Use |
|---|---|
| **Send a message** | Type in the input box → press **Enter** or click the **➤ button** |
| **New line in message** | Press **Shift + Enter** |
| **Suggestion chips** | Click any chip on the welcome screen to auto-send that topic |
| **Clear chat** | Click the 🗑 **Clear Chat** button in the top-right header |
| **Typing indicator** | Appears automatically before every Astra response |
| **Timestamps** | Shown below every message bubble |
| **Scroll** | Chat auto-scrolls to the newest message |
| **Mobile** | Fully responsive — works on phones and tablets |

---

## 7. How the AI Engine Works (Technical Deep Dive)

### 7.1 The Knowledge Base Structure

Every topic is stored as a JavaScript object with three fields:

```javascript
{
  keywords: ['keyword1', 'keyword2', 'phrase with spaces'],
  category: 'tech',        // used for organisation
  replies:  ['Reply A', 'Reply B', 'Reply C']  // randomly picked
}
```

**There are 43 such entries** in the `KNOWLEDGE_BASE` array inside `script.js`.

---

### 7.2 The Matching Algorithm

```javascript
function findResponse(input) {
  // input has already been lowercased before this call

  for (const entry of KNOWLEDGE_BASE.slice(0, -1)) {   // skip fallback
    for (const kw of entry.keywords) {
      if (input.includes(kw)) return entry;             // FIRST match wins
    }
  }

  return KNOWLEDGE_BASE[KNOWLEDGE_BASE.length - 1];     // fallback
}
```

**Key behaviours:**
- **Case-insensitive** — your text is lowercased before matching
- **Substring match** — `"I want to learn Python programming"` matches `"python"`
- **First-match-wins** — entries are checked top to bottom; the first keyword hit stops the search
- **Fallback guaranteed** — if nothing matches, you always get a friendly default reply

---

### 7.3 Random Reply Selection

```javascript
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
```

Topics with multiple replies will give a different answer each time you ask — making the conversation feel less repetitive.

---

### 7.4 Typing Delay Simulation

```javascript
const delay = 800 + Math.random() * 700;  // 0.8s to 1.5s
```

The random delay makes Astra feel like a real AI that's "thinking" before answering, rather than an instant lookup.

---

### 7.5 HTML Injection Prevention

User input is sanitised before being rendered:

```javascript
function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
```

This prevents XSS (cross-site scripting) attacks where a malicious user might type `<script>alert('hacked')</script>`.

---

### 7.6 Auto-Grow Textarea

```javascript
function autoGrow(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 160) + 'px';
}
```

The input box grows as you type multi-line messages, up to a maximum of 160px.

---

## 8. How Each File Works

### 📄 index.html — The Skeleton

Responsibilities:
- Defines the page `<head>` with title, favicon, and CSS link
- Creates the **sticky header** (logo + clear button)
- Creates the **chat wrapper** with status bar, chat container, typing indicator, and input bar
- Loads `script.js` at the bottom (ensures DOM is ready before JS runs)
- Contains **no JavaScript logic** — it's purely structural HTML

Key HTML elements:
```
#chatContainer     → where all message bubbles are appended by JS
#typingIndicator   → the "Astra is typing..." element (hidden by default)
#userInput         → the textarea you type into
#sendBtn           → the send button (arrow icon)
#clearBtn          → the "Clear Chat" header button
```

---

### 🎨 style.css — The Design System

Responsibilities:
- Sets the **dark colour palette** via CSS custom properties (variables)
- Styles the **header**, **logo**, and **clear button**
- Styles the **chat container** and **scrollbar**
- Styles **user bubbles** (right, blue) and **bot bubbles** (left, dark)
- Styles the **typing indicator** with CSS `@keyframes` animations
- Styles the **input bar**, **textarea**, and **send button**
- Defines **responsive breakpoints** for mobile (`@media max-width: 640px`)
- Contains **zero JavaScript** — purely visual

Key CSS variables:
```css
--bg-page:         #0f172a   /* deep navy page background */
--bg-bubble-bot:   #1e293b   /* Astra's message bubbles */
--bg-bubble-user:  #2563eb   /* Your message bubbles (blue) */
--accent-blue:     #3b82f6   /* Send button, borders on focus */
--text-primary:    #f1f5f9   /* Main readable text */
--text-secondary:  #94a3b8   /* Labels, hints, timestamps */
```

---

### ⚙️ script.js — The Brain

Responsibilities (split into 10 labelled sections):

| Section | What it does |
|---|---|
| **1. KNOWLEDGE_BASE** | Array of 43 topic objects with keywords + replies |
| **2. SUGGESTIONS** | 6 clickable chip labels for the welcome card |
| **3. DOM REFERENCES** | Caches references to HTML elements |
| **4. UTILITY HELPERS** | `formatTime`, `pick`, `scrollToBottom`, `escapeHtml`, `autoGrow` |
| **5. MESSAGE RENDERING** | `appendMessage()` — builds and injects bubble HTML |
| **6. AI RESPONSE ENGINE** | `findResponse()` + `processMessage()` — the core AI logic |
| **7. WELCOME SCREEN** | `renderWelcome()` — injects the welcome card + chips |
| **8. CLEAR CHAT** | `clearChat()` — fades out and resets the conversation |
| **9. EVENT LISTENERS** | Wires up Send button, Enter key, input changes, Clear button |
| **10. INIT** | Auto-runs on load — shows welcome card + greeting bubble |

---

## 9. Design System

| Property | Value |
|---|---|
| Font | Inter (Google Fonts) → falls back to `system-ui, sans-serif` |
| Page background | `#0f172a` (deep navy) |
| User bubble | `#2563eb` (bright blue) |
| Bot bubble | `#1e293b` (dark slate) |
| Input background | `#1e293b` |
| Header | `#0c1322` with 16px blur backdrop |
| Accent / buttons | `#3b82f6` (medium blue) |
| Gradient | `#60a5fa` → `#818cf8` (blue to indigo) |
| Border radius (bubbles) | `18px` with one flattened corner per side |
| Animation | `cubic-bezier(.34,1.56,.64,1)` spring-bounce for messages |
| Typing dots | `@keyframes` vertical bounce with staggered delays |
| Logo icon | Slow `20s` CSS spin animation |
| Status dot | Pulsing green glow animation |

---

## 10. How to Add Your Own Responses

Open `script.js` and add a new entry to the `KNOWLEDGE_BASE` array **before the fallback entry**:

```javascript
// Add this before the last fallback entry:
{
  keywords: ['your keyword', 'another phrase', 'trigger word'],
  category: 'your-category',
  replies: [
    "Your first reply text here. Can include <strong>bold</strong> or <code>code</code>.",
    "A second reply for variety — randomly picked each time!",
  ]
},
```

**Rules to follow:**
1. **Keywords must be lowercase** — the engine lowercases user input before matching
2. **Add before the last `{}` entry** — the last entry is the fallback with empty keywords
3. **Multiple replies** — add at least 2 for variety
4. **Supports safe HTML** in replies — `<strong>`, `<em>`, `<code>`, `<br>` are all fine
5. **Keyword order matters** — earlier entries in the array take priority

---

## 11. Keyboard Shortcuts

| Key | Action |
|---|---|
| `Enter` | Send your message |
| `Shift + Enter` | Insert a new line in your message |
| `Tab` | Navigate between UI elements (accessible) |

---

## 12. Tech Stack & Dependencies

| Technology | Version | Purpose |
|---|---|---|
| HTML5 | — | Page structure and semantic markup |
| CSS3 | — | Styling, animations, responsive layout |
| Vanilla JavaScript | ES6+ | All chat logic, AI engine, DOM manipulation |
| Inline SVG | — | Logo, avatar icons, favicon |
| CSS Custom Properties | — | Centralized design tokens / theme variables |
| CSS `@keyframes` | — | Typing dots, logo spin, message pop-in, status pulse |
| `localStorage` | Not used | (Future enhancement: chat history persistence) |

**Zero external dependencies.** No npm packages, no CDN libraries, no APIs, no backend server required to run the core chat functionality.

---

## Summary — Quick Cheat Sheet

```
GREETINGS      → hello / hi / hey / good morning / good evening
ABOUT          → who are you / what is astra / introduce yourself
HELP           → help / what can you do / capabilities
MOTIVATION     → motivate me / inspire me / i feel unmotivated
QUOTES         → give me a quote / inspirational quote / wise words
PRODUCTIVITY   → productivity / how to stay productive
TIME           → time management / how to manage time / schedule
FOCUS          → how to focus / cant focus / distraction
STUDY          → study tips / how to study better / exam tips
LEARNING       → how to learn faster / speed learning
SQL            → what is sql / sql / database query
PYTHON         → what is python / learn python / python tutorial
JAVASCRIPT     → what is javascript / learn js
HTML/CSS       → what is html / web development / front end
AI             → what is ai / machine learning / deep learning
AI JOBS        → will ai replace humans / future of ai
DATA ANALYST   → data analyst / data analysis
CODING         → how to learn coding / learn to code / start coding
CLOUD          → cloud computing / aws / azure / devops
CYBERSECURITY  → cybersecurity / hacking / stay safe online
GYM            → how to build muscle / gym tips / strength training
WEIGHT LOSS    → how to lose weight / fat loss / diet tips
HEALTH         → how to stay healthy / health tips / wellness
SLEEP          → how to sleep better / insomnia / sleep hygiene
WATER          → how much water / hydration / water tips
MEDITATION     → how to meditate / mindfulness / meditation tips
MEMORY         → how to improve memory / brain power / sharpen mind
FITNESS        → fitness tips / get fit / workout routine
STRESS         → stress relief / reduce stress / overwhelmed
CONFIDENCE     → how to build confidence / self confidence
DISCIPLINE     → discipline / build habits / stay consistent
GOALS          → goal setting / smart goals / achieve goals
CREATIVITY     → creativity tips / creative thinking / innovation
GRATITUDE      → gratitude / how to be happy / positive mindset
JOURNALING     → journaling / daily journal / writing tips
STOICISM       → what is stoicism / marcus aurelius / stoic
SUCCESS        → what is success / how to be successful
BOOKS          → recommend a book / reading list / best books
CAREER         → career growth / career advice / advance my career
LEADERSHIP     → leadership / how to be a good leader
NETWORKING     → how to network / linkedin tips / build connections
BUSINESS       → how to start a business / entrepreneurship
MONEY          → how to save money / budgeting / personal finance
JOKES          → tell me a joke / make me laugh / funny
FAREWELL       → bye / goodbye / thanks / thank you / take care
```

---

*Built with ❤️ using pure HTML, CSS, and Vanilla JavaScript — no frameworks, no APIs, no nonsense.*
