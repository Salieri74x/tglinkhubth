import { useEffect, useState, useRef } from "react";
import axios from "axios";
import {
  Search,
  Home,
  Users,
  Megaphone,
  Mail,
  ShieldCheck,
  ExternalLink
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function App() {
  const [links, setLinks] = useState([]);
  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState("");
  const [loading, setLoading] = useState(true);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [page, setPage] = useState("home");

  const searchRef = useRef(null);

  useEffect(() => {
    axios.get("http://localhost:3001/links")
      .then(res => {
        setLinks(res.data);
        setLoading(false);
      });
  }, []);

  /* debounce search */
  useEffect(() => {
    const t = setTimeout(() => setDebounced(search), 200);
    return () => clearTimeout(t);
  }, [search]);

  /* click outside close search */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearch("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filtered = links.filter(link =>
    link.title.toLowerCase().includes(debounced.toLowerCase())
  );

  return (
    <div
      className="min-h-screen text-white relative overflow-hidden"
      onMouseMove={(e) =>
        setMouse({ x: e.clientX, y: e.clientY })
      }
    >

      {/* 🌌 BACKGROUND */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#020617]" />

      {/* glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-blue-500/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-120px] right-[-80px] w-[400px] h-[400px] bg-indigo-500/20 rounded-full blur-[120px]" />
      </div>

      {/* mouse glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background: `radial-gradient(600px at ${mouse.x}px ${mouse.y}px, rgba(59,130,246,0.12), transparent 80%)`
        }}
      />

      {/* grid */}
      <div className="absolute inset-0 z-0 opacity-[0.05]"
        style={{
          backgroundImage: `
            linear-gradient(to right, white 1px, transparent 1px),
            linear-gradient(to bottom, white 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px"
        }}
      />

      {/* NAVBAR */}
      <header className="fixed top-0 w-full z-20 border-b border-white/10 backdrop-blur bg-[#020617]/70">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3">
          <div className="font-semibold tracking-wide">
            TG Link Hub
          </div>

          <div className="flex items-center gap-6 text-sm text-white/70">
            <NavItem icon={<Home size={16} />} label="หน้าแรก" onClick={() => setPage("home")} />
            <NavItem icon={<Users size={16} />} label="กลุ่มทั้งหมด" onClick={() => setPage("groups")} />
            <NavItem icon={<Megaphone size={16} />} label="แชนแนล" onClick={() => setPage("channels")} />
            <NavItem icon={<Mail size={16} />} label="ติดต่อ" onClick={() => setPage("contact")} />
          </div>
        </div>
      </header>

      {/* PAGE */}
      <div className="pt-28 px-6 relative z-10 max-w-3xl mx-auto">

        {/* HOME */}
        {page === "home" && (
          <section className="text-center py-20">

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl font-semibold mb-4"
            >
              Discover Telegram Groups
            </motion.h1>

            <p className="text-white/40 mb-10">
              Premium curated communities
            </p>

            {/* SEARCH */}
            <div ref={searchRef} className="relative max-w-md mx-auto">

              <div className="absolute inset-0 bg-white/5 backdrop-blur-xl rounded-xl border border-white/10" />

              <Search className="absolute left-4 top-3.5 text-white/40 z-10" />

              <input
                value={search}
                className="relative z-10 w-full pl-10 p-3 bg-transparent outline-none"
                placeholder="Search groups..."
                onChange={(e) => setSearch(e.target.value)}
              />

              <AnimatePresence>
                {search && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute mt-3 w-full bg-[#020617]/95 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden z-50 shadow-2xl"
                  >
                    {filtered.length > 0 ? (
                      filtered.slice(0, 6).map((link) => (
                        <a
                          key={link.id}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition"
                        >
                          <img
                            src={link.image || "https://via.placeholder.com/40"}
                            className="w-10 h-10 rounded-full object-cover"
                          />

                          <div className="text-left">
                            <p className="text-sm font-medium">{link.title}</p>
                            <p className="text-xs text-white/40 truncate w-40">
                              {link.description}
                            </p>
                          </div>
                        </a>
                      ))
                    ) : (
                      <p className="p-4 text-white/40 text-sm text-center">
                        ไม่พบกลุ่ม
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </section>
        )}

        {/* GROUPS */}
        {page === "groups" && (
          <section>
            <h2 className="text-2xl mb-6">All Groups</h2>

            {loading ? (
              <Skeleton />
            ) : (
              <div className="space-y-6">
                {links.map((link, i) => (
                  <Card key={link.id} link={link} index={i} />
                ))}
              </div>
            )}
          </section>
        )}

        {/* CHANNELS */}
        {page === "channels" && (
          <section className="space-y-10 text-center">

            <h2 className="text-3xl font-semibold flex justify-center gap-2">
              <ShieldCheck className="text-blue-400" />
              Official Channels
            </h2>

            <div className="space-y-6">

              <a href="https://t.me/tglinkhubofficial" target="_blank" rel="noreferrer">
                <PremiumCard title="TG Link Hub" type="CHANNEL" icon={<Megaphone />} />
              </a>

              <a href="https://t.me/TGLinkHubCommu" target="_blank" rel="noreferrer">
                <PremiumCard title="TG Link Hub Community" type="GROUP" icon={<Users />} />
              </a>

            </div>
          </section>
        )}

        {/* CONTACT */}
        {page === "contact" && (
          <section className="flex justify-center">
            <div className="p-10 rounded-3xl bg-gradient-to-br from-[#0f172a] to-[#020617] border border-white/10 backdrop-blur text-center space-y-4 shadow-xl">
              <h2 className="text-2xl font-semibold">ติดต่อแอดมิน</h2>
              <p className="text-white/40">ลงโฆษณา / เพิ่มกลุ่ม</p>

              <a href="https://t.me/YOUR_ADMIN" target="_blank" rel="noreferrer">
                <button className="px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 transition">
                  ติดต่อผ่าน Telegram
                </button>
              </a>
            </div>
          </section>
        )}

      </div>
    </div>
  );
}

/* NAV */
function NavItem({ icon, label, onClick }) {
  return (
    <div onClick={onClick} className="flex items-center gap-1 hover:text-white cursor-pointer">
      {icon}
      {label}
    </div>
  );
}

/* CARD */
function Card({ link, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="group relative p-6 rounded-2xl
      bg-gradient-to-br from-[#0f172a]/80 to-[#020617]
      border border-white/10 backdrop-blur
      hover:scale-[1.04] transition-all duration-300"
    >

      <div className="absolute -inset-[1px] opacity-0 group-hover:opacity-100 transition">
        <div className="w-full h-full rounded-2xl bg-blue-500 blur-xl opacity-20"></div>
      </div>

      <div className="relative z-10 flex items-center gap-5">
        <img
          src={link.image || "https://via.placeholder.com/60"}
          className="w-14 h-14 rounded-full object-cover"
        />

        <div className="flex-1">
          <h3 className="text-lg font-semibold">{link.title}</h3>
          <p className="text-sm text-white/40">{link.description}</p>
        </div>

        <a href={link.url} target="_blank" rel="noreferrer">
          <button className="bg-white text-black px-4 py-2 rounded-xl">
            Join
          </button>
        </a>
      </div>
    </motion.div>
  );
}

/* PREMIUM CARD */
function PremiumCard({ title, icon, type }) {
  return (
    <div className="group p-6 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4 hover:scale-105 transition">
      <div className="text-blue-400 text-xl">{icon}</div>

      <div className="flex-1 text-left">
        <h3 className="font-semibold">{title}</h3>
      </div>

      <span className="text-xs px-2 py-1 rounded-full bg-blue-500/20 text-blue-300">
        {type}
      </span>
    </div>
  );
}

/* SKELETON */
function Skeleton() {
  return <div className="text-white/40">Loading...</div>;
}

export default App;