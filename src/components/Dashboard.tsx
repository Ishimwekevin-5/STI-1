import React from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Settings, 
  LogOut, 
  ExternalLink,
  Search,
  Bell,
  User as UserIcon
} from 'lucide-react';
import { useAuth } from '../lib/AuthContext';
import { auth, signOut } from '../lib/firebase';
import { useNavigate } from 'react-router-dom';

const SUBJECTS = [
  { id: 1, name: 'Mathematics', icon: '📐', color: 'bg-blue-100 text-blue-600' },
  { id: 2, name: 'Physics', icon: '⚛️', color: 'bg-purple-100 text-purple-600' },
  { id: 3, name: 'Biology', icon: '🧬', color: 'bg-green-100 text-green-600' },
  { id: 4, name: 'Chemistry', icon: '🧪', color: 'bg-red-100 text-red-600' },
  { id: 5, name: 'English', icon: '📚', color: 'bg-orange-100 text-orange-600' },
  { id: 6, name: 'History', icon: '🏛️', color: 'bg-amber-100 text-amber-600' },
];

export default function Dashboard() {
  const { profile, user } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut(auth);
    navigate('/');
  };

  return (
    <div className="flex h-screen bg-[#fdfcfb]">
      {/* Sidebar */}
      <aside className="w-64 border-r border-gray-100 flex flex-col bg-white">
        <div className="p-6 flex items-center gap-2">
          <div className="w-8 h-8 bg-[#5A5A40] rounded-lg flex items-center justify-center text-white font-bold">S</div>
          <span className="text-xl font-bold tracking-tight">STI</span>
        </div>
        
        <nav className="flex-1 px-4 space-y-1 mt-4">
          <SidebarLink icon={<LayoutDashboard size={20} />} label="Dashboard" active />
          <SidebarLink icon={<BookOpen size={20} />} label="My Subjects" />
          <SidebarLink icon={<Settings size={20} />} label="Settings" />
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button 
            onClick={handleSignOut}
            className="flex items-center gap-3 w-full px-4 py-3 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
          >
            <LogOut size={20} />
            <span className="font-medium">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <header className="h-20 border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-10 px-8 flex items-center justify-between">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search subjects, resources..." 
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-full text-sm focus:ring-2 focus:ring-[#5A5A40]/20 transition-all"
            />
          </div>
          
          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-400 hover:bg-gray-50 rounded-full transition-all relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-gray-100">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold">{profile?.displayName || user?.displayName || 'Student'}</p>
                <p className="text-xs text-gray-400">{profile?.email || user?.email}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#f5f2ed] border border-gray-200 overflow-hidden">
                {user?.photoURL ? (
                  <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[#5A5A40]">
                    <UserIcon size={20} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-6xl mx-auto">
          <div className="mb-10">
            <h1 className="text-3xl font-bold mb-2">Welcome back, {profile?.displayName?.split(' ')[0] || 'Student'}! 👋</h1>
            <p className="text-gray-500">Continue your learning journey where you left off.</p>
          </div>

          {/* Quick Links */}
          <div className="grid sm:grid-cols-2 gap-6 mb-12">
            <ExternalCard 
              title="Open MAIC Chat" 
              desc="AI-powered study assistant for instant help."
              href="https://open.maic.chat/"
              color="bg-blue-600"
            />
            <ExternalCard 
              title="NotebookLM" 
              desc="Your personalized AI research and learning notebook."
              href="https://notebooklm.google.com/"
              color="bg-emerald-600"
            />
          </div>

          {/* Subjects Grid */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Your Subjects</h2>
              <button className="text-[#5A5A40] text-sm font-bold hover:underline">View All</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SUBJECTS.map((s) => (
                <motion.div 
                  key={s.id}
                  whileHover={{ y: -4 }}
                  className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer group"
                >
                  <div className={`w-12 h-12 ${s.color} rounded-2xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}>
                    {s.icon}
                  </div>
                  <h3 className="font-bold text-lg mb-1">{s.name}</h3>
                  <p className="text-sm text-gray-400 mb-4">12 Lessons • 4 Quizzes</p>
                  <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#5A5A40] h-full rounded-full" style={{ width: `${Math.random() * 100}%` }} />
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

function SidebarLink({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <button className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all ${active ? 'bg-[#5A5A40] text-white shadow-lg shadow-[#5A5A40]/20' : 'text-gray-500 hover:bg-gray-50'}`}>
      {icon}
      <span className="font-medium">{label}</span>
    </button>
  );
}

function ExternalCard({ title, desc, href, color }: { title: string, desc: string, href: string, color: string }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className={`${color} p-6 rounded-[32px] text-white flex items-center justify-between group hover:opacity-95 transition-all shadow-lg shadow-black/5`}
    >
      <div>
        <h3 className="text-xl font-bold mb-1 flex items-center gap-2">
          {title} <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
        </h3>
        <p className="text-white/80 text-sm max-w-[200px]">{desc}</p>
      </div>
      <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
        <ArrowRight className="group-hover:translate-x-1 transition-transform" />
      </div>
    </a>
  );
}

function ArrowRight(props: any) {
  return (
    <svg 
      {...props}
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
    </svg>
  );
}
