import React, { useState, useEffect, useRef } from 'react';
import { 
  FileText, Sun, Moon, Download, RefreshCw, Trash2, 
  ChevronDown, ChevronUp, Briefcase, GraduationCap, 
  Award, FolderGit2, User, HelpCircle, ExternalLink 
} from 'lucide-react';
import PersonalInfo from '../components/PersonalInfo';
import Education from '../components/Education';
import Experience from '../components/Experience';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import ResumePreview from '../components/ResumePreview';
import { generatePDF } from '../utils/generatePDF';

// Pre-filled sample data
const SAMPLE_RESUME_DATA = {
  personalInfo: {
    fullName: "Hariesh NV",
    email: "harieshvelmurugan2004@gmail.com",
    phone: "+91 98765 43210",
    location: "Chennai, India",
    linkedin: "https://linkedin.com/in/harieshkumar",
    portfolio: "https://hariesh.dev",
    photo: "" 
  },
  professionalSummary: "Creative and analytical UX Engineer and Frontend Developer with 4+ years of experience crafting interactive, accessible web applications. Proficient in React, Node.js, and modern CSS architectures, with a keen eye for design aesthetics and system performance. Passionate about bridging the gap between high-fidelity designs and robust codebases.",
  education: [
    {
      id: "edu-1",
      degree: "Bachelor of Engineering in Computer Science",
      school: "Anna University",
      year: "2018 - 2022",
      gpa: "8.9 CGPA"
    }
  ],
  skills: [
    { id: "skill-1", name: "React", level: 90 },
    { id: "skill-2", name: "Figma", level: 85 },
    { id: "skill-3", name: "UX Research", level: 75 },
    { id: "skill-4", name: "JavaScript", level: 92 },
    { id: "skill-5", name: "UI Design", level: 88 }
  ],
  experience: [
    {
      id: "exp-1",
      company: "Digital Heroes Co.",
      role: "Frontend Engineer",
      duration: "2022 - Present",
      responsibilities: "• Developed interactive UI modules using React and Tailwind CSS, improving load speed by 35%.\n• Designed and prototype user flows in Figma for high-traffic digital applications.\n• Implemented state-management solutions and localized caching pipelines."
    },
    {
      id: "exp-2",
      company: "Innovate Labs",
      role: "UI/UX Developer Intern",
      duration: "2021 - 2022",
      responsibilities: "• Created pixel-perfect responsive landing pages for startup products.\n• Conducted user testing sessions and optimized user interfaces based on feedback."
    }
  ],
  projects: [
    {
      id: "proj-1",
      name: "ResumeCraft Builder",
      description: "A free resume builder with live interactive form inputs, layout selection, localStorage backups, and instant PDF downloads.",
      technologies: "React, Vite, Tailwind CSS, html2canvas, jsPDF",
      github: "https://github.com/hariesh/resumecraft"
    },
    {
      id: "proj-2",
      name: "Portfolio Dashboard",
      description: "A modern developer dashboard featuring system statistics, project carousels, and responsive dark/light color themes.",
      technologies: "Vite, React, ChartJS, CSS Variables",
      github: "https://github.com/hariesh/portfolio"
    }
  ]
};

const BLANK_RESUME_DATA = {
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    portfolio: "",
    photo: ""
  },
  professionalSummary: "",
  education: [],
  skills: [],
  experience: [],
  projects: []
};

