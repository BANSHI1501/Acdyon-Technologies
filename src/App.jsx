import React, { useState, useEffect } from 'react';
import { 
  Briefcase, 
  Calendar, 
  TrendingUp, 
  Plus, 
  Trash2, 
  Sun, 
  Moon, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  Terminal, 
  X, 
  Loader2, 
  Info, 
  Search, 
  Award,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useKonamiCode } from './hooks/useKonamiCode';

// Initial Mock Job Applications for the Pipeline Demo
const INITIAL_JOBS = [
  { id: 1, company: 'Google', role: 'Frontend Engineer', stage: 'applied', date: 'Applied 2 days ago' },
  { id: 2, company: 'Stripe', role: 'Software Engineer', stage: 'applied', date: 'Applied 4 days ago' },
  { id: 3, company: 'Acme Inc.', role: 'React Developer', stage: 'interview', date: 'Technical round tomorrow' },
  { id: 4, company: 'Vercel', role: 'Solutions Architect', stage: 'interview', date: 'System Design scheduled' },
  { id: 5, company: 'TechCorp', role: 'Senior Engineer', stage: 'offer', date: 'Offer letter received' },
];

// Sample Job Descriptions for AI Resume Matcher
const SAMPLE_JOBS = [
  {
    company: 'Stripe',
    role: 'Frontend Engineer',
    keywords: ['React', 'TypeScript', 'Web Performance', 'Component Design', 'Tailwind CSS'],
    score: 92,
    feedback: 'Your profile has an outstanding keyword match. We suggest highlighting past projects detailing performance optimizations (e.g. bundling sizes, code-splitting).'
  },
  {
    company: 'Vercel',
    role: 'Solutions Architect',
    keywords: ['Vite', 'React', 'Next.js', 'Vercel Platform', 'Edge Functions', 'CI/CD'],
    score: 84,
    feedback: 'Excellent alignment with modern frameworks. Highlight any developer tooling experience or cloud deployment architectures in your primary experience bullet points.'
  },
  {
    company: 'Google',
    role: 'Frontend Engineer',
    keywords: ['TypeScript', 'Testing', 'Accessibility (a11y)', 'System Design', 'Algorithms'],
    score: 73,
    feedback: 'Solid foundation. Consider expanding on Accessibility standards (WCAG) and write about unit/integration testing coverage in your resume summary.'
  }
];

