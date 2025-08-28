// HealthMateAI_Frontend_App.jsx
// Single-file React app you can drop into src/App.jsx
// Assumes you load Tailwind via CDN in index.html (or have Tailwind configured in your build).
// This is a self-contained UI with: Home (landing), Agents, Features, Stats, Testimonials, Portfolio, Dashboard, Chatbot.

import React, { useState, useEffect, useRef } from "react";

export default function App() {
  const [route, setRoute] = useState("home");
  const [portfolioFilter, setPortfolioFilter] = useState("all");
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "ai", text: "👋 Hi, I'm HealthMate AI. How can I help you today?" },
  ]);
  const chatRef = useRef(null);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages, chatOpen]);

  function navigate(page) {
    setRoute(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function sendChat(msg, from = "user") {
    if (!msg) return;
    setMessages((m) => [...m, { from: from, text: msg }]);

    // simulate AI response
    setTimeout(() => {
      const reply = generateReply(msg);
      setMessages((m) => [...m, { from: "ai", text: reply }]);
    }, 700 + Math.random() * 900);
  }

  function generateReply(userMsg) {
    // very simple rule-based demo replies
    const u = userMsg.toLowerCase();
    if (u.includes("diet") || u.includes("meal") || u.includes("calorie"))
      return "🥗 I recommend a balanced plan: lean protein, whole grains, veggies. Want a 7-day sample?";
    if (u.includes("exercise") || u.includes("workout") || u.includes("run"))
      return "🏃 Try 30 mins moderate cardio + 15 mins strength, 4x a week. Need a starter plan?";
    if (u.includes("sleep") || u.includes("insomnia"))
      return "😴 Aim for consistent bedtimes and reduce screens 1 hour before sleep. Want relaxation tips?";
    return "💬 I can help with diet, workouts, tracking and reminders. Tell me what you want to improve!";
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Header onNavigate={navigate} onOpenChat={() => setChatOpen(true)} />

      <main className="max-w-6xl mx-auto px-6 py-8">
        {route === "home" && <Landing onStart={() => navigate("agents")} />}
        {route === "agents" && <Agents onOpen={(agent) => { setChatOpen(true); sendChat(agent.greeting); }} />}
        {route === "features" && <Features />}
        {route === "stats" && <Stats />}
        {route === "testimonials" && <Testimonials />}
        {route === "portfolio" && (
          <Portfolio
            filter={portfolioFilter}
            setFilter={setPortfolioFilter}
          />
        )}
        {route === "dashboard" && <Dashboard />}
      </main>

      <BottomMenu onNavigate={navigate} />

      <Chatbot
        open={chatOpen}
        onClose={() => setChatOpen(false)}
        messages={messages}
        onSend={(text) => sendChat(text)}
        chatRef={chatRef}
      />

      <Footer />
    </div>
  );
}

/* ---------------- Components ---------------- */
function Header({ onNavigate, onOpenChat }) {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow z-40">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-md flex items-center justify-center text-white font-bold">HM</div>
          <div>
            <h1 className="text-lg font-semibold text-green-600">HealthMate AI</h1>
            <p className="text-xs text-gray-500">AI-powered health companion</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          <button onClick={() => onNavigate("home")} className="hover:text-green-600">Home</button>
          <button onClick={() => onNavigate("agents")} className="hover:text-green-600">Agents</button>
          <button onClick={() => onNavigate("features")} className="hover:text-green-600">Features</button>
          <button onClick={() => onNavigate("dashboard")} className="hover:text-green-600">Dashboard</button>
          <button onClick={() => onNavigate("portfolio")} className="hover:text-green-600">Portfolio</button>
          <button onClick={() => onNavigate("testimonials")} className="hover:text-green-600">Testimonials</button>
          <button onClick={() => onNavigate("stats")} className="hover:text-green-600">Stats</button>
        </nav>

        <div className="flex items-center gap-3">
          <button onClick={() => onOpenChat()} className="bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded-lg shadow-sm">Chat</button>
          <button onClick={() => window.open('#', '_blank')} className="text-sm text-gray-500">Sign In</button>
        </div>
      </div>
    </header>
  );
}

