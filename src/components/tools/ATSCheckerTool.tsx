import React, { useState, useRef, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  MessageCircle,
  Linkedin,
  FileText,
  TrendingUp,
  Check,
  X,
  Copy,
  Briefcase,
  Target,
  Upload,
  RotateCcw,
  Loader2,
  Search,
  ChevronDown,
  KeyRound,
  Lock,
} from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
const pdfjsWorkerUrl = new URL(
  'pdfjs-dist/legacy/build/pdf.worker.mjs',
  import.meta.url
).toString();
import { Button } from '../ui/Button';
import { StatusBanner } from '../ui/StatusBanner';
import {
  ROLE_BENCHMARK_CATALOG,
  ROLE_CATEGORIES,
  getRoleBenchmark,
  RoleEra,
  GatedATSAnalysisResult,
  MissingSignalImpact,
} from '../../lib/atsScanner';
import { submitLead } from '../../lib/leads';
import { trackEvent } from '../../lib/analytics';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorkerUrl;

const MAX_FILE_SIZE_BYTES = 2 * 1024 * 1024; // 2MB
const ALLOWED_TEXT_EXTENSIONS = ['.txt', '.md', '.csv', '.pdf'];

const SAMPLE_RESUME = `Vamshi Polishetti
Full-Stack Developer | Hyderabad, Telangana | smartscaletechforyou@gmail.com | +91 9000859695

PROFESSIONAL SUMMARY
Software engineer with 2+ years of experience in React, Node.js, and TypeScript building scalable web applications and RESTful APIs.

SKILLS
Languages & Frameworks: JavaScript, TypeScript, React, Node.js, Express, Tailwind CSS
Databases & Cloud: PostgreSQL, MongoDB, Git, Docker, REST API
Methodologies: Agile, CI/CD, Unit Testing

EXPERIENCE
Software Engineer | TechScale Solutions, Hyderabad | 2023 - Present
• Engineered 8+ full-stack web applications using React and Node.js, improving page speed by 35%.
• Architected REST APIs backed by PostgreSQL, handling 20,000+ daily queries.
• Automated deployment pipelines using Docker and GitHub Actions, cutting release time from 40 mins to 8 mins.

PROJECTS
Real-Time Analytics Portal | React, TypeScript, PostgreSQL
• Delivered an executive analytics dashboard supporting 5,000+ monthly users with 42% faster query performance.

EDUCATION
B.Tech in Computer Science & Engineering | JNTUH, Hyderabad | 2019 - 2023`;

const SAMPLE_JD = `Full-Stack Software Engineer (Hyderabad)
Required Skills & Qualifications:
- 2+ years experience with React, TypeScript, JavaScript, and Node.js (Express).
- Strong expertise designing REST API and GraphQL services backed by PostgreSQL or MongoDB.
- Hands-on experience with Redux, Tailwind CSS, Microservices architecture, and Redis caching.
- Familiarity with AWS (EC2, S3), Docker, GitHub Actions, and CI/CD pipelines.
- Experience writing Unit Testing with Jest and Agile workflows.`;