const Home = () => {
  // Main Resume Data State
  const [resumeData, setResumeData] = useState(() => {
    const saved = localStorage.getItem('resumecraft_data');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved resume data, using sample.", e);
      }
    }
    return SAMPLE_RESUME_DATA; // Fallback to sample data initially
  });

  // Editor configuration states
  const [template, setTemplate] = useState('modern'); // 'modern', 'professional', 'minimal'
  const [themeMode, setThemeMode] = useState(() => {
    return localStorage.getItem('resumecraft_theme') || 'light';
  });
  const [activeAccordion, setActiveAccordion] = useState('personal'); // 'personal', 'summary', 'education', 'skills', 'experience', 'projects'

  const previewWrapperRef = useRef(null);
  const [previewScale, setPreviewScale] = useState(1);

  // Sync to LocalStorage whenever resumeData changes
  useEffect(() => {
    localStorage.setItem('resumecraft_data', JSON.stringify(resumeData));
  }, [resumeData]);

  // Sync theme changes to classList and LocalStorage
  useEffect(() => {
    const root = window.document.documentElement;
    if (themeMode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('resumecraft_theme', themeMode);
  }, [themeMode]);

  // Calculate live preview scaling dynamically to fit the parent container
  useEffect(() => {
    const calculateScale = () => {
      if (!previewWrapperRef.current) return;
      const containerWidth = previewWrapperRef.current.clientWidth;
      // Target A4 width is 210mm. At 96 DPI, this is approximately 794px.
      // We add a little padding (32px) around it.
      const targetWidth = 794 + 32; 
      if (containerWidth < targetWidth) {
        const scale = containerWidth / targetWidth;
        setPreviewScale(scale);
      } else {
        setPreviewScale(1);
      }
    };

    calculateScale();
    window.addEventListener('resize', calculateScale);
    return () => window.removeEventListener('resize', calculateScale);
  }, [resumeData, template]);

  const handlePersonalInfoChange = (info) => {
    setResumeData(prev => ({ ...prev, personalInfo: info }));
  };

  const handleSummaryChange = (e) => {
    setResumeData(prev => ({ ...prev, professionalSummary: e.target.value }));
  };

  const handleEducationChange = (list) => {
    setResumeData(prev => ({ ...prev, education: list }));
  };

  const handleSkillsChange = (list) => {
    setResumeData(prev => ({ ...prev, skills: list }));
  };

  const handleExperienceChange = (list) => {
    setResumeData(prev => ({ ...prev, experience: list }));
  };

  const handleProjectsChange = (list) => {
    setResumeData(prev => ({ ...prev, projects: list }));
  };

  const handleLoadSample = () => {
    if (window.confirm("Are you sure you want to load sample data? This will overwrite your current details.")) {
      setResumeData(SAMPLE_RESUME_DATA);
    }
  };

  const handleClearAll = () => {
    if (window.confirm("Are you sure you want to clear all data? This cannot be undone.")) {
      setResumeData(BLANK_RESUME_DATA);
    }
  };

  const handleDownload = () => {
    const name = resumeData.personalInfo.fullName ? resumeData.personalInfo.fullName.replace(/\s+/g, '_') : 'Resume';
    generatePDF('resume-preview-container', `${name}_Resume.pdf`);
  };

  const toggleAccordion = (section) => {
    setActiveAccordion(prev => (prev === section ? null : section));
  };

  const toggleTheme = () => {
    setThemeMode(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-800 dark:text-gray-100 flex flex-col transition-all-300">
      
      {/* Header Bar */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-400 flex items-center justify-center text-white shadow-md">
              <FileText className="w-5.5 h-5.5" />
            </div>
            <div>
              <h1 className="text-md sm:text-lg font-bold tracking-tight bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                ResumeCraft
              </h1>
              <p className="text-4xs uppercase tracking-widest text-indigo-500 font-bold leading-none mt-0.5">Free Resume Builder</p>
            </div>
          </div>

          {/* Quick Actions Panel */}
          <div className="flex items-center gap-2.5">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 bg-gray-100 hover:bg-gray-200 dark:bg-gray-850 dark:hover:bg-gray-800 rounded-lg transition-colors"
              title="Toggle Dark/Light Mode"
            >
              {themeMode === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            {/* Load Sample Data */}
            <button
              onClick={handleLoadSample}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-gray-600 dark:text-gray-300 bg-gray-100 hover:bg-gray-200 dark:bg-gray-850 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Load Sample
            </button>

            {/* Clear All */}
            <button
              onClick={handleClearAll}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-red-600 hover:text-white hover:bg-red-600 dark:text-red-400 dark:hover:text-white dark:hover:bg-red-650 bg-red-50 dark:bg-red-950/20 rounded-lg transition-colors border border-transparent hover:border-red-200 dark:hover:border-red-900"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Reset
            </button>

            {/* Download CTA */}
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:scale-97 shadow-md shadow-indigo-500/20 hover:shadow-indigo-500/35 rounded-lg transition-all duration-200"
            >
              <Download className="w-3.5 h-3.5" />
              Download Resume
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Mobile controls for sample data/reset */}
        <div className="flex sm:hidden gap-2 lg:col-span-12">
          <button
            onClick={handleLoadSample}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-gray-600 dark:text-gray-300 bg-gray-100 hover:bg-gray-200 dark:bg-gray-850 dark:hover:bg-gray-800 rounded-lg transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Load Sample
          </button>
          <button
            onClick={handleClearAll}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-950/20 rounded-lg transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        {/* Left column: Editor */}
        <section className="lg:col-span-5 space-y-4">
          
          {/* Template Selector Card */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-850 transition-colors duration-200">
            <h3 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3">Select Resume Template</h3>
            <div className="grid grid-cols-3 gap-2">
              {['modern', 'professional', 'minimal'].map((t) => (
                <button
                  key={t}
                  onClick={() => setTemplate(t)}
                  className={`py-2 px-3 text-xs font-bold rounded-lg uppercase tracking-wide border transition-all duration-200 ${
                    template === t
                      ? 'bg-indigo-650 text-white border-indigo-600 shadow-sm'
                      : 'bg-gray-50 text-gray-600 dark:bg-gray-950 dark:text-gray-400 border-gray-200 dark:border-gray-800 hover:bg-gray-100 dark:hover:bg-gray-850'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Accordion Editor Cards */}
          <div className="space-y-3">
            {/* Accordion 1: Personal Info */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-850 overflow-hidden transition-colors duration-200">
              <button
                onClick={() => toggleAccordion('personal')}
                className="w-full px-5 py-4 flex items-center justify-between font-semibold text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-850/50 transition-colors"
              >
                <span className="flex items-center gap-2.5 text-sm">
                  <User className="w-4.5 h-4.5 text-indigo-500" />
                  Personal Information
                </span>
                {activeAccordion === 'personal' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              <div 
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  activeAccordion === 'personal' ? 'max-h-[1000px] opacity-100 border-t border-gray-100 dark:border-gray-850 p-5' : 'max-h-0 opacity-0'
                }`}
              >
                <PersonalInfo data={resumeData.personalInfo} onChange={handlePersonalInfoChange} />
              </div>
            </div>

            {/* Accordion 2: Professional Summary */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-850 overflow-hidden transition-colors duration-200">
              <button
                onClick={() => toggleAccordion('summary')}
                className="w-full px-5 py-4 flex items-center justify-between font-semibold text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-850/50 transition-colors"
              >
                <span className="flex items-center gap-2.5 text-sm">
                  <FileText className="w-4.5 h-4.5 text-indigo-500" />
                  Professional Summary
                </span>
                {activeAccordion === 'summary' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              <div 
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  activeAccordion === 'summary' ? 'max-h-[500px] opacity-100 border-t border-gray-100 dark:border-gray-850 p-5' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">Write a short statement summary (2-4 sentences)</label>
                  <textarea
                    value={resumeData.professionalSummary}
                    onChange={handleSummaryChange}
                    placeholder="Describe your primary field of expertise, experience level, and key accomplishments..."
                    rows={5}
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg text-sm text-gray-800 dark:text-gray-200 focus:bg-white dark:focus:bg-black transition-all-300 resize-y"
                  />
                </div>
              </div>
            </div>

            {/* Accordion 3: Education */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-850 overflow-hidden transition-colors duration-200">
              <button
                onClick={() => toggleAccordion('education')}
                className="w-full px-5 py-4 flex items-center justify-between font-semibold text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-850/50 transition-colors"
              >
                <span className="flex items-center gap-2.5 text-sm">
                  <GraduationCap className="w-4.5 h-4.5 text-indigo-500" />
                  Education
                </span>
                {activeAccordion === 'education' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              <div 
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  activeAccordion === 'education' ? 'max-h-[1500px] opacity-100 border-t border-gray-100 dark:border-gray-850 p-5' : 'max-h-0 opacity-0'
                }`}
              >
                <Education educationList={resumeData.education} onChange={handleEducationChange} />
              </div>
            </div>

            {/* Accordion 4: Skills */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-850 overflow-hidden transition-colors duration-200">
              <button
                onClick={() => toggleAccordion('skills')}
                className="w-full px-5 py-4 flex items-center justify-between font-semibold text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-850/50 transition-colors"
              >
                <span className="flex items-center gap-2.5 text-sm">
                  <Award className="w-4.5 h-4.5 text-indigo-500" />
                  Skills
                </span>
                {activeAccordion === 'skills' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              <div 
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  activeAccordion === 'skills' ? 'max-h-[1000px] opacity-100 border-t border-gray-100 dark:border-gray-850 p-5' : 'max-h-0 opacity-0'
                }`}
              >
                <Skills skillsList={resumeData.skills} onChange={handleSkillsChange} />
              </div>
            </div>

            {/* Accordion 5: Experience */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-850 overflow-hidden transition-colors duration-200">
              <button
                onClick={() => toggleAccordion('experience')}
                className="w-full px-5 py-4 flex items-center justify-between font-semibold text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-850/50 transition-colors"
              >
                <span className="flex items-center gap-2.5 text-sm">
                  <Briefcase className="w-4.5 h-4.5 text-indigo-500" />
                  Experience
                </span>
                {activeAccordion === 'experience' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              <div 
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  activeAccordion === 'experience' ? 'max-h-[1500px] opacity-100 border-t border-gray-100 dark:border-gray-850 p-5' : 'max-h-0 opacity-0'
                }`}
              >
                <Experience experienceList={resumeData.experience} onChange={handleExperienceChange} />
              </div>
            </div>

            {/* Accordion 6: Projects */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-850 overflow-hidden transition-colors duration-200">
              <button
                onClick={() => toggleAccordion('projects')}
                className="w-full px-5 py-4 flex items-center justify-between font-semibold text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-850/50 transition-colors"
              >
                <span className="flex items-center gap-2.5 text-sm">
                  <FolderGit2 className="w-4.5 h-4.5 text-indigo-500" />
                  Projects
                </span>
                {activeAccordion === 'projects' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              <div 
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  activeAccordion === 'projects' ? 'max-h-[1500px] opacity-100 border-t border-gray-100 dark:border-gray-850 p-5' : 'max-h-0 opacity-0'
                }`}
              >
                <Projects projectsList={resumeData.projects} onChange={handleProjectsChange} />
              </div>
            </div>
          </div>
        </section>

        {/* Right column: Sticky live preview */}
        <section 
          ref={previewWrapperRef} 
          className="lg:col-span-7 flex flex-col items-center select-none"
        >
          {/* Preview frame container */}
          <div className="sticky top-22 w-full flex flex-col items-center">
            
            {/* Header info bar */}
            <div className="w-full flex justify-between items-center px-4 py-2 bg-gray-100/70 dark:bg-gray-900/60 rounded-xl mb-4 border border-gray-150 dark:border-gray-800/80">
              <span className="text-[11px] text-gray-500 dark:text-gray-400 font-semibold flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shrink-0"></span>
                Live Preview (A4 Scale)
              </span>
              <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase">
                {template} template
              </span>
            </div>

            {/* Scaled preview container */}
            <div 
              className="w-full overflow-visible flex justify-center items-start origin-top"
              style={{
                height: `${297 * 3.779 * previewScale}px` // 297mm in pixels times scale factor
              }}
            >
              <div 
                style={{ 
                  transform: `scale(${previewScale})`,
                  transformOrigin: 'top center'
                }}
                className="transition-transform duration-100"
              >
                {/* PDF rendering anchor */}
                <div id="resume-preview-container" className="resume-a4-page shadow-2xl rounded-sm">
                  <ResumePreview data={resumeData} template={template} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer (Mandatory Digital Heroes branding) */}
      <footer className="mt-auto py-8 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-850 transition-colors duration-200 text-xs text-gray-500 dark:text-gray-450">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <p className="font-bold text-gray-800 dark:text-gray-200">Built by Hariesh NV</p>
            <p className="text-2xs text-gray-400 dark:text-gray-500">
              Email:{' '}
              <a href="mailto:harieshvelmurugan2004@gmail.com" className="hover:text-indigo-500 dark:hover:text-indigo-400 hover:underline">
                harieshvelmurugan2004@gmail.com
              </a>
            </p>
          </div>

          <div className="flex flex-col items-center gap-2">
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold text-white bg-indigo-650 hover:bg-indigo-700 hover:shadow-indigo-500/20 active:scale-98 rounded-lg shadow-sm transition-all duration-200"
            >
              Built for Digital Heroes
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="text-3xs text-gray-400 dark:text-gray-500 text-center md:text-right">
            &copy; {new Date().getFullYear()} ResumeCraft. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
