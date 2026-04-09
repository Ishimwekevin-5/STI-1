import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Zap, Globe, ArrowRight } from 'lucide-react';
import { signInWithPopup, auth, googleProvider } from '../lib/firebase';
import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      navigate('/dashboard');
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfcfb] text-[#1a1a1a] font-sans">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#5A5A40] rounded-xl flex items-center justify-center text-white font-bold text-xl">S</div>
          <span className="text-2xl font-bold tracking-tight">STI</span>
        </div>
        <button 
          onClick={handleLogin}
          className="bg-[#5A5A40] text-white px-6 py-2 rounded-full font-medium hover:bg-[#4a4a35] transition-colors"
        >
          Sign In
        </button>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 pt-20 pb-32 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-8">
            Empowering <span className="text-[#5A5A40]">African Students</span> with Local Infrastructure.
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-lg leading-relaxed">
            Access quality education resources, offline-first tools, and AI-powered learning management systems designed for your success.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={handleLogin}
              className="bg-[#5A5A40] text-white px-8 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-[#4a4a35] transition-all transform hover:scale-[1.02]"
            >
              Get Started with Google <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="aspect-square bg-[#f5f2ed] rounded-[40px] overflow-hidden border-8 border-white shadow-2xl relative">
            <img 
              src="https://picsum.photos/seed/education/800/800" 
              alt="Student learning" 
              className="w-full h-full object-cover opacity-90"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#5A5A40]/40 to-transparent" />
          </div>
          {/* Floating elements */}
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl flex items-center gap-4 border border-gray-100">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-lg">Offline-First</p>
              <p className="text-sm text-gray-500">Low data usage</p>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Features */}
      <section className="bg-white py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Built for the Future of Learning</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">We focus on accessibility and performance to ensure every student has the tools they need.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <BookOpen />, title: "Rich Subjects", desc: "Curated content for all major secondary school subjects." },
              { icon: <Globe />, title: "Global Access", desc: "Connect with international learning platforms seamlessly." },
              { icon: <Zap />, title: "Fast & Light", desc: "Optimized for low-bandwidth environments and older devices." }
            ].map((f, i) => (
              <div key={i} className="p-8 rounded-3xl bg-[#fdfcfb] border border-gray-100 hover:border-[#5A5A40]/30 transition-all">
                <div className="w-14 h-14 bg-[#f5f2ed] rounded-2xl flex items-center justify-center text-[#5A5A40] mb-6">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-gray-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-[#5A5A40] rounded-[40px] p-12 lg:p-20 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-4xl lg:text-5xl font-bold mb-8">Ready to start your journey?</h2>
            <button 
              onClick={handleLogin}
              className="bg-white text-[#5A5A40] px-10 py-4 rounded-2xl font-bold text-xl hover:bg-gray-100 transition-all"
            >
              Join STI Today
            </button>
          </div>
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-10 left-10 w-32 h-32 border-4 border-white rounded-full" />
            <div className="absolute bottom-10 right-10 w-64 h-64 border-4 border-white rounded-full" />
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-gray-100 text-center text-gray-400 text-sm">
        <p>© 2026 STI - School Infrastructure. All rights reserved.</p>
      </footer>
    </div>
  );
}