function Landing({ onStart }) {
  return (
    <section className="pt-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-4xl font-bold mb-4">Your personal AI health companion</h2>
          <p className="text-lg text-gray-600 mb-6">Track, analyze, and improve your health effortlessly with tailored AI agents for fitness, diet, and wellness.</p>
          <div className="flex gap-3">
            <button onClick={onStart} className="bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded-lg shadow">Try Agents</button>
            <a href="#portfolio" className="border border-slate-200 px-4 py-3 rounded-lg">View Portfolio</a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-gray-600">
            <div className="bg-white p-4 rounded-lg shadow">Personalized Plans</div>
            <div className="bg-white p-4 rounded-lg shadow">24/7 AI Support</div>
            <div className="bg-white p-4 rounded-lg shadow">Secure Data</div>
            <div className="bg-white p-4 rounded-lg shadow">Mobile-ready</div>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="w-full max-w-md bg-white rounded-2xl p-6 shadow-lg">
            <img src="/health_Illustration.jpg" alt="illustration" className="rounded-lg object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Agents({ onOpen }) {
  const agents = [
    { id: "fitness", name: "Fitness Coach", desc: "Personalized workouts & activity plans.", greeting: "👟 Hi! I’m your Fitness Coach. Want today's workout?" },
    { id: "diet", name: "Diet Planner", desc: "Tailored meal plans and nutrition guidance.", greeting: "🥗 Let's build your meal plan—what's your goal?" },
    { id: "wellness", name: "Wellness Guide", desc: "Stress relief, sleep tips and mindfulness.", greeting: "🧘 Ready for a quick breathing exercise?" },
  ];

  return (
    <section className="pt-24">
      <h2 className="text-2xl font-bold mb-4">AI Agents</h2>
      <p className="text-gray-600 mb-6">Choose an agent for specialized help.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {agents.map((a) => (
          <div key={a.id} className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-white font-bold mb-4">{a.name[0]}</div>
            <h3 className="font-semibold mb-2">{a.name}</h3>
            <p className="text-sm text-gray-600 mb-4">{a.desc}</p>
            <div className="flex gap-2">
              <button onClick={() => onOpen(a)} className="px-3 py-2 bg-green-500 text-white rounded-lg">Chat</button>
              <button onClick={() => alert('Open detailed flow (demo)')} className="px-3 py-2 border rounded-lg">Details</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Features() {
  const items = [
    { title: "Track Your Health", desc: "Monitor heart rate, sleep and activities." },
    { title: "Personalized Diet", desc: "Nutrition plans tailored for you." },
    { title: "Exercise Plans", desc: "Adaptive workout recommendations." },
    { title: "Medication Reminders", desc: "Never miss doses again." },
  ];
  return (
    <section className="pt-24">
      <h2 className="text-2xl font-bold mb-6">Features</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((it) => (
          <div key={it.title} className="bg-white p-6 rounded-2xl shadow">
            <h3 className="font-semibold mb-2">{it.title}</h3>
            <p className="text-sm text-gray-600">{it.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { label: "Users", value: "500K+", color: "text-green-500" },
    { label: "Steps Tracked", value: "1M+", color: "text-blue-500" },
    { label: "Habits", value: "250K+", color: "text-pink-500" },
  ];
  return (
    <section className="pt-24">
      <h2 className="text-2xl font-bold mb-6">Our Impact</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((s) => (
          <div key={s.label} className="bg-white p-6 rounded-2xl shadow text-center">
            <div className={`text-3xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-sm text-gray-600">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const t = [
    { name: "Priya S.", text: "HealthMate AI transformed how I manage my daily routine." },
    { name: "Rohit K.", text: "Personalized diet plans actually helped me lose weight." },
    { name: "Ananya M.", text: "Medication reminders are a lifesaver!" },
  ];
  return (
    <section className="pt-24 pb-12">
      <h2 className="text-2xl font-bold mb-6">What Our Users Say</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {t.map((tt) => (
          <div className="bg-white p-6 rounded-2xl shadow" key={tt.name}>
            <p className="text-gray-700 mb-4">"{tt.text}"</p>
            <div className="font-semibold">{tt.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Portfolio({ filter, setFilter }) {
  const items = [
    
    { id: 2, cat: "app", title: "Health Tracker App", img: "https://source.unsplash.com/800x600/?app,phone" },
    { id: 3, cat: "design", title: "Landing Page", img: "https://source.unsplash.com/800x600/?design,ui" },
  ];

  const filtered = filter === "all" ? items : items.filter((i) => i.cat === filter);

  return (
    <section className="pt-24" id="portfolio">
      <h2 className="text-2xl font-bold mb-4">Portfolio</h2>
      <div className="flex gap-3 mb-4">
        <button onClick={() => setFilter('all')} className={`px-3 py-1 rounded ${filter==='all' ? 'bg-green-500 text-white' : 'bg-white'}`}>All</button>
        <button onClick={() => setFilter('web')} className={`px-3 py-1 rounded ${filter==='web' ? 'bg-green-500 text-white' : 'bg-white'}`}>Web</button>
        <button onClick={() => setFilter('app')} className={`px-3 py-1 rounded ${filter==='app' ? 'bg-green-500 text-white' : 'bg-white'}`}>Apps</button>
        <button onClick={() => setFilter('design')} className={`px-3 py-1 rounded ${filter==='design' ? 'bg-green-500 text-white' : 'bg-white'}`}>Design</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((p) => (
          <div key={p.id} className="bg-white rounded-2xl shadow overflow-hidden">
            <img src={p.img} alt={p.title} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-semibold">{p.title}</h3>
              <p className="text-sm text-gray-600">Category: {p.cat}</p>
              <div className="mt-3 flex gap-2">
                <button className="px-3 py-2 bg-green-500 text-white rounded-lg">View</button>
                <button className="px-3 py-2 border rounded-lg" onClick={() => alert('Open project details (demo)')}>Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Dashboard() {
  // demo stats and charts (simple SVG)
  return (
    <section className="pt-24">
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white p-6 rounded-2xl shadow">Steps today<div className="text-2xl font-bold mt-2">8,432</div></div>
        <div className="bg-white p-6 rounded-2xl shadow">Calories<div className="text-2xl font-bold mt-2">1,876 kcal</div></div>
        <div className="bg-white p-6 rounded-2xl shadow">Sleep<div className="text-2xl font-bold mt-2">7.2 hrs</div></div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow">
        <h3 className="font-semibold mb-3">Weekly Activity</h3>
        <svg viewBox="0 0 500 120" className="w-full h-32">
          {/* simple bars */}
          {[30, 60, 50, 90, 70, 80, 60].map((v, i) => (
            <rect key={i} x={i * 60 + 20} y={120 - v} width={30} height={v} fill="#10b981" rx={4} />
          ))}
        </svg>
      </div>
    </section>
  );
}

function Chatbot({ open, onClose, messages, onSend, chatRef }) {
  const [text, setText] = useState("");

  useEffect(() => setText(""), [open]);

  function submit() {
    if (!text.trim()) return;
    onSend(text.trim());
    setText("");
  }

  return (
    <div className={`fixed bottom-6 right-6 z-50 ${open ? '' : ''}`}>
      <div className="flex items-end flex-col">
        {open && (
          <div className="w-80 h-96 bg-white rounded-2xl shadow-xl flex flex-col overflow-hidden">
            <div className="p-3 bg-gradient-to-r from-green-400 to-blue-500 text-white flex items-center justify-between">
              <div className="font-semibold">HealthMate AI</div>
              <button onClick={onClose} className="text-white opacity-90">✕</button>
            </div>
            <div ref={chatRef} className="flex-1 p-3 overflow-y-auto space-y-2 bg-gray-50">
              {messages.map((m, i) => (
                <div key={i} className={`${m.from === 'ai' ? 'text-left' : 'text-right'}`}>
                  <div className={`${m.from === 'ai' ? 'inline-block bg-white p-2 rounded-lg shadow' : 'inline-block bg-green-500 text-white p-2 rounded-lg'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-3 flex gap-2">
              <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && submit()} className="flex-1 border rounded-lg px-3 py-2" placeholder="Ask me anything..." />
              <button onClick={submit} className="bg-green-500 text-white px-3 py-2 rounded-lg">Send</button>
            </div>
          </div>
        )}

        <button onClick={() => open ? onClose() : onSend('')} className={`mt-3 bg-gradient-to-br from-green-400 to-blue-500 text-white p-3 rounded-full shadow-lg`} onClickCapture={(e)=> { if(!open) { /* noop */ } }}>{/* icon */}💬</button>
      </div>
    </div>
  );
}

function BottomMenu({ onNavigate }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow z-30">
      <div className="max-w-6xl mx-auto px-6 py-3 flex justify-around">
        <button onClick={() => onNavigate('home')} className="text-sm text-gray-600">Home</button>
        <button onClick={() => onNavigate('agents')} className="text-sm text-gray-600">Agents</button>
        <button onClick={() => onNavigate('features')} className="text-sm text-gray-600">Features</button>
        <button onClick={() => onNavigate('dashboard')} className="text-sm text-gray-600">Dashboard</button>
        <button onClick={() => onNavigate('portfolio')} className="text-sm text-gray-600">Portfolio</button>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="mt-12 py-8 text-center text-sm text-gray-500">
      © {new Date().getFullYear()} HealthMate AI — built with ❤️
    </footer>
  );
}
