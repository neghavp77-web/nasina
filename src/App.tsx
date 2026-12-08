/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  BookOpen,
  Video,
  Award,
  Users,
  Building2,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  Search,
  Bell,
  LogOut,
  Shield,
  FileText,
  Download,
  Plus,
  Trash2,
  Edit,
  CheckCircle,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Laptop,
  Camera,
  Share2,
  UserCheck,
  Briefcase,
  TrendingUp,
  MessageSquare
} from 'lucide-react';

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<'home' | 'about' | 'courses' | 'projects' | 'vlog' | 'vlog-detail' | 'notifications' | 'contact' | 'login' | 'register' | 'student-dashboard' | 'admin-dashboard'>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedVlogSlug, setSelectedVlogSlug] = useState<string | null>(null);

  // Auth State
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [authRole, setAuthRole] = useState<'student' | 'admin' | null>(null);

  // Data States
  const [courses, setCourses] = useState<any[]>([]);
  const [materials, setMaterials] = useState<any[]>([]);
  const [examMarks, setExamMarks] = useState<any[]>([]);
  const [vivaMarks, setVivaMarks] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [vlogs, setVlogs] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [selectedVlogPost, setSelectedVlogPost] = useState<any>(null);

  // Toast notification
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [cRes, mRes, emRes, vmRes, nRes, vRes, pRes, sRes] = await Promise.all([
        fetch('/api/courses').then(r => r.json()),
        fetch('/api/materials').then(r => r.json()),
        fetch('/api/exam-marks').then(r => r.json()),
        fetch('/api/viva-marks').then(r => r.json()),
        fetch('/api/notifications').then(r => r.json()),
        fetch('/api/vlogs').then(r => r.json()),
        fetch('/api/projects').then(r => r.json()),
        fetch('/api/students').then(r => r.json()),
      ]);
      setCourses(cRes);
      setMaterials(mRes);
      setExamMarks(emRes);
      setVivaMarks(vmRes);
      setNotifications(nRes);
      setVlogs(vRes);
      setProjects(pRes);
      setStudents(sRes);
    } catch (e) {
      console.error('Failed to fetch initial data', e);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setAuthRole(null);
    setActiveTab('home');
    showToast('Logged out successfully.');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col font-sans selection:bg-[#2563EB] selection:text-white">
      {/* Toast Alert */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0B1F4B] text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-blue-500/30 animate-bounce">
          <Sparkles className="w-5 h-5 text-blue-400" />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#07152F]/95 backdrop-blur-md border-b border-blue-900/40 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#2563EB] to-blue-400 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight block">SISCO MEDIA SCHOOL</span>
              <span className="text-xs text-blue-300 font-medium tracking-wide">AI, Digital Marketing & Multimedia</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
            <button onClick={() => setActiveTab('home')} className={`hover:text-blue-400 transition ${activeTab === 'home' ? 'text-blue-400 font-bold' : 'text-slate-200'}`}>Home</button>
            <button onClick={() => setActiveTab('about')} className={`hover:text-blue-400 transition ${activeTab === 'about' ? 'text-blue-400 font-bold' : 'text-slate-200'}`}>About Us</button>
            <button onClick={() => setActiveTab('courses')} className={`hover:text-blue-400 transition ${activeTab === 'courses' ? 'text-blue-400 font-bold' : 'text-slate-200'}`}>Courses</button>
            <button onClick={() => setActiveTab('projects')} className={`hover:text-blue-400 transition ${activeTab === 'projects' ? 'text-blue-400 font-bold' : 'text-slate-200'}`}>Projects</button>
            <button onClick={() => setActiveTab('vlog')} className={`hover:text-blue-400 transition ${activeTab === 'vlog' || activeTab === 'vlog-detail' ? 'text-blue-400 font-bold' : 'text-slate-200'}`}>Vlog</button>
            <button onClick={() => setActiveTab('notifications')} className={`hover:text-blue-400 transition flex items-center gap-1.5 ${activeTab === 'notifications' ? 'text-blue-400 font-bold' : 'text-slate-200'}`}>
              Notifications <span className="w-2 h-2 rounded-full bg-blue-500"></span>
            </button>
            <button onClick={() => setActiveTab('contact')} className={`hover:text-blue-400 transition ${activeTab === 'contact' ? 'text-blue-400 font-bold' : 'text-slate-200'}`}>Contact</button>
          </nav>

          {/* Right CTAs / User Session */}
          <div className="hidden lg:flex items-center gap-4">
            {currentUser ? (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setActiveTab(currentUser.role === 'admin' ? 'admin-dashboard' : 'student-dashboard')}
                  className="flex items-center gap-2 bg-blue-600/20 border border-blue-500/40 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-blue-600/30 transition text-white"
                >
                  <img src={currentUser.profilePhoto || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'} alt="" className="w-6 h-6 rounded-full object-cover" />
                  <span>{currentUser.name}</span>
                </button>
                <button
                  onClick={handleLogout}
                  className="p-2 text-slate-300 hover:text-red-400 transition rounded-xl bg-slate-800/60 border border-slate-700"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setActiveTab('login')}
                  className="text-sm font-semibold text-slate-200 hover:text-white px-4 py-2"
                >
                  Student Login
                </button>
                <button
                  onClick={() => setActiveTab('register')}
                  className="bg-[#2563EB] hover:bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-blue-600/30 transition flex items-center gap-2"
                >
                  <span>Join Now</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-slate-800 text-slate-200 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0B1F4B] border-b border-blue-900 px-6 py-5 space-y-4">
            <button onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }} className="block w-full text-left font-medium py-1.5 hover:text-blue-400">Home</button>
            <button onClick={() => { setActiveTab('about'); setMobileMenuOpen(false); }} className="block w-full text-left font-medium py-1.5 hover:text-blue-400">About Us</button>
            <button onClick={() => { setActiveTab('courses'); setMobileMenuOpen(false); }} className="block w-full text-left font-medium py-1.5 hover:text-blue-400">Courses</button>
            <button onClick={() => { setActiveTab('projects'); setMobileMenuOpen(false); }} className="block w-full text-left font-medium py-1.5 hover:text-blue-400">Projects</button>
            <button onClick={() => { setActiveTab('vlog'); setMobileMenuOpen(false); }} className="block w-full text-left font-medium py-1.5 hover:text-blue-400">Vlog</button>
            <button onClick={() => { setActiveTab('notifications'); setMobileMenuOpen(false); }} className="block w-full text-left font-medium py-1.5 hover:text-blue-400">Notifications</button>
            <button onClick={() => { setActiveTab('contact'); setMobileMenuOpen(false); }} className="block w-full text-left font-medium py-1.5 hover:text-blue-400">Contact</button>
            <div className="pt-3 border-t border-blue-900/80 flex flex-col gap-3">
              {currentUser ? (
                <>
                  <button onClick={() => { setActiveTab(currentUser.role === 'admin' ? 'admin-dashboard' : 'student-dashboard'); setMobileMenuOpen(false); }} className="w-full bg-blue-600 py-2.5 rounded-xl text-center font-bold">Dashboard</button>
                  <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="w-full bg-red-600/20 text-red-300 py-2.5 rounded-xl text-center font-bold">Logout</button>
                </>
              ) : (
                <>
                  <button onClick={() => { setActiveTab('login'); setMobileMenuOpen(false); }} className="w-full bg-slate-800 py-2.5 rounded-xl text-center font-bold">Student Login</button>
                  <button onClick={() => { setActiveTab('register'); setMobileMenuOpen(false); }} className="w-full bg-blue-600 py-2.5 rounded-xl text-center font-bold">Join Now / Register</button>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Dynamic Content */}
      <main className="flex-grow">
        {activeTab === 'home' && <HomeView setActiveTab={setActiveTab} courses={courses} projects={projects} vlogs={vlogs} />}
        {activeTab === 'about' && <AboutView />}
        {activeTab === 'courses' && <CoursesView courses={courses} setActiveTab={setActiveTab} />}
        {activeTab === 'projects' && <ProjectsView projects={projects} />}
        {activeTab === 'vlog' && <VlogView vlogs={vlogs} onSelectVlog={(slug: string) => { setSelectedVlogSlug(slug); setActiveTab('vlog-detail'); }} />}

        {activeTab === 'vlog-detail' && <VlogDetailView slug={selectedVlogSlug} vlogs={vlogs} setActiveTab={setActiveTab} />}
        {activeTab === 'notifications' && <NotificationsView notifications={notifications} />}
        {activeTab === 'contact' && <ContactView showToast={showToast} />}
        {activeTab === 'login' && <LoginView setCurrentUser={setCurrentUser} setAuthRole={setAuthRole} setActiveTab={setActiveTab} showToast={showToast} />}
        {activeTab === 'register' && <RegisterView setActiveTab={setActiveTab} setCurrentUser={setCurrentUser} showToast={showToast} courses={courses} />}
        {activeTab === 'student-dashboard' && currentUser && <StudentDashboard currentUser={currentUser} courses={courses} materials={materials} examMarks={examMarks} vivaMarks={vivaMarks} notifications={notifications} setActiveTab={setActiveTab} showToast={showToast} />}
        {activeTab === 'admin-dashboard' && currentUser?.role === 'admin' && <AdminDashboard students={students} courses={courses} materials={materials} examMarks={examMarks} vivaMarks={vivaMarks} notifications={notifications} vlogs={vlogs} projects={projects} fetchData={fetchData} showToast={showToast} />}
      </main>

      {/* Footer */}
      <footer className="bg-[#07152F] text-slate-300 pt-16 pb-12 border-t border-blue-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#2563EB] flex items-center justify-center text-white font-bold">
                SMS
              </div>
              <span className="text-lg font-extrabold text-white tracking-wide">SISCO MEDIA SCHOOL</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Where Creativity Meets AI. Where Skills Become Careers. Kerala’s Next-Generation AI, Digital Marketing, Multimedia & Creative Media Academy.
            </p>
            <div className="text-sm text-blue-400 font-semibold flex items-center gap-2">
              <Phone className="w-4 h-4" /> WhatsApp / Enquiries: 8089412111
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 tracking-wide text-sm uppercase">Quick Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              <li><button onClick={() => setActiveTab('home')} className="hover:text-blue-400 transition">Home</button></li>
              <li><button onClick={() => setActiveTab('about')} className="hover:text-blue-400 transition">About Us</button></li>
              <li><button onClick={() => setActiveTab('courses')} className="hover:text-blue-400 transition">Courses & Diploma</button></li>
              <li><button onClick={() => setActiveTab('projects')} className="hover:text-blue-400 transition">Student Projects</button></li>
              <li><button onClick={() => setActiveTab('vlog')} className="hover:text-blue-400 transition">SEO Vlog</button></li>
              <li><button onClick={() => setActiveTab('contact')} className="hover:text-blue-400 transition">Contact Campuses</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 tracking-wide text-sm uppercase">Our Campuses</h4>
            <div className="space-y-4 text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Calicut Campus</strong>
                  <span>Kerala, India</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Perinthalmanna Campus</strong>
                  <span>Malappuram, Kerala</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 tracking-wide text-sm uppercase">Student Portal</h4>
            <p className="text-sm text-slate-400 mb-4">Access study materials, exam marks, viva results and student announcements.</p>
            <button
              onClick={() => setActiveTab('login')}
              className="w-full bg-[#2563EB] hover:bg-blue-600 text-white font-bold py-2.5 rounded-xl text-sm transition shadow-lg shadow-blue-600/30"
            >
              Student Portal Login
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-slate-800 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>©️ Sisco Media School. All Rights Reserved. Part of Sisco Institute (17+ Years of Excellence).</p>
          <div className="flex items-center gap-6">
            <a href="https://wa.me/918089412111" target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">WhatsApp Enquiry: 8089412111</a>
            <button onClick={() => setActiveTab('login')} className="hover:text-slate-300">Admin Login</button>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ==================== HOME VIEW ====================
function HomeView({ setActiveTab, courses, projects, vlogs }: any) {
  const featuredDiploma = courses[0] || {
    title: '8-Month Full Stack AI Digital Marketing & Multimedia Diploma',
    description: 'Flagship diploma designed for students who want to build careers in modern digital media, advertising, marketing, design, video production and AI.',
    duration: '8 Months'
  };

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-[#07152F] via-[#0B1F4B] to-[#07152F] text-white py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#2563EB_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 px-4 py-2 rounded-full text-blue-400 text-xs font-bold tracking-wider uppercase">
              <Sparkles className="w-4 h-4" /> Kerala’s Next-Gen Creative Media Academy
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Build Your Future in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">AI, Digital Marketing</span> & Creative Media
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed max-w-2xl">
              Learn design, video production, AI, digital marketing, VFX, UI/UX and freelancing through practical, industry-oriented training across Calicut & Perinthalmanna.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => setActiveTab('courses')}
                className="bg-[#2563EB] hover:bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-base shadow-xl shadow-blue-600/30 transition flex items-center gap-3"
              >
                <span>Explore Courses</span>
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => setActiveTab('register')}
                className="bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-white px-8 py-4 rounded-2xl font-bold text-base transition"
              >
                Join Sisco Media School
              </button>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border border-blue-500/30 shadow-2xl shadow-blue-900/50 bg-slate-900">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                alt="Students learning AI and Multimedia"
                className="w-full h-[400px] object-cover opacity-85 hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07152F] via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-[#0B1F4B]/90 backdrop-blur-md border border-blue-500/30">
                <div className="text-blue-400 text-xs font-bold uppercase tracking-wider mb-1">Flagship Program</div>
                <div className="text-white font-bold text-lg">8-Month AI & Multimedia Diploma</div>
                <div className="text-slate-300 text-xs mt-1">100% Practical Training + 30+ AI Tools</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust / Stats Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 grid grid-cols-2 md:grid-cols-5 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-slate-100">
          <div className="pt-4 md:pt-0">
            <div className="text-3xl lg:text-4xl font-extrabold text-[#2563EB]">17+ Years</div>
            <div className="text-xs lg:text-sm font-semibold text-slate-600 mt-1">Professional Education Experience</div>
          </div>
          <div className="pt-4 md:pt-0">
            <div className="text-3xl lg:text-4xl font-extrabold text-[#2563EB]">8 Months</div>
            <div className="text-xs lg:text-sm font-semibold text-slate-600 mt-1">Full Stack AI Diploma</div>
          </div>
          <div className="pt-4 md:pt-0">
            <div className="text-3xl lg:text-4xl font-extrabold text-[#2563EB]">30+</div>
            <div className="text-xs lg:text-sm font-semibold text-slate-600 mt-1">AI Tools Exposure</div>
          </div>
          <div className="pt-4 md:pt-0">
            <div className="text-3xl lg:text-4xl font-extrabold text-[#2563EB]">2</div>
            <div className="text-xs lg:text-sm font-semibold text-slate-600 mt-1">Campuses (Calicut & Perinthalmanna)</div>
          </div>
          <div className="col-span-2 md:col-span-1 pt-4 md:pt-0">
            <div className="text-3xl lg:text-4xl font-extrabold text-[#2563EB]">100%</div>
            <div className="text-xs lg:text-sm font-semibold text-slate-600 mt-1">Practical-Oriented Learning</div>
          </div>
        </div>
      </section>

      {/* About Sisco Media School */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="text-[#2563EB] font-bold text-sm tracking-widest uppercase">About The Academy</div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1F4B] leading-tight">
              Where Creativity Meets AI. Where Skills Become Careers.
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Sisco Media School is a specialized media academy under Sisco Institute, an educational institution with 17 years of experience in professional education and skill development. We have state-of-the-art campuses in Calicut and Perinthalmanna.
            </p>
            <div className="p-6 rounded-2xl bg-blue-50 border border-blue-100 space-y-3">
              <h3 className="font-bold text-[#0B1F4B] text-base">Our Practical Learning Philosophy</h3>
              <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#2563EB]">
                <span className="bg-white px-3 py-1.5 rounded-lg shadow-sm border border-blue-200">Learn</span>
                <span>→</span>
                <span className="bg-white px-3 py-1.5 rounded-lg shadow-sm border border-blue-200">Create</span>
                <span>→</span>
                <span className="bg-white px-3 py-1.5 rounded-lg shadow-sm border border-blue-200">Practice</span>
                <span>→</span>
                <span className="bg-white px-3 py-1.5 rounded-lg shadow-sm border border-blue-200">Work</span>
                <span>→</span>
                <span className="bg-white px-3 py-1.5 rounded-lg shadow-sm border border-blue-200">Grow</span>
              </div>
            </div>
            <button
              onClick={() => setActiveTab('about')}
              className="inline-flex items-center gap-2 text-[#2563EB] font-bold hover:underline"
            >
              <span>Read more about our campuses and training model</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=500&q=80" alt="Students in studio" className="rounded-3xl shadow-lg h-64 object-cover w-full" />
            <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=500&q=80" alt="Video production" className="rounded-3xl shadow-lg h-64 object-cover w-full mt-8" />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-slate-100 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="text-[#2563EB] font-bold text-sm tracking-widest uppercase">Why Choose Us</div>
            <h2 className="text-3xl font-extrabold text-[#0B1F4B]">Next-Generation Creative & AI Training</h2>
            <p className="text-slate-600">Designed for students and professionals looking for practical, career-oriented education.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: BookOpen, title: 'Practical Learning', desc: 'Learn by creating real projects instead of focusing only on theory.' },
              { icon: Sparkles, title: 'AI-Powered Education', desc: 'Explore modern AI tools and AI-assisted creative workflows.' },
              { icon: TrendingUp, title: 'Industry Skills', desc: 'Master graphic design, video production, digital marketing and VFX.' },
              { icon: Laptop, title: 'Professional Software', desc: 'Training includes industry-standard creative and marketing tools.' },
              { icon: Users, title: 'Real Project Experience', desc: 'Gain practical exposure through client-oriented projects.' },
              { icon: Award, title: 'Portfolio Development', desc: 'Build projects that form part of a professional portfolio.' },
              { icon: Briefcase, title: 'Freelancing Skills', desc: 'Learn client communication, proposals, pricing and project management.' },
              { icon: GraduationCap, title: 'Career-Oriented', desc: 'Develop a combination of creative, technical and marketing skills.' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-7 rounded-3xl shadow-sm border border-slate-200/60 hover:shadow-xl hover:border-blue-500/30 transition duration-300 group">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#2563EB] flex items-center justify-center mb-5 group-hover:bg-[#2563EB] group-hover:text-white transition">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#0B1F4B] mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Diploma Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-gradient-to-r from-[#0B1F4B] to-[#07152F] rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none"></div>
          <div className="max-w-3xl space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 px-4 py-1.5 rounded-full text-blue-300 text-xs font-bold uppercase tracking-wider">
              Flagship Diploma Program
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold">{featuredDiploma.title}</h2>
            <p className="text-slate-300 text-base leading-relaxed">
              {featuredDiploma.description}
            </p>
            <div className="flex flex-wrap gap-6 pt-2 text-sm">
              <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/10">
                <span className="text-blue-300 block text-xs">Duration</span>
                <strong className="text-base">{featuredDiploma.duration}</strong>
              </div>
              <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/10">
                <span className="text-blue-300 block text-xs">Learning Mode</span>
                <strong className="text-base">Practical-Oriented</strong>
              </div>
              <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/10">
                <span className="text-blue-300 block text-xs">Core Focus</span>
                <strong className="text-base">AI + Digital Marketing + Multimedia</strong>
              </div>
            </div>
            <div className="pt-4 flex flex-wrap gap-4">
              <button
                onClick={() => setActiveTab('courses')}
                className="bg-[#2563EB] hover:bg-blue-600 text-white px-6 py-3.5 rounded-xl font-bold text-sm transition shadow-lg shadow-blue-600/40"
              >
                View Full Course Syllabus
              </button>
              <button
                onClick={() => setActiveTab('register')}
                className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-6 py-3.5 rounded-xl font-bold text-sm transition"
              >
                Apply Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Student Projects Gallery Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-end mb-10">
          <div>
            <div className="text-[#2563EB] font-bold text-sm tracking-widest uppercase mb-2">Student Gallery</div>
            <h2 className="text-3xl font-extrabold text-[#0B1F4B]">Explore Student Masterpieces</h2>
          </div>
          <button
            onClick={() => setActiveTab('projects')}
            className="hidden sm:inline-flex items-center gap-2 text-[#2563EB] font-bold hover:underline"
          >
            <span>View all projects</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.slice(0, 4).map((p: any) => (
            <div key={p.id} className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition duration-300 group">
              <div className="h-52 overflow-hidden relative">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                <span className="absolute top-4 left-4 bg-[#0B1F4B]/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full">
                  {p.category}
                </span>
              </div>
              <div className="p-5 space-y-2">
                <h3 className="font-bold text-[#0B1F4B] text-base line-clamp-1">{p.title}</h3>
                <p className="text-xs text-slate-500 line-clamp-2">{p.description}</p>
                <div className="text-xs font-semibold text-[#2563EB] pt-2">By {p.studentName}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call To Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-[#2563EB] text-white rounded-3xl p-10 text-center space-y-6 shadow-xl shadow-blue-500/20">
          <h2 className="text-3xl sm:text-4xl font-extrabold">Ready to Build Your Career in Media & AI?</h2>
          <p className="max-w-2xl mx-auto text-blue-100 text-sm sm:text-base">
            Join Sisco Media School at Calicut or Perinthalmanna. Get trained on industry tools and 30+ AI technologies.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <button
              onClick={() => setActiveTab('register')}
              className="bg-white text-[#2563EB] hover:bg-slate-100 px-8 py-3.5 rounded-xl font-bold text-sm shadow-lg transition"
            >
              Register Now
            </button>
            <a
              href="https://wa.me/918089412111"
              target="_blank"
              rel="noreferrer"
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow-lg transition flex items-center gap-2"
            >
              <span>WhatsApp Chat (8089412111)</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

// ==================== ABOUT VIEW ====================
function AboutView() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="text-[#2563EB] font-bold text-sm tracking-widest uppercase">About Sisco Media School</div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0B1F4B]">Where Creativity Meets AI</h1>
        <p className="text-slate-600 text-lg">
          Kerala’s Next-Generation AI, Digital Marketing, Multimedia & Creative Media Academy backed by 17 years of educational excellence.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-slate-700 leading-relaxed">
          <p>
            Sisco Media School is a specialized media academy under Sisco Institute, an established educational institution with over 17 years of experience in professional skill development.
          </p>
          <p>
            We focus on preparing students for rapidly evolving industries including creative media, digital marketing, graphic design, video production, AI tools, multimedia, and freelancing.
          </p>
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-bold text-[#0B1F4B] text-lg">Our Campus Locations</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-100">
                <strong className="text-[#0B1F4B] block mb-1">Calicut Campus</strong>
                <p className="text-xs text-slate-600">Equipped with state-of-the-art production studios, design labs and high-end workstations.</p>
              </div>
              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-100">
                <strong className="text-[#0B1F4B] block mb-1">Perinthalmanna Campus</strong>
                <p className="text-xs text-slate-600">Advanced creative training facility empowering students in Malappuram and surrounding regions.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=500&q=80" alt="Classroom" className="rounded-3xl shadow-lg w-full h-72 object-cover" />
          <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=500&q=80" alt="Discussion" className="rounded-3xl shadow-lg w-full h-72 object-cover mt-8" />
        </div>
      </div>
    </div>
  );
}

// ==================== COURSES VIEW ====================
function CoursesView({ courses, setActiveTab }: any) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="text-[#2563EB] font-bold text-sm tracking-widest uppercase">Academic Programs</div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0B1F4B]">Our Courses & Diplomas</h1>
        <p className="text-slate-600 text-lg">
          Practical, industry-aligned training programs built for high-demand careers in creative media and AI.
        </p>
      </div>

      <div className="space-y-12">
        {courses.map((course: any) => (
          <div key={course.id} className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden p-8 sm:p-10 space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="space-y-2">
                <span className="bg-blue-100 text-[#2563EB] text-xs font-bold px-3 py-1.5 rounded-full">
                  {course.duration} • {course.learningMode}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F4B]">{course.title}</h2>
                <p className="text-slate-600 text-sm max-w-3xl">{course.description}</p>
              </div>
              <button
                onClick={() => setActiveTab('register')}
                className="bg-[#2563EB] hover:bg-blue-600 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-blue-500/30 transition shrink-0"
              >
                Apply for Course
              </button>
            </div>

            <div className="border-t border-slate-100 pt-8">
              <h3 className="font-bold text-[#0B1F4B] mb-6 text-base uppercase tracking-wider">Course Modules & Curriculum</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {course.modules?.map((m: any, idx: number) => (
                  <div key={idx} className="bg-slate-50 p-5 rounded-2xl border border-slate-200/70 space-y-3">
                    <h4 className="font-bold text-[#2563EB] text-base">{m.title}</h4>
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      {m.topics?.map((topic: string, tIdx: number) => (
                        <li key={tIdx} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==================== PROJECTS VIEW ====================
function ProjectsView({ projects }: any) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', 'Branding', 'Video', 'UI/UX', 'AI Creations'];

  const filtered = selectedCategory === 'All' ? projects : projects.filter((p: any) => p.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="text-[#2563EB] font-bold text-sm tracking-widest uppercase">Student Gallery</div>
        <h1 className="text-4xl font-extrabold text-[#0B1F4B]">Student Masterpieces & Portfolio Work</h1>
        <p className="text-slate-600">Explore real projects created by students at Sisco Media School.</p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2.5 rounded-xl text-sm font-bold transition ${selectedCategory === cat ? 'bg-[#2563EB] text-white shadow-md shadow-blue-500/30' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((p: any) => (
          <div key={p.id} className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition duration-300 group">
            <div className="h-64 overflow-hidden relative">
              <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
              <span className="absolute top-4 left-4 bg-[#0B1F4B]/90 backdrop-blur-md text-white text-xs font-bold px-3.5 py-1.5 rounded-full">
                {p.category}
              </span>
            </div>
            <div className="p-6 space-y-3">
              <h3 className="font-extrabold text-[#0B1F4B] text-lg">{p.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{p.description}</p>
              <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-xs">
                <span className="font-bold text-[#2563EB]">Created by {p.studentName}</span>
                <span className="text-slate-400">{p.createdAt}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==================== VLOG VIEW ====================
function VlogView({ vlogs, onSelectVlog }: any) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="text-[#2563EB] font-bold text-sm tracking-widest uppercase">SEO Blog & Insights</div>
        <h1 className="text-4xl font-extrabold text-[#0B1F4B]">Sisco Media & AI Vlog</h1>
        <p className="text-slate-600">Expert articles on AI tools, digital marketing, video editing, UI/UX, and creative careers.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {vlogs.map((v: any) => (
          <div
            key={v.id}
            onClick={() => onSelectVlog(v.slug)}
            className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition duration-300 cursor-pointer group flex flex-col"
          >
            <div className="h-52 overflow-hidden relative">
              <img src={v.featuredImage} alt={v.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                {v.category}
              </span>
            </div>
            <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="text-xs text-slate-400">{v.publishedAt} • By {v.author}</div>
                <h3 className="font-bold text-[#0B1F4B] text-lg group-hover:text-[#2563EB] transition line-clamp-2">{v.title}</h3>
                <p className="text-slate-600 text-sm line-clamp-3">{v.excerpt}</p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#2563EB]">
                <span>Read Full Article</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==================== VLOG DETAIL VIEW ====================
function VlogDetailView({ slug, vlogs, setActiveTab }: any) {
  const vlog = vlogs.find((v: any) => v.slug === slug) || vlogs[0];

  if (!vlog) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold">Article not found</h2>
        <button onClick={() => setActiveTab('vlog')} className="text-[#2563EB] font-bold underline">Back to Vlog</button>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
      <button onClick={() => setActiveTab('vlog')} className="text-sm font-bold text-[#2563EB] flex items-center gap-1 hover:underline">
        ← Back to Vlog Articles
      </button>

      <div className="space-y-4">
        <span className="bg-blue-100 text-[#2563EB] text-xs font-bold px-3.5 py-1.5 rounded-full inline-block">
          {vlog.category}
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B1F4B] leading-tight">
          {vlog.title}
        </h1>
        <div className="flex items-center gap-4 text-sm text-slate-500 pt-2">
          <span>Published on {vlog.publishedAt}</span>
          <span>•</span>
          <span>Author: {vlog.author}</span>
        </div>
      </div>

      <div className="rounded-3xl overflow-hidden shadow-xl h-[400px]">
        <img src={vlog.featuredImage} alt={vlog.title} className="w-full h-full object-cover" />
      </div>

      <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed space-y-6 text-base sm:text-lg whitespace-pre-line">
        {vlog.content}
      </div>

      <div className="pt-10 border-t border-slate-200 flex justify-between items-center">
        <button onClick={() => setActiveTab('vlog')} className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-3 rounded-xl font-bold text-sm transition">
          More Articles
        </button>
        <a
          href="https://wa.me/918089412111"
          target="_blank"
          rel="noreferrer"
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg transition flex items-center gap-2"
        >
          <Share2 className="w-4 h-4" /> Share on WhatsApp
        </a>
      </div>
    </article>
  );
}

// ==================== NOTIFICATIONS VIEW ====================
function NotificationsView({ notifications }: any) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
      <div className="text-center space-y-3">
        <div className="text-[#2563EB] font-bold text-sm tracking-widest uppercase">Announcements</div>
        <h1 className="text-4xl font-extrabold text-[#0B1F4B]">Student Notifications</h1>
        <p className="text-slate-600">Important updates, exam schedules, and material announcements.</p>
      </div>

      <div className="space-y-4">
        {notifications.map((n: any) => (
          <div key={n.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3 hover:border-blue-300 transition">
            <div className="flex justify-between items-start gap-4">
              <h3 className="font-extrabold text-lg text-[#0B1F4B]">{n.title}</h3>
              <span className="bg-blue-50 text-[#2563EB] text-xs font-bold px-3 py-1 rounded-full shrink-0">
                {n.targetCampus}
              </span>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">{n.message}</p>
            <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-xs text-slate-400">
              <span>Target: {n.targetCourse}</span>
              <span>{n.createdAt.split('T')[0]}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==================== CONTACT VIEW ====================
function ContactView({ showToast }: any) {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', course: '8-Month Diploma', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      showToast('Enquiry sent successfully! Our team will contact you shortly.');
      setFormData({ name: '', email: '', phone: '', course: '8-Month Diploma', message: '' });
    } catch {
      showToast('Error sending enquiry. Please WhatsApp us directly.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="text-[#2563EB] font-bold text-sm tracking-widest uppercase">Get in Touch</div>
        <h1 className="text-4xl font-extrabold text-[#0B1F4B]">Contact Sisco Media School</h1>
        <p className="text-slate-600">Reach out to our campuses in Calicut or Perinthalmanna.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#0B1F4B] text-white p-8 rounded-3xl shadow-xl space-y-6">
            <h3 className="text-xl font-extrabold">Academy Headquarters</h3>
            
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-400 shrink-0 mt-1" />
                <div>
                  <strong className="block text-white">Calicut Campus</strong>
                  <span className="text-slate-300">Kerala, India</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-400 shrink-0 mt-1" />
                <div>
                  <strong className="block text-white">Perinthalmanna Campus</strong>
                  <span className="text-slate-300">Malappuram District, Kerala</span>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <Phone className="w-5 h-5 text-blue-400 shrink-0" />
                <div>
                  <strong className="block text-white">WhatsApp & Enquiries</strong>
                  <span className="text-blue-300 font-bold text-base">8089412111</span>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-blue-900">
              <a
                href="https://wa.me/918089412111"
                target="_blank"
                rel="noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl text-sm transition shadow-lg flex items-center justify-center gap-2"
              >
                <span>Chat on WhatsApp Now</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <h3 className="text-2xl font-extrabold text-[#0B1F4B]">Send an Enquiry</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Rahul Kumar"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2563EB]"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Email Address</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="rahul@gmail.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2563EB]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="9876543210"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2563EB]"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Course Interested In</label>
                <select
                  value={formData.course}
                  onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2563EB]"
                >
                  <option value="8-Month Diploma">8-Month AI & Multimedia Diploma</option>
                  <option value="AI & Digital Marketing">Certificate in AI & Digital Marketing</option>
                  <option value="Video Production">Certificate in Video Production & Editing</option>
                  <option value="Graphic Designing">Certificate in Graphic Designing</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Message / Questions</label>
              <textarea
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="I would like to know batch timings and fee structure..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2563EB]"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-[#2563EB] hover:bg-blue-600 text-white font-bold py-4 rounded-xl text-base shadow-lg shadow-blue-500/30 transition"
            >
              Send Enquiry
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// ==================== LOGIN VIEW ====================
function LoginView({ setCurrentUser, setAuthRole, setActiveTab, showToast }: any) {
  const [identifier, setIdentifier] = useState('student@siscomediaschool.com');
  const [password, setPassword] = useState('student123');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailOrStudentId: identifier, password })
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Login failed');
        return;
      }
      setCurrentUser(data.user);
      setAuthRole(data.user.role);
      showToast(`Welcome back, ${data.user.name}!`);
      setActiveTab(data.user.role === 'admin' ? 'admin-dashboard' : 'student-dashboard');
    } catch {
      setError('Connection error. Please try again.');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-20">
      <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#2563EB] text-white flex items-center justify-center mx-auto shadow-lg shadow-blue-500/30">
            <Shield className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#0B1F4B]">Student & Admin Login</h1>
          <p className="text-xs text-slate-500">Access your portal, study materials and exam results.</p>
        </div>

        {error && <div className="p-3 rounded-xl bg-red-50 text-red-600 text-xs font-semibold">{error}</div>}

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Student ID or Email</label>
            <input
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="SMS2026001 or email@domain.com"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2563EB]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2563EB]"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#2563EB] hover:bg-blue-600 text-white font-bold py-3.5 rounded-xl text-sm shadow-lg shadow-blue-500/30 transition"
          >
            Login to Portal
          </button>
        </form>

        <div className="pt-4 border-t border-slate-100 text-center space-y-3 text-xs text-slate-600">
          <p>Demo Admin: <code className="bg-slate-100 px-2 py-1 rounded text-[#2563EB]">admin@siscomediaschool.com</code> / <code className="bg-slate-100 px-2 py-1 rounded text-[#2563EB]">admin123</code></p>
          <p>Demo Student: <code className="bg-slate-100 px-2 py-1 rounded text-[#2563EB]">rahul@gmail.com</code> / <code className="bg-slate-100 px-2 py-1 rounded text-[#2563EB]">student123</code></p>
          <div className="pt-2">
            Don't have an account?{' '}
            <button onClick={() => setActiveTab('register')} className="text-[#2563EB] font-bold hover:underline">
              Register Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== REGISTER VIEW ====================
function RegisterView({ setActiveTab, setCurrentUser, showToast, courses }: any) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    dateOfBirth: '2004-01-01',
    gender: 'Male',
    address: '',
    courseId: courses[0]?.id || 'c-diploma-1',
    campus: 'Calicut'
  });
  const [error, setError] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Registration failed');
        return;
      }
      setCurrentUser(data.user);
      showToast(`Account created successfully! Student ID: ${data.user.studentId}`);
      setActiveTab('student-dashboard');
    } catch {
      setError('Registration error. Please try again.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-extrabold text-[#0B1F4B]">Student Registration</h1>
          <p className="text-sm text-slate-500">Create your Sisco Media School student account and get your unique Student ID.</p>
        </div>

        {error && <div className="p-3 rounded-xl bg-red-50 text-red-600 text-xs font-semibold">{error}</div>}

        <form onSubmit={handleRegister} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Full Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Rahul Kumar"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2563EB]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Email Address</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="rahul@gmail.com"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2563EB]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Phone Number</label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="9876543210"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2563EB]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Password</label>
              <input
                type="password"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2563EB]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Date of Birth</label>
              <input
                type="date"
                required
                value={formData.dateOfBirth}
                onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2563EB]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Campus</label>
              <select
                value={formData.campus}
                onChange={(e) => setFormData({ ...formData, campus: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2563EB]"
              >
                <option value="Calicut">Calicut Campus</option>
                <option value="Perinthalmanna">Perinthalmanna Campus</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Course</label>
              <select
                value={formData.courseId}
                onChange={(e) => setFormData({ ...formData, courseId: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2563EB]"
              >
                {courses.map((c: any) => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Address</label>
            <textarea
              rows={2}
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="Your residential address in Kerala..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2563EB]"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-[#2563EB] hover:bg-blue-600 text-white font-bold py-4 rounded-xl text-base shadow-lg shadow-blue-500/30 transition"
          >
            Create Student Account
          </button>
        </form>
      </div>
    </div>
  );
}

// ==================== STUDENT DASHBOARD ====================
function StudentDashboard({ currentUser, courses, materials, examMarks, vivaMarks, notifications, setActiveTab, showToast }: any) {
  const [activeSubTab, setActiveSubTab] = useState<'overview' | 'materials' | 'exams' | 'viva' | 'notifications' | 'profile'>('overview');

  const myExams = examMarks.filter((em: any) => em.studentId === currentUser.studentId);
  const myViva = vivaMarks.filter((vm: any) => vm.studentId === currentUser.studentId);
  const myCourse = courses.find((c: any) => c.id === currentUser.courseId) || courses[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Sidebar */}
      <div className="lg:col-span-3 space-y-3">
        <div className="bg-[#0B1F4B] text-white p-6 rounded-3xl shadow-xl space-y-4">
          <div className="flex items-center gap-3">
            <img src={currentUser.profilePhoto} alt="" className="w-12 h-12 rounded-full object-cover border-2 border-blue-400" />
            <div>
              <h3 className="font-extrabold text-sm line-clamp-1">{currentUser.name}</h3>
              <span className="text-xs text-blue-300 font-mono">{currentUser.studentId}</span>
            </div>
          </div>
          <div className="pt-2 border-t border-blue-900 text-xs space-y-1 text-slate-300">
            <div>Campus: <strong className="text-white">{currentUser.campus}</strong></div>
            <div>Status: <span className="text-emerald-400 font-bold uppercase">{currentUser.status}</span></div>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-3 space-y-1 font-medium text-sm">
          {[
            { id: 'overview', label: 'Dashboard Overview', icon: TrendingUp },
            { id: 'materials', label: 'Study Materials & Books', icon: BookOpen },
            { id: 'exams', label: 'Exam Marks', icon: Award },
            { id: 'viva', label: 'Viva Results', icon: CheckCircle },
            { id: 'notifications', label: 'Notifications', icon: Bell },
            { id: 'profile', label: 'My Profile', icon: Users }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSubTab(item.id as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition ${activeSubTab === item.id ? 'bg-[#2563EB] text-white shadow-md' : 'text-slate-700 hover:bg-slate-100'}`}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="lg:col-span-9 space-y-8">
        {activeSubTab === 'overview' && (
          <div className="space-y-8">
            <div className="bg-gradient-to-r from-[#0B1F4B] to-[#2563EB] text-white p-8 rounded-3xl shadow-xl space-y-3">
              <div className="text-blue-200 text-xs font-bold uppercase tracking-wider">Welcome back</div>
              <h1 className="text-3xl font-extrabold">{currentUser.name} 👋</h1>
              <p className="text-slate-200 text-sm">
                Enrolled in <strong className="text-white">{myCourse?.title}</strong> at Sisco Media School {currentUser.campus} Campus.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                <div className="text-xs text-slate-500 font-semibold uppercase">Exam Scores</div>
                <div className="text-3xl font-extrabold text-[#0B1F4B]">{myExams.length > 0 ? `${myExams[0].marksObtained}/${myExams[0].maximumMarks}` : 'N/A'}</div>
                <p className="text-xs text-emerald-600 font-medium">Published & Verified</p>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                <div className="text-xs text-slate-500 font-semibold uppercase">Study Materials</div>
                <div className="text-3xl font-extrabold text-[#0B1F4B]">{materials.length}</div>
                <p className="text-xs text-blue-600 font-medium">Available for Download</p>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                <div className="text-xs text-slate-500 font-semibold uppercase">Notifications</div>
                <div className="text-3xl font-extrabold text-[#0B1F4B]">{notifications.length}</div>
                <p className="text-xs text-blue-600 font-medium">Unread Announcements</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              <h3 className="text-xl font-extrabold text-[#0B1F4B]">Quick Access Portal</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => setActiveSubTab('materials')}
                  className="p-5 rounded-2xl bg-blue-50 hover:bg-blue-100 border border-blue-100 text-left transition flex items-center justify-between"
                >
                  <div>
                    <h4 className="font-bold text-[#0B1F4B] mb-1">Study Materials & Textbooks</h4>
                    <p className="text-xs text-slate-600">Download PDF notes and design assets.</p>
                  </div>
                  <Download className="w-6 h-6 text-[#2563EB]" />
                </button>
                <button
                  onClick={() => setActiveSubTab('exams')}
                  className="p-5 rounded-2xl bg-blue-50 hover:bg-blue-100 border border-blue-100 text-left transition flex items-center justify-between"
                >
                  <div>
                    <h4 className="font-bold text-[#0B1F4B] mb-1">Exam & Viva Results</h4>
                    <p className="text-xs text-slate-600">View your marks and assessment percentages.</p>
                  </div>
                  <Award className="w-6 h-6 text-[#2563EB]" />
                </button>
              </div>
            </div>
          </div>
        )}

        {activeSubTab === 'materials' && (
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-extrabold text-[#0B1F4B]">Study Materials & Textbooks</h3>
                <p className="text-sm text-slate-500">Secured student download repository.</p>
              </div>
            </div>

            <div className="space-y-4">
              {materials.map((m: any) => (
                <div key={m.id} className="p-5 rounded-2xl border border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-blue-300 transition">
                  <div className="space-y-1">
                    <span className="bg-blue-100 text-[#2563EB] text-xs font-bold px-3 py-1 rounded-full">
                      {m.category} • {m.fileType} ({m.fileSize})
                    </span>
                    <h4 className="font-bold text-[#0B1F4B] text-base">{m.title}</h4>
                    <p className="text-xs text-slate-600">{m.description}</p>
                  </div>
                  <button
                    onClick={() => showToast(`Downloading ${m.title}...`)}
                    className="bg-[#2563EB] hover:bg-blue-600 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md transition flex items-center gap-2 shrink-0"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSubTab === 'exams' && (
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-2xl font-extrabold text-[#0B1F4B]">Exam Marks & Scores</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                  <tr>
                    <th className="p-4">Subject</th>
                    <th className="p-4">Exam Name</th>
                    <th className="p-4">Marks Obtained</th>
                    <th className="p-4">Max Marks</th>
                    <th className="p-4">Percentage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {myExams.map((em: any) => {
                    const pct = Math.round((em.marksObtained / em.maximumMarks) * 100);
                    return (
                      <tr key={em.id} className="hover:bg-slate-50">
                        <td className="p-4 font-bold text-[#0B1F4B]">{em.subject}</td>
                        <td className="p-4 text-slate-600">{em.examName}</td>
                        <td className="p-4 font-bold text-[#2563EB]">{em.marksObtained}</td>
                        <td className="p-4 text-slate-600">{em.maximumMarks}</td>
                        <td className="p-4 font-extrabold text-emerald-600">{pct}%</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeSubTab === 'viva' && (
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-2xl font-extrabold text-[#0B1F4B]">Viva Assessment Results</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                  <tr>
                    <th className="p-4">Module</th>
                    <th className="p-4">Marks Obtained</th>
                    <th className="p-4">Max Marks</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {myViva.map((vm: any) => (
                    <tr key={vm.id} className="hover:bg-slate-50">
                      <td className="p-4 font-bold text-[#0B1F4B]">{vm.module}</td>
                      <td className="p-4 font-bold text-[#2563EB]">{vm.marksObtained}</td>
                      <td className="p-4 text-slate-600">{vm.maximumMarks}</td>
                      <td className="p-4"><span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full">{vm.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeSubTab === 'notifications' && (
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-2xl font-extrabold text-[#0B1F4B]">Student Notifications</h3>
            <div className="space-y-4">
              {notifications.map((n: any) => (
                <div key={n.id} className="p-5 rounded-2xl bg-blue-50/50 border border-blue-100 space-y-2">
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-[#0B1F4B] text-base">{n.title}</h4>
                    <span className="text-xs text-slate-400">{n.createdAt.split('T')[0]}</span>
                  </div>
                  <p className="text-slate-600 text-sm">{n.message}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSubTab === 'profile' && (
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-2xl font-extrabold text-[#0B1F4B]">My Profile Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div className="space-y-1">
                <span className="text-slate-400 text-xs font-bold uppercase">Full Name</span>
                <p className="font-bold text-[#0B1F4B] text-base">{currentUser.name}</p>
              </div>
              <div className="space-y-1">
                <span className="text-slate-400 text-xs font-bold uppercase">Student ID</span>
                <p className="font-mono font-bold text-[#2563EB] text-base">{currentUser.studentId}</p>
              </div>
              <div className="space-y-1">
                <span className="text-slate-400 text-xs font-bold uppercase">Email Address</span>
                <p className="font-semibold text-slate-700">{currentUser.email}</p>
              </div>
              <div className="space-y-1">
                <span className="text-slate-400 text-xs font-bold uppercase">Phone Number</span>
                <p className="font-semibold text-slate-700">{currentUser.phone}</p>
              </div>
              <div className="space-y-1">
                <span className="text-slate-400 text-xs font-bold uppercase">Campus</span>
                <p className="font-semibold text-slate-700">{currentUser.campus} Campus</p>
              </div>
              <div className="space-y-1">
                <span className="text-slate-400 text-xs font-bold uppercase">Date of Birth</span>
                <p className="font-semibold text-slate-700">{currentUser.dateOfBirth}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ==================== ADMIN DASHBOARD ====================
function AdminDashboard({ students, courses, materials, examMarks, vivaMarks, notifications, vlogs, projects, fetchData, showToast }: any) {
  const [adminTab, setAdminTab] = useState<'students' | 'marks' | 'materials' | 'notifications' | 'vlogs' | 'projects'>('students');

  // New Student modal state
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [newStudent, setNewStudent] = useState({ name: '', email: '', phone: '', campus: 'Calicut', courseId: courses[0]?.id || '' });

  // New Material modal state
  const [showAddMaterial, setShowAddMaterial] = useState(false);
  const [newMat, setNewMat] = useState({ title: '', description: '', category: 'Text Books', fileType: 'PDF', fileSize: '10 MB' });

  // New Mark modal state
  const [showAddMark, setShowAddMark] = useState(false);
  const [newMark, setNewMark] = useState({ studentId: students[0]?.studentId || 'SMS2026001', subject: 'Graphic Designing', examName: 'Mid-Term Exam', marksObtained: 90, maximumMarks: 100 });

  // New Notification modal state
  const [showAddNotif, setShowAddNotif] = useState(false);
  const [newNotif, setNewNotif] = useState({ title: '', message: '', targetCourse: 'All Courses', targetCampus: 'All Campuses' });

  // New Vlog modal state
  const [showAddVlog, setShowAddVlog] = useState(false);
  const [newVlog, setNewVlog] = useState({ title: '', slug: '', category: 'AI Tools', excerpt: '', content: '', author: 'Sisco Admin', featuredImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80' });

  const handleCreateStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/students', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newStudent)
    });
    setShowAddStudent(false);
    fetchData();
    showToast('Student added successfully.');
  };

  const handleCreateMaterial = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/materials', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...newMat, published: true, fileUrl: '/assets/docs/sample.pdf', uploadedBy: 'Admin' })
    });
    setShowAddMaterial(false);
    fetchData();
    showToast('Study material uploaded successfully.');
  };

  const handleCreateMark = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/exam-marks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...newMark, published: true })
    });
    setShowAddMark(false);
    fetchData();
    showToast('Exam mark published successfully.');
  };

  const handleCreateNotification = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/notifications', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...newNotif, createdBy: 'Admin', published: true })
    });
    setShowAddNotif(false);
    fetchData();
    showToast('Notification published successfully.');
  };

  const handleCreateVlog = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/vlogs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...newVlog, status: 'published', metaTitle: newVlog.title, metaDescription: newVlog.excerpt })
    });
    setShowAddVlog(false);
    fetchData();
    showToast('Vlog article published successfully.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="bg-[#0B1F4B] text-white p-8 rounded-3xl shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <span className="bg-blue-500/20 text-blue-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Secure Admin Panel</span>
          <h1 className="text-3xl font-extrabold mt-2">Sisco Management Dashboard</h1>
          <p className="text-slate-300 text-sm mt-1">Manage students, exam marks, study materials, notifications and vlog posts.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="bg-white/10 px-4 py-2.5 rounded-2xl text-center">
            <span className="text-xs text-blue-300 block">Total Students</span>
            <strong className="text-xl">{students.length}</strong>
          </div>
          <div className="bg-white/10 px-4 py-2.5 rounded-2xl text-center">
            <span className="text-xs text-blue-300 block">Materials</span>
            <strong className="text-xl">{materials.length}</strong>
          </div>
          <div className="bg-white/10 px-4 py-2.5 rounded-2xl text-center">
            <span className="text-xs text-blue-300 block">Vlogs</span>
            <strong className="text-xl">{vlogs.length}</strong>
          </div>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
        {[
          { id: 'students', label: 'Students Management' },
          { id: 'marks', label: 'Exam & Viva Marks' },
          { id: 'materials', label: 'Study Materials' },
          { id: 'notifications', label: 'Notifications' },
          { id: 'vlogs', label: 'Vlog CMS' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setAdminTab(tab.id as any)}
            className={`px-5 py-2.5 rounded-xl text-sm font-bold transition ${adminTab === tab.id ? 'bg-[#2563EB] text-white shadow-md' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Students Management Tab */}
      {adminTab === 'students' && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-2xl font-extrabold text-[#0B1F4B]">Enrolled Students</h3>
            <button
              onClick={() => setShowAddStudent(true)}
              className="bg-[#2563EB] hover:bg-blue-600 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md transition flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Add New Student
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                <tr>
                  <th className="p-4">Student ID</th>
                  <th className="p-4">Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Campus</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {students.map((st: any) => (
                  <tr key={st.id} className="hover:bg-slate-50">
                    <td className="p-4 font-mono font-bold text-[#2563EB]">{st.studentId}</td>
                    <td className="p-4 font-bold text-[#0B1F4B]">{st.name}</td>
                    <td className="p-4 text-slate-600">{st.email}</td>
                    <td className="p-4 text-slate-600">{st.campus}</td>
                    <td className="p-4"><span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full uppercase">{st.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Exam & Viva Marks Tab */}
      {adminTab === 'marks' && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-2xl font-extrabold text-[#0B1F4B]">Exam & Viva Marks Management</h3>
            <button
              onClick={() => setShowAddMark(true)}
              className="bg-[#2563EB] hover:bg-blue-600 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md transition flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Publish Exam Mark
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                <tr>
                  <th className="p-4">Student ID</th>
                  <th className="p-4">Subject</th>
                  <th className="p-4">Exam Name</th>
                  <th className="p-4">Marks</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {examMarks.map((em: any) => (
                  <tr key={em.id} className="hover:bg-slate-50">
                    <td className="p-4 font-mono font-bold text-[#2563EB]">{em.studentId}</td>
                    <td className="p-4 font-bold text-[#0B1F4B]">{em.subject}</td>
                    <td className="p-4 text-slate-600">{em.examName}</td>
                    <td className="p-4 font-bold">{em.marksObtained} / {em.maximumMarks}</td>
                    <td className="p-4"><span className="bg-blue-100 text-[#2563EB] text-xs font-bold px-3 py-1 rounded-full">Published</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Study Materials Tab */}
      {adminTab === 'materials' && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-2xl font-extrabold text-[#0B1F4B]">Study Materials Management</h3>
            <button
              onClick={() => setShowAddMaterial(true)}
              className="bg-[#2563EB] hover:bg-blue-600 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md transition flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Upload Material
            </button>
          </div>

          <div className="space-y-4">
            {materials.map((m: any) => (
              <div key={m.id} className="p-5 rounded-2xl border border-slate-200 flex justify-between items-center">
                <div>
                  <span className="text-xs font-bold text-[#2563EB]">{m.category} • {m.fileType}</span>
                  <h4 className="font-bold text-[#0B1F4B] text-base">{m.title}</h4>
                  <p className="text-xs text-slate-500">{m.description}</p>
                </div>
                <button
                  onClick={async () => {
                    await fetch(`/api/materials/${m.id}`, { method: 'DELETE' });
                    fetchData();
                    showToast('Material deleted.');
                  }}
                  className="p-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-xl transition"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Notifications Tab */}
      {adminTab === 'notifications' && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-2xl font-extrabold text-[#0B1F4B]">Notification Management</h3>
            <button
              onClick={() => setShowAddNotif(true)}
              className="bg-[#2563EB] hover:bg-blue-600 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md transition flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Create Notification
            </button>
          </div>

          <div className="space-y-4">
            {notifications.map((n: any) => (
              <div key={n.id} className="p-5 rounded-2xl border border-slate-200 flex justify-between items-center">
                <div>
                  <span className="text-xs font-bold text-[#2563EB]">{n.targetCampus}</span>
                  <h4 className="font-bold text-[#0B1F4B] text-base">{n.title}</h4>
                  <p className="text-xs text-slate-600">{n.message}</p>
                </div>
                <button
                  onClick={async () => {
                    await fetch(`/api/notifications/${n.id}`, { method: 'DELETE' });
                    fetchData();
                    showToast('Notification deleted.');
                  }}
                  className="p-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-xl transition"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Vlog CMS Tab */}
      {adminTab === 'vlogs' && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-2xl font-extrabold text-[#0B1F4B]">Vlog & SEO Article CMS</h3>
            <button
              onClick={() => setShowAddVlog(true)}
              className="bg-[#2563EB] hover:bg-blue-600 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md transition flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Create Vlog Article
            </button>
          </div>

          <div className="space-y-4">
            {vlogs.map((v: any) => (
              <div key={v.id} className="p-5 rounded-2xl border border-slate-200 flex justify-between items-center">
                <div>
                  <span className="text-xs font-bold text-[#2563EB]">{v.category} • {v.publishedAt}</span>
                  <h4 className="font-bold text-[#0B1F4B] text-base">{v.title}</h4>
                  <p className="text-xs text-slate-500">{v.excerpt}</p>
                </div>
                <button
                  onClick={async () => {
                    await fetch(`/api/vlogs/${v.id}`, { method: 'DELETE' });
                    fetchData();
                    showToast('Vlog article deleted.');
                  }}
                  className="p-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-xl transition"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modals for Add Student, Material, Mark, Notification, Vlog */}
      {showAddStudent && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-lg w-full space-y-6">
            <h3 className="text-xl font-bold text-[#0B1F4B]">Add New Student</h3>
            <form onSubmit={handleCreateStudent} className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                required
                value={newStudent.name}
                onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm"
              />
              <input
                type="email"
                placeholder="Email Address"
                required
                value={newStudent.email}
                onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                required
                value={newStudent.phone}
                onChange={(e) => setNewStudent({ ...newStudent, phone: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm"
              />
              <select
                value={newStudent.campus}
                onChange={(e) => setNewStudent({ ...newStudent, campus: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm"
              >
                <option value="Calicut">Calicut Campus</option>
                <option value="Perinthalmanna">Perinthalmanna Campus</option>
              </select>
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setShowAddStudent(false)} className="px-5 py-2.5 rounded-xl bg-slate-100 font-bold text-sm">Cancel</button>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#2563EB] text-white font-bold text-sm">Save Student</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAddMaterial && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-lg w-full space-y-6">
            <h3 className="text-xl font-bold text-[#0B1F4B]">Upload Study Material</h3>
            <form onSubmit={handleCreateMaterial} className="space-y-4">
              <input
                type="text"
                placeholder="Title"
                required
                value={newMat.title}
                onChange={(e) => setNewMat({ ...newMat, title: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm"
              />
              <textarea
                rows={3}
                placeholder="Description"
                value={newMat.description}
                onChange={(e) => setNewMat({ ...newMat, description: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm"
              />
              <select
                value={newMat.category}
                onChange={(e) => setNewMat({ ...newMat, category: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm"
              >
                <option value="Text Books">Text Books</option>
                <option value="PDF Notes">PDF Notes</option>
                <option value="Course Materials">Course Materials</option>
                <option value="Design Resources">Design Resources</option>
                <option value="Marketing Resources">Marketing Resources</option>
              </select>
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setShowAddMaterial(false)} className="px-5 py-2.5 rounded-xl bg-slate-100 font-bold text-sm">Cancel</button>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#2563EB] text-white font-bold text-sm">Upload</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAddMark && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-lg w-full space-y-6">
            <h3 className="text-xl font-bold text-[#0B1F4B]">Publish Exam Mark</h3>
            <form onSubmit={handleCreateMark} className="space-y-4">
              <select
                value={newMark.studentId}
                onChange={(e) => setNewMark({ ...newMark, studentId: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm"
              >
                {students.map((st: any) => (
                  <option key={st.studentId} value={st.studentId}>{st.name} ({st.studentId})</option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Subject"
                required
                value={newMark.subject}
                onChange={(e) => setNewMark({ ...newMark, subject: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm"
              />
              <input
                type="text"
                placeholder="Exam Name"
                required
                value={newMark.examName}
                onChange={(e) => setNewMark({ ...newMark, examName: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm"
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="number"
                  placeholder="Marks Obtained"
                  required
                  value={newMark.marksObtained}
                  onChange={(e) => setNewMark({ ...newMark, marksObtained: Number(e.target.value) })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm"
                />
                <input
                  type="number"
                  placeholder="Max Marks"
                  required
                  value={newMark.maximumMarks}
                  onChange={(e) => setNewMark({ ...newMark, maximumMarks: Number(e.target.value) })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setShowAddMark(false)} className="px-5 py-2.5 rounded-xl bg-slate-100 font-bold text-sm">Cancel</button>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#2563EB] text-white font-bold text-sm">Publish Mark</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAddNotif && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-lg w-full space-y-6">
            <h3 className="text-xl font-bold text-[#0B1F4B]">Create Notification</h3>
            <form onSubmit={handleCreateNotification} className="space-y-4">
              <input
                type="text"
                placeholder="Notification Title"
                required
                value={newNotif.title}
                onChange={(e) => setNewNotif({ ...newNotif, title: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm"
              />
              <textarea
                rows={3}
                placeholder="Message"
                required
                value={newNotif.message}
                onChange={(e) => setNewNotif({ ...newNotif, message: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm"
              />
              <select
                value={newNotif.targetCampus}
                onChange={(e) => setNewNotif({ ...newNotif, targetCampus: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm"
              >
                <option value="All Campuses">All Campuses</option>
                <option value="Calicut">Calicut Campus</option>
                <option value="Perinthalmanna">Perinthalmanna Campus</option>
              </select>
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setShowAddNotif(false)} className="px-5 py-2.5 rounded-xl bg-slate-100 font-bold text-sm">Cancel</button>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#2563EB] text-white font-bold text-sm">Publish</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAddVlog && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-8 max-w-xl w-full space-y-6 my-8">
            <h3 className="text-xl font-bold text-[#0B1F4B]">Create Vlog Article</h3>
            <form onSubmit={handleCreateVlog} className="space-y-4">
              <input
                type="text"
                placeholder="Article Title"
                required
                value={newVlog.title}
                onChange={(e) => setNewVlog({ ...newVlog, title: e.target.value, slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-') })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm"
              />
              <input
                type="text"
                placeholder="URL Slug (e.g. how-ai-is-transforming-marketing)"
                required
                value={newVlog.slug}
                onChange={(e) => setNewVlog({ ...newVlog, slug: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-mono text-xs"
              />
              <select
                value={newVlog.category}
                onChange={(e) => setNewVlog({ ...newVlog, category: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm"
              >
                <option value="AI Tools">AI Tools</option>
                <option value="Digital Marketing">Digital Marketing</option>
                <option value="Video Editing">Video Editing</option>
                <option value="UI/UX">UI/UX</option>
                <option value="Graphic Design">Graphic Design</option>
              </select>
              <textarea
                rows={2}
                placeholder="Short Excerpt"
                required
                value={newVlog.excerpt}
                onChange={(e) => setNewVlog({ ...newVlog, excerpt: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm"
              />
              <textarea
                rows={5}
                placeholder="Full Article Content (supports newlines)"
                required
                value={newVlog.content}
                onChange={(e) => setNewVlog({ ...newVlog, content: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm"
              />
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setShowAddVlog(false)} className="px-5 py-2.5 rounded-xl bg-slate-100 font-bold text-sm">Cancel</button>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#2563EB] text-white font-bold text-sm">Publish Article</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