export default function App() {
  // Dark mode state - default to dark for premium aesthetic
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return true;
  });

  // Toggle Dark Mode
  const toggleTheme = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  // Konami Code Custom Hook
  const { activated: devModeActive, setActivated: setDevModeActive } = useKonamiCode();

  // Kanban Dashboard Job State
  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [newJobCompany, setNewJobCompany] = useState('');
  const [newJobRole, setNewJobRole] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  
  // AI Matcher State
  const [selectedSampleIndex, setSelectedSampleIndex] = useState(0);
  const [customJobText, setCustomJobText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  

  // Helper stats for Dashboard
  const appCount = jobs.filter(j => j.stage === 'applied').length;
  const interviewCount = jobs.filter(j => j.stage === 'interview').length;
  const offerCount = jobs.filter(j => j.stage === 'offer').length;

  // Add job handler
  const handleAddJob = (e) => {
    e.preventDefault();
    if (!newJobCompany.trim() || !newJobRole.trim()) return;

    const newJob = {
      id: Date.now(),
      company: newJobCompany.trim(),
      role: newJobRole.trim(),
      stage: 'applied',
      date: 'Applied just now'
    };

    setJobs([newJob, ...jobs]);
    setNewJobCompany('');
    setNewJobRole('');
    setShowAddForm(false);
  };

  // Delete job
  const handleDeleteJob = (id, e) => {
    e.stopPropagation(); // Avoid triggering state transition
    setJobs(jobs.filter(j => j.id !== id));
  };

  // Move job state forward on card click (interaction)
  const handleCardClick = (id) => {
    setJobs(jobs.map(job => {
      if (job.id === id) {
        if (job.stage === 'applied') return { ...job, stage: 'interview', date: 'Interview scheduled' };
        if (job.stage === 'interview') return { ...job, stage: 'offer', date: 'Offer received 🎉' };
        if (job.stage === 'offer') return { ...job, stage: 'applied', date: 'Re-applied/Archived' };
      }
      return job;
    }));
  };

  // Analyze AI Match
  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setAnalysisResult(null);
    setTimeout(() => {
      setIsAnalyzing(false);
      if (customJobText.trim()) {
        // Simple client-side pseudo-analysis of custom texts
        const words = customJobText.toLowerCase().split(/\s+/);
        const matches = ['react', 'vue', 'angular', 'typescript', 'javascript', 'css', 'html', 'node', 'next.js', 'vite']
          .filter(word => words.includes(word));
        const score = Math.max(45, Math.min(98, 50 + matches.length * 8));
        
        setAnalysisResult({
          company: 'Custom Upload',
          role: 'Custom Role Analysis',
          keywords: matches.length > 0 ? matches : ['React', 'TypeScript', 'Tailwind'],
          score: score,
          feedback: `Scanned custom requirements. We noticed strong overlap in core frontend technologies. Focus your summary on: ${matches.join(', ') || 'React, TypeScript'} capabilities.`
        });
      } else {
        setAnalysisResult(SAMPLE_JOBS[selectedSampleIndex]);
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 grid-bg text-slate-900 dark:text-slate-50 transition-colors duration-300">
      
      {/* Easter Egg / Dev Mode Banner */}
      <AnimatePresence>
        {devModeActive && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-purple-900/90 text-white font-mono text-xs sm:text-sm border-b border-purple-500 overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row justify-between items-center gap-3">
              <div className="flex items-center gap-2">
                <Terminal className="text-purple-400 animate-pulse" size={16} />
                <span>🔓 <strong>Developer Console Active.</strong> sandbox_mode = true | confetti.exe = active</span>
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={() => {
                    const duration = 2 * 1000;
                    const end = Date.now() + duration;
                    (function frame() {
                      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp' }));
                      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp' }));
                      if (Date.now() < end) requestAnimationFrame(frame);
                    }());
                  }}
                  className="bg-purple-700 hover:bg-purple-600 text-white px-2 py-1 rounded text-xs transition border border-purple-400"
                >
                  🎉 Fire Confetti
                </button>
                <button 
                  onClick={() => setJobs(INITIAL_JOBS)}
                  className="bg-purple-700 hover:bg-purple-600 text-white px-2 py-1 rounded text-xs transition border border-purple-400"
                >
                  🔄 Reset Pipeline
                </button>
                <button 
                  onClick={() => setDevModeActive(false)}
                  className="hover:text-purple-300 text-purple-400"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header / Navbar */}
      <nav className="sticky top-0 z-40 w-full border-b border-slate-200/50 bg-white/75 dark:border-slate-800/50 dark:bg-slate-950/75 backdrop-blur-md transition-colors duration-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between p-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 shadow-md group-hover:rotate-12 transition-transform duration-300">
              <Briefcase className="text-white" size={20} />
            </div>
            <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
              JobFlow <span className="text-purple-600">AI</span>
            </span>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-4">
            {/* Dark Mode Switcher */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 shadow-sm transition-all duration-200"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <a 
              href="#demo"
              className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100 shadow-md transition-all duration-200"
            >
              Interactive Demo
            </a>
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        
        {/* HERO SECTION */}
        <section className="relative text-center max-w-4xl mx-auto mb-20">
          <div className="absolute inset-0 -z-10 flex items-center justify-center opacity-30 dark:opacity-20 blur-3xl pointer-events-none">
            <div className="h-72 w-72 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600"></div>
            <div className="h-72 w-72 -translate-x-20 rounded-full bg-gradient-to-br from-pink-500 to-purple-400"></div>
          </div>

          {/* Headline badge */}
          <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/30 mb-6 animate-fade-in">
            <Sparkles size={12} className="animate-pulse" /> Free Sandbox Demo Enabled
          </span>

          {/* Title */}
          <h1 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white sm:text-6xl mb-6">
            Turn your job search <br />
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
              into a pipeline system
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
            Track applications, organize opportunities, and analyze requirements—all in one visual workspace. No static spreadsheets, no chaos.
          </p>

          {/* CTA Group */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
            <a 
              href="#demo"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg hover:shadow-indigo-500/20 active:scale-98 transition-all duration-200"
            >
              Start Tracking Free <ArrowRight size={18} />
            </a>
            <a 
              href="#ai-matcher"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800 px-6 py-3.5 text-base font-semibold text-slate-700 dark:text-slate-300 shadow-sm transition-all duration-200"
            >
              Try AI Analyzer Widget
            </a>
          </div>
        </section>

        {/* INTERACTIVE BOARD / PRODUCT MOCKUP DEMO */}
        <section id="demo" className="mb-32 scroll-mt-20">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Try It Live: Interactive Sandbox Board
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-lg mx-auto">
              Click any card to advance its pipeline stage. Try the <span className="font-semibold text-purple-600 dark:text-purple-400">Add Job</span> button to insert your own application card.
            </p>
          </div>

          {/* The Mockup Workspace container */}
          <div className="glass-premium rounded-2xl border border-slate-200/80 dark:border-slate-800/80 shadow-2xl overflow-hidden max-w-5xl mx-auto transition-all duration-300">
            {/* Mockup App Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200/50 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-900/30">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-3 w-3 rounded-full bg-red-400"></span>
                  <span className="flex h-3 w-3 rounded-full bg-yellow-400"></span>
                  <span className="flex h-3 w-3 rounded-full bg-green-400"></span>
                </div>
                <span className="font-mono text-[10px] sm:text-xs text-slate-400 dark:text-slate-500 hidden sm:inline">jobflow.ai/sandbox-workspace</span>
                <span className="bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400 border border-amber-500/20 rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider">Demo / Sandbox Data</span>
              </div>
              
              <button 
                onClick={() => setShowAddForm(!showAddForm)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-1.5 transition shadow-sm active:scale-95"
              >
                <Plus size={14} /> Add Job
              </button>
            </div>

            {/* Statistics Dashboard Banner inside Mockup */}
            <div className="grid grid-cols-3 divide-x divide-slate-200/50 dark:divide-slate-800/50 border-b border-slate-200/50 dark:border-slate-800/50 bg-slate-50/20 dark:bg-slate-900/10 py-6 text-center">
              <div>
                <span className="block text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider">Applied</span>
                <span className="block text-xl sm:text-3xl font-extrabold text-slate-800 dark:text-white mt-1">{appCount}</span>
              </div>
              <div>
                <span className="block text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider">Interviews</span>
                <span className="block text-xl sm:text-3xl font-extrabold text-slate-800 dark:text-white mt-1">{interviewCount}</span>
              </div>
              <div>
                <span className="block text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider">Offers 🎉</span>
                <span className="block text-xl sm:text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-1">{offerCount}</span>
              </div>
            </div>

            {/* Interactive Form for Adding a Job */}
            <AnimatePresence>
              {showAddForm && (
                <motion.form 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  onSubmit={handleAddJob}
                  className="bg-slate-50 dark:bg-slate-900/60 p-6 border-b border-slate-200/50 dark:border-slate-800/50 overflow-hidden"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5 uppercase">Company Name</label>
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. Netflix, Stripe"
                        value={newJobCompany}
                        onChange={(e) => setNewJobCompany(e.target.value)}
                        className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5 uppercase">Role / Title</label>
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. Frontend developer"
                        value={newJobRole}
                        onChange={(e) => setNewJobRole(e.target.value)}
                        className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-600"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-3 mt-4">
                    <button 
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="px-3 py-1.5 text-xs font-semibold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      className="rounded-lg bg-indigo-600 hover:bg-indigo-500 px-4 py-1.5 text-xs font-semibold text-white transition"
                    >
                      Add Application
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            {/* Kanban Columns */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 min-h-[350px]">
              
              {/* Column 1: Applied */}
              <div className="flex flex-col rounded-xl bg-slate-100/40 dark:bg-slate-900/40 p-4 border border-slate-200/30 dark:border-slate-800/30">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-sm text-slate-600 dark:text-slate-300 uppercase tracking-wide">Applied</h3>
                  <span className="rounded-full bg-slate-200 dark:bg-slate-800 text-xs px-2 py-0.5 text-slate-600 dark:text-slate-400 font-semibold">{appCount}</span>
                </div>
                
                <div className="flex flex-col gap-3 flex-grow">
                  <AnimatePresence>
                    {jobs.filter(j => j.stage === 'applied').map(job => (
                      <motion.div
                        key={job.id}
                        layoutId={`job-card-${job.id}`}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        whileHover={{ scale: 1.02 }}
                        onClick={() => handleCardClick(job.id)}
                        className="group relative rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800/60 dark:bg-slate-950 cursor-pointer hover:border-indigo-400 dark:hover:border-indigo-500 transition-all select-none"
                      >
                        <button
                          onClick={(e) => handleDeleteJob(job.id, e)}
                          className="absolute top-3 right-3 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                          title="Delete card"
                        >
                          <Trash2 size={13} />
                        </button>
                        <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">{job.company}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-medium">{job.role}</p>
                        <div className="flex items-center justify-between mt-3 text-[10px] text-slate-400 font-medium">
                          <span>{job.date}</span>
                          <span className="flex items-center gap-0.5 text-indigo-500 font-semibold">Advance <ChevronRight size={10} /></span>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  
                  {jobs.filter(j => j.stage === 'applied').length === 0 && (
                    <div className="text-center py-8 text-slate-400 text-xs border border-dashed border-slate-200 dark:border-slate-800/80 rounded-xl flex flex-col items-center justify-center gap-1.5">
                      <Briefcase size={20} className="stroke-1 text-slate-300 dark:text-slate-700" />
                      No active applications. <br/>Click "Add Job" to test.
                    </div>
                  )}
                </div>
              </div>

              {/* Column 2: Interview */}
              <div className="flex flex-col rounded-xl bg-slate-100/40 dark:bg-slate-900/40 p-4 border border-slate-200/30 dark:border-slate-800/30">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-sm text-slate-600 dark:text-slate-300 uppercase tracking-wide">Interview</h3>
                  <span className="rounded-full bg-slate-200 dark:bg-slate-800 text-xs px-2 py-0.5 text-slate-600 dark:text-slate-400 font-semibold">{interviewCount}</span>
                </div>
                
                <div className="flex flex-col gap-3 flex-grow">
                  <AnimatePresence>
                    {jobs.filter(j => j.stage === 'interview').map(job => (
                      <motion.div
                        key={job.id}
                        layoutId={`job-card-${job.id}`}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        whileHover={{ scale: 1.02 }}
                        onClick={() => handleCardClick(job.id)}
                        className="group relative rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800/60 dark:bg-slate-950 cursor-pointer hover:border-purple-400 dark:hover:border-purple-500 transition-all select-none"
                      >
                        <button
                          onClick={(e) => handleDeleteJob(job.id, e)}
                          className="absolute top-3 right-3 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 size={13} />
                        </button>
                        <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">{job.company}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-medium">{job.role}</p>
                        <div className="flex items-center justify-between mt-3 text-[10px] text-slate-400 font-medium">
                          <span className="text-amber-600 dark:text-amber-400 flex items-center gap-0.5"><Calendar size={10} /> Active interview</span>
                          <span className="flex items-center gap-0.5 text-purple-500 font-semibold">Advance <ChevronRight size={10} /></span>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {jobs.filter(j => j.stage === 'interview').length === 0 && (
                    <div className="text-center py-8 text-slate-400 text-xs border border-dashed border-slate-200 dark:border-slate-800/80 rounded-xl flex flex-col items-center justify-center gap-1.5">
                      <Calendar size={20} className="stroke-1 text-slate-300 dark:text-slate-700" />
                      No active interviews. <br/>Move cards here to test!
                    </div>
                  )}
                </div>
              </div>

              {/* Column 3: Offer */}
              <div className="flex flex-col rounded-xl bg-slate-100/40 dark:bg-slate-900/40 p-4 border border-slate-200/30 dark:border-slate-800/30">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-sm text-slate-600 dark:text-slate-300 uppercase tracking-wide">Offer 🎉</h3>
                  <span className="rounded-full bg-slate-200 dark:bg-slate-800 text-xs px-2 py-0.5 text-slate-600 dark:text-slate-400 font-semibold">{offerCount}</span>
                </div>
                
                <div className="flex flex-col gap-3 flex-grow">
                  <AnimatePresence>
                    {jobs.filter(j => j.stage === 'offer').map(job => (
                      <motion.div
                        key={job.id}
                        layoutId={`job-card-${job.id}`}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        whileHover={{ scale: 1.02 }}
                        onClick={() => handleCardClick(job.id)}
                        className="group relative rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800/60 dark:bg-slate-950 cursor-pointer hover:border-emerald-400 dark:hover:border-emerald-500 transition-all select-none"
                      >
                        <button
                          onClick={(e) => handleDeleteJob(job.id, e)}
                          className="absolute top-3 right-3 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 size={13} />
                        </button>
                        <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">{job.company}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-medium">{job.role}</p>
                        <div className="flex items-center justify-between mt-3 text-[10px] text-slate-400 font-medium">
                          <span className="text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.5 rounded">Offer Received!</span>
                          <span className="text-slate-400 hover:underline">Restart</span>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {jobs.filter(j => j.stage === 'offer').length === 0 && (
                    <div className="text-center py-8 text-slate-400 text-xs border border-dashed border-slate-200 dark:border-slate-800/80 rounded-xl flex flex-col items-center justify-center gap-1.5">
                      <Award size={20} className="stroke-1 text-slate-300 dark:text-slate-700" />
                      Waiting for offers. <br/>Advance cards to complete!
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* FEATURES GRID SECTION */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Everything you need to manage your search
            </h2>
            <p className="mt-4 text-slate-500 dark:text-slate-400 text-base max-w-xl mx-auto font-medium">
              We focus on tracking structure, insights, and workflow optimization so you can focus on writing good code.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="group rounded-2xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900/50 hover:-translate-y-1 hover:shadow-xl hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300">
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400 group-hover:scale-110 transition-transform duration-300">
                <Briefcase size={22} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Track applications</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                Keep all your target URLs, application dates, customized resumes, and cover letters cleanly organized in a central, searchable job board.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group rounded-2xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900/50 hover:-translate-y-1 hover:shadow-xl hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300">
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600 dark:bg-purple-950/50 dark:text-purple-400 group-hover:scale-110 transition-transform duration-300">
                <Calendar size={22} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Never miss an interview</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                Visualize interview steps and technical assessments in chronological calendars. Log task items and mock preparation records.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group rounded-2xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900/50 hover:-translate-y-1 hover:shadow-xl hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300">
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-pink-50 text-pink-600 dark:bg-pink-950/50 dark:text-pink-400 group-hover:scale-110 transition-transform duration-300">
                <TrendingUp size={22} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Understand your progress</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                Visualize your entire application journey with conversion rates, interview success metrics, and response timelines.
              </p>
            </div>
          </div>
        </section>

        {/* AI RESUME MATCH WIDGET / INTERACTION */}
        <section id="ai-matcher" className="mb-32 scroll-mt-20">
          <div className="glass-premium rounded-2xl border border-slate-200 dark:border-slate-800 p-8 sm:p-12 relative overflow-hidden max-w-5xl mx-auto shadow-xl">
            <div className="absolute top-0 right-0 -z-10 h-64 w-64 rounded-full bg-purple-500/10 blur-3xl"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
              
              {/* Left Side: Explanatory Content */}
              <div className="lg:col-span-2">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-widest mb-3">
                  <Sparkles size={12} /> AI Insights Engine
                </span>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                  Match your resume to the description
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  Select a company role template or paste customized job descriptions. Our simulated system demonstrates how JobFlow parses requirements and rates keyword alignments.
                </p>
                
                <div className="mt-8 border-t border-slate-200/60 dark:border-slate-800/60 pt-6">
                  <div className="flex items-start gap-3">
                    <Info className="text-slate-400 mt-0.5 shrink-0" size={16} />
                    <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed font-medium">
                      Honest copy: This matches based on exact keywords to illustrate core layout capabilities. Actual product uses structured LLM APIs.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Side: Interactive Sandbox Simulator */}
              <div className="lg:col-span-3 bg-slate-50/50 dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800/80 rounded-xl p-6 shadow-inner">
                <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-4">Sandbox Resume Matcher</h3>
                
                {/* Select Preset Job Options */}
                <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                  {SAMPLE_JOBS.map((j, idx) => (
                    <button
                      key={j.company}
                      type="button"
                      onClick={() => {
                        setSelectedSampleIndex(idx);
                        setCustomJobText('');
                        setAnalysisResult(null);
                      }}
                      className={`whitespace-nowrap px-3 py-1.5 text-xs font-semibold rounded-lg border transition ${
                        selectedSampleIndex === idx && !customJobText
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-400'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900'
                      }`}
                    >
                      {j.company} — {j.role}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setCustomJobText('Custom job requirements...');
                      setAnalysisResult(null);
                    }}
                    className={`whitespace-nowrap px-3 py-1.5 text-xs font-semibold rounded-lg border transition ${
                      customJobText
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-400'
                        : 'border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900'
                    }`}
                  >
                    Custom Text Input
                  </button>
                </div>

                {/* Optional Custom Input Box */}
                {customJobText && (
                  <textarea
                    rows={4}
                    value={customJobText}
                    onChange={(e) => setCustomJobText(e.target.value)}
                    placeholder="Paste job description keywords here (e.g. React, TypeScript, Vite...)"
                    className="w-full text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-3 py-2 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-600 mb-4 transition"
                  />
                )}

                {/* Analysis Action trigger */}
                <button
                  type="button"
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-400 text-white font-semibold text-xs px-4 py-2.5 transition active:scale-98 shadow-sm"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="animate-spin" size={14} /> Running match evaluation...
                    </>
                  ) : (
                    <>
                      <Sparkles size={14} /> Match Resume Now
                    </>
                  )}
                </button>

                {/* Analysis Result display */}
                <AnimatePresence>
                  {analysisResult && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="mt-6 border-t border-slate-200/80 dark:border-slate-800/80 pt-6"
                    >
                      <div className="flex items-center justify-between gap-4 mb-4">
                        <div>
                          <h4 className="text-xs font-bold text-slate-400 uppercase">Analysis Results</h4>
                          <p className="text-sm font-bold text-slate-800 dark:text-white">{analysisResult.role} at {analysisResult.company}</p>
                        </div>
                        <div className="flex flex-col items-end">
                          <div className="bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-900/50 rounded-lg px-3 py-1.5 text-right">
                            <span className="text-sm font-extrabold text-indigo-600 dark:text-indigo-400 block">{analysisResult.score}% Keyword Match</span>
                            <span className="text-[9px] font-medium text-slate-400 dark:text-slate-500 block uppercase tracking-wider mt-0.5">Demo Result</span>
                          </div>
                        </div>
                      </div>

                      <div className="mb-4">
                        <span className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">Parsed Key Tech Keywords</span>
                        <div className="flex flex-wrap gap-1.5">
                          {analysisResult.keywords.map(kw => (
                            <span 
                              key={kw} 
                              className="inline-flex items-center gap-1 rounded bg-slate-200/60 dark:bg-slate-850 px-2 py-0.5 text-xs text-slate-700 dark:text-slate-300 font-semibold"
                            >
                              <CheckCircle2 className="text-emerald-500" size={10} /> {kw}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Tailoring Advice</span>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                          {analysisResult.feedback}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </div>
        </section>

        {/* EMAIL CAPTURE / CTA */}
        <section className="mb-20">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-950 text-white px-8 py-16 sm:px-12 sm:py-20 text-center shadow-xl">
            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px] -z-10"></div>
            
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl mb-4">
              Step up your job tracking standard
            </h2>
            <p className="text-slate-300 text-sm max-w-xl mx-auto mb-8 font-medium leading-relaxed">
              No spreadsheets, no confusion, full visibility. Jump straight into the interactive sandbox below to design your application pipeline.
            </p>

            <div className="flex justify-center">
              <a
                href="#demo"
                className="rounded-xl bg-white hover:bg-slate-100 text-purple-950 font-bold text-sm px-8 py-3.5 transition shadow-md active:scale-98 inline-flex items-center gap-2"
              >
                Try Interactive Demo <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200/50 dark:border-slate-800/50 bg-white dark:bg-slate-950/40 py-12 transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
            
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 text-white">
                <Briefcase size={16} />
              </div>
              <span className="text-sm font-extrabold tracking-tight text-slate-800 dark:text-white">
                JobFlow <span className="text-purple-600">AI</span>
              </span>
            </div>

            {/* Hint for Easter egg */}
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400 dark:text-slate-500 font-mono">
              <Terminal size={12} />
              <span>Tip: Try pressing the Konami Code 🎮 (↑ ↑ ↓ ↓ ← → ← → B A)</span>
            </div>

            {/* Copyright */}
            <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
              &copy; {new Date().getFullYear()} JobFlow AI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