export const ATSCheckerTool = () => {
  const [scanMode, setScanMode] = useState<'role' | 'jd'>('role');
  const [role, setRole] = useState('Full-Stack Developer (MERN / MEAN)');
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isPdfLoading, setIsPdfLoading] = useState(false);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);
  const [result, setResult] = useState<GatedATSAnalysisResult | null>(null);
  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [copiedShare, setCopiedShare] = useState(false);
  const [showSharePreview, setShowSharePreview] = useState(false);

  const [isRoleMenuOpen, setIsRoleMenuOpen] = useState(false);
  const [roleSearch, setRoleSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const roleDropdownRef = useRef<HTMLDivElement | null>(null);
  const roleSearchInputRef = useRef<HTMLInputElement | null>(null);

  const selectedBenchmark = useMemo(() => getRoleBenchmark(role), [role]);

  const filteredBenchmarks = useMemo(() => {
    const query = roleSearch.trim().toLowerCase();
    return ROLE_BENCHMARK_CATALOG.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (!query) return true;
      return (
        item.role.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.era.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.keywords.some((kw) => kw.toLowerCase().includes(query))
      );
    });
  }, [roleSearch, selectedCategory]);

  const groupedBenchmarks = useMemo(() => {
    const groups: Array<{ category: string; items: typeof filteredBenchmarks }> = [];
    for (const category of ROLE_CATEGORIES) {
      const items = filteredBenchmarks.filter((item) => item.category === category);
      if (items.length > 0) {
        groups.push({ category, items });
      }
    }
    return groups;
  }, [filteredBenchmarks]);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [roleSearch, selectedCategory, isRoleMenuOpen]);

  useEffect(() => {
    if (!isRoleMenuOpen) return;
    const focusTimer = setTimeout(() => roleSearchInputRef.current?.focus(), 0);
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        roleDropdownRef.current &&
        !roleDropdownRef.current.contains(event.target as Node)
      ) {
        setIsRoleMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [isRoleMenuOpen]);

  const selectRole = (nextRole: string) => {
    setRole(nextRole);
    setIsRoleMenuOpen(false);
    setRoleSearch('');
    setSelectedCategory('All');
  };

  const handleRoleKeyDown = (e: React.KeyboardEvent) => {
    if (!isRoleMenuOpen) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setIsRoleMenuOpen(true);
      }
      return;
    }

    if (e.key === 'Escape') {
      e.preventDefault();
      setIsRoleMenuOpen(false);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        filteredBenchmarks.length > 0 ? (prev + 1) % filteredBenchmarks.length : 0
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        filteredBenchmarks.length > 0
          ? (prev - 1 + filteredBenchmarks.length) % filteredBenchmarks.length
          : 0
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = filteredBenchmarks[highlightedIndex];
      if (target) {
        selectRole(target.role);
      }
    }
  };

  const eraBadgeClass = (era: RoleEra) => {
    if (era === 'Modern') return 'bg-[#D9541E]/10 text-[#B94414] border-[#D9541E]/25';
    if (era === 'Classic') return 'bg-[#111111]/8 text-[#111111] border-[#111111]/15';
    return 'bg-[#16845B]/10 text-[#16845B] border-[#16845B]/25';
  };

  const processFile = async (file: File) => {
    setFileError(null);
    const lowerName = file.name.toLowerCase();

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setFileError('File exceeds 2 MB limit. Please upload a file under 2 MB or paste your CV text below.');
      return;
    }

    const isPlainTextExt = ['.txt', '.md', '.csv'].some((ext) => lowerName.endsWith(ext));
    const isPdfExt = lowerName.endsWith('.pdf');

    if (!isPlainTextExt && !isPdfExt) {
      setFileError(
        `".${lowerName.split('.').pop() || 'file'}" is not supported. Please upload a .pdf, .txt, .md, or .csv file—or copy & paste your resume text directly below.`
      );
      return;
    }

    try {
      if (isPdfExt) {
        setIsPdfLoading(true);
        const arrayBuffer = await file.arrayBuffer();
        const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
        const pdf = await loadingTask.promise;
        let extractedText = '';
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          const pageText = content.items.map((item: any) => item.str).join(' ');
          extractedText += pageText + '\n';
        }
        const cleanContent = extractedText.trim();
        if (cleanContent.split(/\s+/).length < 15) {
          setFileError('The uploaded PDF appears nearly empty or contains no extractable text. Please paste your resume content below.');
          setIsPdfLoading(false);
          return;
        }
        setResumeText(cleanContent);
        setUploadedFileName(file.name);
        setResult(null);
        setIsPdfLoading(false);
      } else {
        const content = await file.text();
        const cleanContent = content.trim();
        if (cleanContent.split(/\s+/).length < 15) {
          setFileError('The uploaded text file appears nearly empty. Please check the file or paste your resume content below.');
          return;
        }
        setResumeText(cleanContent);
        setUploadedFileName(file.name);
        setResult(null);
      }
    } catch {
      setFileError('Unable to read the selected file. Please paste your resume text directly.');
      setIsPdfLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      void processFile(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      void processFile(file);
    }
  };

  const handleClearFile = () => {
    setUploadedFileName(null);
    setFileError(null);
    setResumeText('');
    setResult(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleScan = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (isAnalyzing) return;
    if (!resumeText.trim()) return;
    if (scanMode === 'jd' && !jobDescription.trim()) return;

    setIsAnalyzing(true);
    setScanError(null);
    trackEvent('cta_click', { cta: 'run_ats_scan', mode: scanMode, role });

    try {
      const response = await fetch('/api/ats/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: scanMode,
          role,
          resumeText,
          jobDescription: scanMode === 'jd' ? jobDescription : undefined,
        }),
      });

      const payload = await response.json().catch(() => null);
      if (!response.ok || !payload) {
        setScanError(
          payload && typeof payload.error === 'string'
            ? payload.error
            : 'Unable to run ATS diagnostic right now. Please try again.'
        );
        return;
      }

      const scanResult = payload as GatedATSAnalysisResult;
      setResult(scanResult);

      if (userName.trim() || userPhone.trim()) {
        try {
          await submitLead({
            name: userName.trim() || 'ATS Scanner User',
            phone: userPhone.trim() || 'Website Audit',
            service:
              scanMode === 'jd'
                ? `JD Match Scan (Score: ${scanResult.score}/100)`
                : `ATS Scan: ${role} (Score: ${scanResult.score}/100)`,
            sourcePage: window.location.pathname,
            note: `Grade: ${scanResult.grade} | Matched ${scanResult.matchedKeywords.length} keywords | Total issues: ${scanResult.totalMissingCount} (${scanResult.lockedMissingCount} locked)`,
          });
        } catch (error) {
          console.error('Could not email the ATS scan lead:', error);
        }
      }
    } catch {
      setScanError('Unable to reach the diagnostic server. Please check your connection and try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleLoadSample = () => {
    setFileError(null);
    setUploadedFileName(null);
    setResumeText(SAMPLE_RESUME);
    setRole('Full-Stack Developer (MERN / MEAN)');
    setRoleSearch('');
    setSelectedCategory('All');
    setIsRoleMenuOpen(false);
    if (scanMode === 'jd') {
      setJobDescription(SAMPLE_JD);
    }
  };

  const getLinkedInShareText = () => {
    return [
      `I ran my resume through the SmartScaleTech Browser ATS & JD Diagnostic.`,
      ``,
      `Score: ${result?.score || 0}/100 (${result?.grade || 'Diagnostic'})`,
      `Target: ${scanMode === 'jd' ? 'Job Description Match' : role}`,
      ``,
      `Try the free client-side checker:`,
      `https://smartscaletech.vercel.app/free-ats-resume-checker`,
    ].join('\n');
  };

  const shareOnLinkedIn = async () => {
    trackEvent('cta_click', { cta: 'share_ats_linkedin' });
    try {
      await navigator.clipboard.writeText(getLinkedInShareText());
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 4000);
    } catch {
      // Ignore clipboard failure
    }
    const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
      'https://smartscaletech.vercel.app/free-ats-resume-checker'
    )}`;
    window.open(shareUrl, '_blank', 'noopener,noreferrer');
  };

  const copyShareTextOnly = async () => {
    trackEvent('cta_click', { cta: 'copy_share_text' });
    try {
      await navigator.clipboard.writeText(getLinkedInShareText());
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 4000);
    } catch {
      // Ignore
    }
  };

  const impactBadgeClass = (impact: MissingSignalImpact) => {
    if (impact === 'Critical') return 'bg-[#DC2626] text-white border-[#B91C1C]';
    if (impact === 'High') return 'bg-[#FEE2E2] text-[#991B1B] border-[#DC2626]/50';
    return 'bg-[#FEF2F2] text-[#B91C1C] border-[#DC2626]/35';
  };

  const visibleIssueSummary = result?.visibleMissingSignals.length
    ? result.visibleMissingSignals.map((item) => item.label).join(', ')
    : 'None';

  const bookRewriteUrl = `https://wa.me/919000859695?text=${encodeURIComponent(
    `Hello SmartScaleTech,\n\nI ran my resume through your ${
      scanMode === 'jd' ? 'Resume vs Job Description Matcher' : `ATS Scanner for ${role}`
    } and scored *${result?.score}/100* (${result?.totalMissingCount || 0} total issues found).\n\nTop visible gaps:\n${visibleIssueSummary}\n\nPlease unlock and review my remaining ${
      result?.lockedMissingCount || 0
    } hidden missing signals and help me fix my resume.`
  )}`;

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-3xl mb-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B94414] mb-2">
          Free ATS Scan · Top 3 Fixes Unlocked
        </p>
        <h1 className="text-hero-display font-extrabold text-[#111111]">
          ATS Resume &amp; JD Keyword Diagnostic
        </h1>
        <p className="mt-3 text-base text-[#57534E] leading-relaxed">
          Drop a plain-text resume file (`.txt`, `.md`, `.csv`) or paste your CV text to inspect
          keyword coverage, measurable bullets, and ATS section readability locally.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Input Panel */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-[#D8D3C9] space-y-6">
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#F3EEE3] border border-[#D8D3C9]">
            <button
              type="button"
              onClick={() => setScanMode('role')}
              className={`py-2.5 px-3 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                scanMode === 'role' ? 'bg-[#111111] text-white' : 'text-[#57534E] hover:text-[#111111]'
              }`}
            >
              <Briefcase size={14} /> Role Benchmark Scan
            </button>
            <button
              type="button"
              onClick={() => setScanMode('jd')}
              className={`py-2.5 px-3 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                scanMode === 'jd' ? 'bg-[#111111] text-white' : 'text-[#57534E] hover:text-[#111111]'
              }`}
            >
              <Target size={14} /> Resume vs. Job Description
            </button>
          </div>

          <form onSubmit={handleScan} className="space-y-5">
            {scanMode === 'role' ? (
              <div className="space-y-3" ref={roleDropdownRef}>
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="ats-role-trigger"
                    className="block text-xs font-bold text-[#111111] uppercase tracking-wider"
                  >
                    Target Role Benchmark
                  </label>
                  <span className="text-[11px] font-semibold text-[#57534E] tabular-nums">
                    {ROLE_BENCHMARK_CATALOG.length} roles · Classic &amp; Modern
                  </span>
                </div>

                {/* Searchable Grouped Dropdown */}
                <div className="relative" onKeyDown={handleRoleKeyDown}>
                  <button
                    id="ats-role-trigger"
                    type="button"
                    role="combobox"
                    aria-expanded={isRoleMenuOpen}
                    aria-haspopup="listbox"
                    aria-controls="ats-role-listbox"
                    onClick={() => setIsRoleMenuOpen((open) => !open)}
                    className="w-full min-h-11 px-3.5 py-2.5 rounded-xl bg-[#F3EEE3]/45 border border-[#D8D3C9] text-left flex items-center justify-between gap-2 hover:border-[#111111]/40 focus:outline-none focus:ring-2 focus:ring-[#D9541E] cursor-pointer transition-colors"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-[#111111] truncate">
                          {role}
                        </span>
                        {selectedBenchmark && (
                          <span
                            className={`text-[10px] font-bold px-1.5 py-0.5 rounded border shrink-0 ${eraBadgeClass(
                              selectedBenchmark.era
                            )}`}
                          >
                            {selectedBenchmark.era}
                          </span>
                        )}
                      </div>
                      {selectedBenchmark && (
                        <span className="block text-[11px] text-[#57534E] truncate mt-0.5">
                          {selectedBenchmark.category}
                        </span>
                      )}
                    </div>
                    <ChevronDown
                      size={16}
                      className={`shrink-0 text-[#57534E] transition-transform ${
                        isRoleMenuOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isRoleMenuOpen && (
                    <div className="absolute left-0 right-0 z-30 mt-2 bg-white border border-[#D8D3C9] rounded-2xl shadow-xl overflow-hidden">
                      {/* Search Field */}
                      <div className="p-3 border-b border-[#EAE3D5] bg-[#FAF8F4] space-y-2.5">
                        <div className="relative">
                          <Search
                            size={15}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#57534E] pointer-events-none"
                          />
                          <input
                            ref={roleSearchInputRef}
                            id="ats-role-search"
                            type="text"
                            value={roleSearch}
                            onChange={(e) => setRoleSearch(e.target.value)}
                            placeholder="Search role, skill (e.g. SAP, Tally, LLM), or category..."
                            aria-label="Search target job roles"
                            className="w-full h-10 pl-9 pr-9 rounded-xl bg-white border border-[#D8D3C9] text-xs sm:text-sm text-[#111111] placeholder:text-[#6B6862] focus:outline-none focus:ring-2 focus:ring-[#D9541E]"
                          />
                          {roleSearch && (
                            <button
                              type="button"
                              onClick={() => setRoleSearch('')}
                              aria-label="Clear role search"
                              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#57534E] hover:text-[#111111] cursor-pointer"
                            >
                              <X size={14} />
                            </button>
                          )}
                        </div>

                        {/* Category Quick Filter */}
                        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                          <button
                            type="button"
                            onClick={() => setSelectedCategory('All')}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap border transition-colors cursor-pointer ${
                              selectedCategory === 'All'
                                ? 'bg-[#111111] text-white border-[#111111]'
                                : 'bg-white text-[#57534E] border-[#D8D3C9] hover:text-[#111111]'
                            }`}
                          >
                            All ({ROLE_BENCHMARK_CATALOG.length})
                          </button>
                          {ROLE_CATEGORIES.map((category) => {
                            const shortLabel: Record<string, string> = {
                              'Software Engineering & Web': 'Software & Web',
                              'Mobile & Game Development': 'Mobile & Games',
                              'AI, ML & Data': 'AI, ML & Data',
                              'Cloud, DevOps, IT & Cybersecurity': 'Cloud & Security',
                              'QA, Testing & Automation': 'QA & Testing',
                              'Design, Product & Creative': 'Design & Product',
                              'Marketing, Growth & Sales': 'Marketing & Sales',
                              'Finance, Accounting, HR & Operations': 'Finance, HR & Ops',
                              'Core Engineering, Science, Healthcare & Education': 'Core & Healthcare',
                            };
                            return (
                              <button
                                key={category}
                                type="button"
                                onClick={() => setSelectedCategory(category)}
                                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap border transition-colors cursor-pointer ${
                                  selectedCategory === category
                                    ? 'bg-[#111111] text-white border-[#111111]'
                                    : 'bg-white text-[#57534E] border-[#D8D3C9] hover:text-[#111111]'
                                }`}
                              >
                                {shortLabel[category] || category}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Grouped Role Options */}
                      <div
                        id="ats-role-listbox"
                        role="listbox"
                        aria-label="Target role benchmarks"
                        className="max-h-72 overflow-y-auto divide-y divide-[#EAE3D5]"
                      >
                        {groupedBenchmarks.length > 0 ? (
                          (() => {
                            let flatIdx = -1;
                            return groupedBenchmarks.map((group) => (
                              <div key={group.category} className="py-1.5">
                                <div className="px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#57534E] bg-white sticky top-0">
                                  {group.category} ({group.items.length})
                                </div>
                                {group.items.map((item) => {
                                  flatIdx += 1;
                                  const currentIdx = flatIdx;
                                  const isSelected = item.role === role;
                                  const isHighlighted = currentIdx === highlightedIndex;
                                  return (
                                    <button
                                      key={item.role}
                                      type="button"
                                      role="option"
                                      aria-selected={isSelected}
                                      onMouseEnter={() => setHighlightedIndex(currentIdx)}
                                      onClick={() => selectRole(item.role)}
                                      className={`w-full px-3.5 py-2 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                        isSelected
                                          ? 'bg-[#D9541E]/8 text-[#111111]'
                                          : isHighlighted
                                          ? 'bg-[#F3EEE3]/70 text-[#111111]'
                                          : 'text-[#111111] hover:bg-[#F3EEE3]/50'
                                      }`}
                                    >
                                      <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-1.5">
                                          <span className="text-xs sm:text-sm font-semibold truncate">
                                            {item.role}
                                          </span>
                                        </div>
                                        <p className="text-[11px] text-[#57534E] truncate">
                                          {item.keywords.slice(0, 5).join(', ')}
                                        </p>
                                      </div>
                                      <div className="flex items-center gap-1.5 shrink-0">
                                        <span
                                          className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${eraBadgeClass(
                                            item.era
                                          )}`}
                                        >
                                          {item.era}
                                        </span>
                                        {isSelected && (
                                          <Check size={14} className="text-[#D9541E]" />
                                        )}
                                      </div>
                                    </button>
                                  );
                                })}
                              </div>
                            ));
                          })()
                        ) : (
                          <div className="p-6 text-center space-y-1.5">
                            <p className="text-sm font-semibold text-[#111111]">
                              No matching roles found
                            </p>
                            <p className="text-xs text-[#57534E]">
                              Try another keyword or switch to{' '}
                              <button
                                type="button"
                                onClick={() => setScanMode('jd')}
                                className="font-bold text-[#B94414] underline cursor-pointer"
                              >
                                Resume vs. Job Description
                              </button>{' '}
                              mode to paste any exact JD.
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="px-3.5 py-2 border-t border-[#EAE3D5] bg-[#FAF8F4] flex items-center justify-between text-[11px] text-[#57534E]">
                        <span className="tabular-nums">
                          Showing {filteredBenchmarks.length} of {ROLE_BENCHMARK_CATALOG.length} roles
                        </span>
                        <span>↑↓ navigate · Enter select</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Selected Role Benchmark Details Preview */}
                {selectedBenchmark && (
                  <div className="rounded-xl border border-[#D8D3C9] bg-[#F3EEE3]/40 p-3.5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#57534E]">
                        Benchmark Keywords ({selectedBenchmark.keywords.length})
                      </span>
                      <span className="text-[11px] font-medium text-[#57534E]">
                        {selectedBenchmark.category}
                      </span>
                    </div>
                    <p className="text-xs text-[#57534E] leading-relaxed">
                      {selectedBenchmark.summary}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedBenchmark.keywords.map((kw) => (
                        <span
                          key={kw}
                          className="px-2 py-0.5 rounded bg-white border border-[#D8D3C9] text-[#111111] text-[11px] font-medium"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div>
                <label
                  htmlFor="ats-jd"
                  className="block text-xs font-bold text-[#111111] uppercase tracking-wider mb-1.5"
                >
                  Target Job Description
                </label>
                <textarea
                  id="ats-jd"
                  required
                  rows={5}
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the Job Description requirements from LinkedIn, Naukri, or company careers..."
                  className="w-full p-3.5 rounded-xl bg-[#F3EEE3]/45 border border-[#D8D3C9] text-xs sm:text-sm text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#D9541E] resize-y"
                />
              </div>
            )}

            {/* Drag and Drop File Zone */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[#111111] uppercase tracking-wider">
                  Upload Resume (PDF / Text) or Paste Below
                </span>
                <button
                  onClick={handleLoadSample}
                  type="button"
                  className="text-xs font-bold text-[#B94414] hover:underline cursor-pointer"
                >
                  Load Sample Data
                </button>
              </div>

              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`rounded-xl border border-dashed p-4 text-center transition-colors ${
                  isDragging
                    ? 'border-[#D9541E] bg-[#D9541E]/5'
                    : 'border-[#D8D3C9] bg-[#F3EEE3]/35'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.txt,.md,.csv,text/plain,application/pdf"
                  onChange={handleFileChange}
                  className="sr-only"
                  id="resume-file-upload"
                />
                {uploadedFileName ? (
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#111111] inline-flex items-center gap-1.5">
                      <FileText size={15} className="text-[#16845B]" /> Loaded: {uploadedFileName}
                    </span>
                    <div className="flex items-center gap-3">
                      <label
                        htmlFor="resume-file-upload"
                        className="font-bold text-[#B94414] hover:underline cursor-pointer"
                      >
                        Replace File
                      </label>
                      <button
                        type="button"
                        onClick={handleClearFile}
                        className="font-bold text-[#57534E] hover:text-[#111111] cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <label
                    htmlFor="resume-file-upload"
                    className="flex flex-col items-center gap-1.5 cursor-pointer py-1"
                  >
                    {isPdfLoading ? (
                      <>
                        <Loader2 size={16} className="animate-spin text-[#D9541E]" />
                        <span className="text-xs font-semibold text-[#111111]">Extracting PDF text…</span>
                      </>
                    ) : (
                      <>
                        <Upload size={18} className="text-[#57534E]" />
                        <span className="text-xs font-semibold text-[#111111]">
                          Drag &amp; drop a <code>.pdf</code> / <code>.txt</code> / <code>.md</code> / <code>.csv</code> resume
                          or <span className="text-[#B94414] underline">browse file</span>
                        </span>
                        <span className="text-[11px] text-[#57534E]">
                          Max 2 MB · Text-based PDFs supported; image-only PDFs require copy &amp; paste below
                        </span>
                      </>
                    )}
                  </label>
                )}
              </div>

              {fileError && (
                <StatusBanner tone="error" className="mt-3">
                  {fileError}
                </StatusBanner>
              )}
            </div>

            <div>
              <label
                htmlFor="ats-resume-text"
                className="block text-xs font-bold text-[#111111] uppercase tracking-wider mb-1.5"
              >
                Resume Content
              </label>
              <textarea
                id="ats-resume-text"
                required
                rows={8}
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste your Summary, Skills, Experience, Projects, and Education text here..."
                className="w-full p-4 rounded-xl bg-[#F3EEE3]/45 border border-[#D8D3C9] text-xs sm:text-sm font-mono text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#D9541E] resize-y"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="ats-user-name"
                  className="block text-[11px] font-bold text-[#57534E] uppercase tracking-wider mb-1"
                >
                  Your Name (Optional, to log follow-up)
                </label>
                <input
                  id="ats-user-name"
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Optional"
                  className="w-full h-10 px-3 rounded-xl bg-[#F3EEE3]/45 border border-[#D8D3C9] text-xs font-medium text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#D9541E]"
                />
              </div>
              <div>
                <label
                  htmlFor="ats-user-phone"
                  className="block text-[11px] font-bold text-[#57534E] uppercase tracking-wider mb-1"
                >
                  WhatsApp Number (Optional)
                </label>
                <input
                  id="ats-user-phone"
                  type="tel"
                  value={userPhone}
                  onChange={(e) => setUserPhone(e.target.value)}
                  placeholder="Optional"
                  className="w-full h-10 px-3 rounded-xl bg-[#F3EEE3]/45 border border-[#D8D3C9] text-xs font-medium text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#D9541E]"
                />
              </div>
            </div>

            {scanError && (
              <StatusBanner tone="error">{scanError}</StatusBanner>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={
                isAnalyzing ||
                !resumeText.trim() ||
                (scanMode === 'jd' && !jobDescription.trim())
              }
              className="w-full"
            >
              {isAnalyzing ? (
                <span className="inline-flex items-center gap-2">
                  <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Analyzing Resume Structure &amp; Keywords...
                </span>
              ) : (
                <>
                  {scanMode === 'jd' ? 'Compare Resume vs. JD' : 'Run ATS Diagnostic'}{' '}
                  <ArrowRight size={16} />
                </>
              )}
            </Button>
          </form>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-5 space-y-4">
          {result ? (
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#D8D3C9] space-y-6">
              <div className="text-center pb-5 border-b border-[#EAE3D5]">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#57534E] block mb-1">
                  {result.mode === 'jd' ? 'JD Keyword Alignment' : 'Local ATS Structure Estimate'}
                </span>
                <div className="flex items-baseline justify-center gap-1.5 tabular-nums">
                  <span
                    className={`text-5xl font-extrabold ${
                      result.score >= 80
                        ? 'text-[#16845B]'
                        : result.score >= 60
                        ? 'text-[#B94414]'
                        : 'text-[#C43D3D]'
                    }`}
                  >
                    {result.score}
                  </span>
                  <span className="text-xl font-bold text-[#9E988C]">/100</span>
                </div>
                <p className="mt-2 text-xs font-bold text-[#111111]">{result.grade}</p>
                <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#EAE3D5]">
                  <div
                    className={`h-full transition-all duration-500 ${
                      result.score >= 80
                        ? 'bg-[#16845B]'
                        : result.score >= 60
                          ? 'bg-[#D9541E]'
                          : 'bg-[#C43D3D]'
                    }`}
                    style={{ width: `${Math.max(4, Math.min(100, result.score))}%` }}
                  />
                </div>
              </div>

              <StatusBanner tone="info">
                Internal diagnostic estimate based on local keyword &amp; structure heuristics—not an
                actual employer ATS score or hiring guarantee.
              </StatusBanner>

              {/* Sections */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#111111]">
                    Standard Sections ({result.sectionsFound.length}/5)
                  </span>
                  <span className="text-[#57534E] tabular-nums">{result.wordCount} words</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#EAE3D5]">
                  <div
                    className="h-full bg-[#111111] transition-all duration-500"
                    style={{
                      width: `${Math.min(100, (result.sectionsFound.length / 5) * 100)}%`,
                    }}
                  />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {result.sectionsFound.map((sec) => (
                    <span
                      key={sec}
                      className="px-2 py-1 rounded-md text-[11px] font-semibold inline-flex items-center gap-1 border bg-[#16845B]/10 border-[#16845B]/30 text-[#111111]"
                    >
                      <Check size={11} /> {sec}
                    </span>
                  ))}
                  {result.sectionsFound.length < 5 && (
                    <span className="px-2 py-1 rounded-md text-[11px] font-semibold inline-flex items-center gap-1 border bg-[#C43D3D]/10 border-[#C43D3D]/30 text-[#9E2A2A]">
                      <Lock size={10} /> {5 - result.sectionsFound.length} missing (see below)
                    </span>
                  )}
                </div>
              </div>

              {/* Matched */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#111111]">
                    Detected Keywords ({result.matchedKeywords.length})
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {result.matchedKeywords.length > 0 ? (
                    result.matchedKeywords.map((kw) => (
                      <span
                        key={kw}
                        className="px-2 py-0.5 rounded bg-[#F3EEE3] border border-[#D8D3C9] text-[#111111] text-[11px] font-semibold"
                      >
                        {kw}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-[#57534E]">No target keywords matched yet.</span>
                  )}
                </div>
              </div>

              {/* Missing Signals — Top 3 Detailed (Red Alert) + Server-Protected Blur for 4..N */}
              {result.totalMissingCount > 0 && (
                <div className="space-y-3 pt-3 border-t border-[#EAE3D5]">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DC2626]/40 bg-[#FEF2F2] px-3 py-2.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#991B1B]">
                      <AlertCircle size={15} className="shrink-0 text-[#DC2626]" aria-hidden="true" />
                      Missing Signals — Why Your Score Is Low ({result.totalMissingCount})
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded border border-[#DC2626]/40 bg-[#FEE2E2] text-[#991B1B] tabular-nums">
                      {result.visibleMissingSignals.length} Free
                      {result.lockedMissingCount > 0 ? ` · ${result.lockedMissingCount} Locked` : ''}
                    </span>
                  </div>

                  {/* First 2-3 Detailed Signals — Clear Red Alert Cards */}
                  <div className="space-y-2.5">
                    {result.visibleMissingSignals.map((sig, idx) => (
                      <div
                        key={sig.id}
                        className="rounded-xl border border-[#DC2626]/45 border-l-4 border-l-[#DC2626] bg-[#FEF2F2] p-3.5 space-y-1.5 text-xs"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <span className="inline-flex items-center gap-1.5 font-extrabold text-[#7F1D1D]">
                            <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#DC2626] text-[10px] font-extrabold text-white tabular-nums">
                              {idx + 1}
                            </span>
                            {sig.label}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${impactBadgeClass(
                              sig.impact
                            )}`}
                          >
                            {sig.impact}
                          </span>
                        </div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#B91C1C]">
                          {sig.category}
                        </p>
                        <p className="text-[11px] text-[#7F1D1D] leading-relaxed">
                          <span className="font-extrabold">Why it hurts:</span> {sig.whyLowScore}
                        </p>
                        <p className="text-[11px] text-[#111111] leading-relaxed">
                          <span className="font-bold text-[#991B1B]">Fix:</span> {sig.howToFix}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Remaining Signals (4..N): Blurred Skeletons — Zero Real Data in DOM or API */}
                  {result.lockedMissingCount > 0 && (
                    <div className="relative rounded-2xl border border-[#D8D3C9] bg-[#FAF8F4] overflow-hidden min-h-[295px]">
                      <div
                        aria-hidden="true"
                        className="p-3 space-y-2.5 blur-[5px] select-none pointer-events-none opacity-65"
                      >
                        {result.lockedPlaceholders.slice(0, 6).map((item) => (
                          <div
                            key={item.id}
                            className="rounded-xl border border-[#D8D3C9] bg-white p-3 space-y-2"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2 min-w-0 flex-1">
                                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#111111]/70 text-[10px] font-bold text-white tabular-nums">
                                  {item.rank}
                                </span>
                                <span className="h-3.5 w-36 rounded bg-[#111111]/25 block" />
                              </div>
                              <span className="h-4 w-12 rounded bg-[#D9541E]/25 block shrink-0" />
                            </div>
                            <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#57534E] block">
                              {item.category}
                            </span>
                            <span className="h-2.5 w-full rounded bg-[#111111]/12 block" />
                            <span className="h-2.5 w-4/5 rounded bg-[#111111]/12 block" />
                          </div>
                        ))}
                      </div>

                      {/* Protection Key Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center p-4 bg-[#F3EEE3]/72 backdrop-blur-[2px]">
                        <div className="w-full max-w-sm rounded-2xl border border-[#111111]/15 bg-white/95 p-5 shadow-lg text-center space-y-3">
                          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#111111] text-[#E87A4E] shadow-sm">
                            <KeyRound size={20} aria-hidden="true" />
                          </div>
                          <div className="space-y-1">
                            <p className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#B94414]">
                              <Lock size={11} aria-hidden="true" /> Protected Breakdown
                            </p>
                            <h3 className="text-sm font-extrabold text-[#111111]">
                              {result.lockedMissingCount} More Missing Signal
                              {result.lockedMissingCount === 1 ? '' : 's'} Hidden
                            </h3>
                            <p className="text-[11px] text-[#57534E] leading-relaxed">
                              Items #{result.visibleMissingSignals.length + 1}–#
                              {result.totalMissingCount} are locked server-side to protect your full
                              audit. Request a personalized resume review to unlock and fix every gap.
                            </p>
                          </div>
                          <div className="space-y-2 pt-1">
                            <a
                              href={bookRewriteUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block"
                            >
                              <Button variant="primary" size="sm" className="w-full">
                                <MessageCircle size={14} /> Request Personalized Resume Review
                              </Button>
                            </a>
                            <Link to="/request-service?service=resume-writing" className="block">
                              <Button variant="outline" size="sm" className="w-full">
                                Request Proposal <ArrowRight size={13} />
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Strengths */}
              <div className="space-y-2 pt-3 border-t border-[#EAE3D5] text-xs">
                {result.strengths.map((s, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2 text-[#111111] bg-[#16845B]/8 p-2.5 rounded-xl border border-[#16845B]/25"
                  >
                    <CheckCircle2 size={14} className="shrink-0 mt-0.5 text-[#16845B]" />
                    <span>{s}</span>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="space-y-2.5 pt-2">
                <a href={bookRewriteUrl} target="_blank" rel="noopener noreferrer" className="block">
                  <Button variant="primary" size="md" className="w-full">
                    <MessageCircle size={15} /> Request Personalized Resume Review
                  </Button>
                </a>
                <Link to="/services/resume-writing" className="block">
                  <Button variant="secondary" size="md" className="w-full">
                    Explore ATS Resume Writing <ArrowRight size={14} />
                  </Button>
                </Link>
                <div className="grid grid-cols-2 gap-2">
                  <Link to="/request-service?service=resume-writing">
                    <Button variant="outline" size="sm" className="w-full">
                      Request Proposal
                    </Button>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setResult(null)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-[#D8D3C9] text-xs font-bold text-[#111111] hover:bg-[#F3EEE3] cursor-pointer"
                  >
                    <RotateCcw size={13} /> Re-analyze
                  </button>
                </div>

                <div className="pt-2 border-t border-[#EAE3D5] flex items-center justify-between text-[11px] text-[#57534E]">
                  <button
                    type="button"
                    onClick={shareOnLinkedIn}
                    className="inline-flex items-center gap-1 font-bold text-[#111111] hover:text-[#B94414] cursor-pointer"
                  >
                    <Linkedin size={13} /> Share Summary
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowSharePreview((v) => !v)}
                    className="hover:underline cursor-pointer"
                  >
                    {showSharePreview ? 'Hide Text' : 'Preview Post'}
                  </button>
                  <button
                    type="button"
                    onClick={copyShareTextOnly}
                    className="inline-flex items-center gap-1 font-semibold hover:text-[#111111] cursor-pointer"
                  >
                    <Copy size={12} /> {copiedShare ? 'Copied' : 'Copy'}
                  </button>
                </div>

                {showSharePreview && (
                  <pre className="p-3 bg-[#F3EEE3] rounded-xl border border-[#D8D3C9] text-[11px] font-mono text-[#111111] whitespace-pre-wrap">
                    {getLinkedInShareText()}
                  </pre>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-8 border border-[#D8D3C9] text-center space-y-3">
              <div className="h-12 w-12 rounded-xl bg-[#F3EEE3] border border-[#D8D3C9] text-[#111111] flex items-center justify-center mx-auto">
                <TrendingUp size={22} />
              </div>
              <h2 className="text-lg font-extrabold text-[#111111]">
                {scanMode === 'jd' ? 'Resume vs. JD Check' : 'Role Benchmark Audit'}
              </h2>
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                Upload a plain-text resume or paste your draft on the left to inspect missing stack
                keywords, quantified bullets, and standard section headings.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
