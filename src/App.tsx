import React, { useEffect, useMemo, useState } from 'react';
import { Palette, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { AdSlot } from './components/AdSlot';
import { DrapePickerTab } from './components/DrapePickerTab';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { InternalLinkingMatrix } from './components/InternalLinkingMatrix';
import { QuizTab } from './components/QuizTab';
import { ResultsPanel } from './components/ResultsPanel';
import { SeoHead } from './components/SeoHead';
import { findSeoGuide, HOME_FAQS } from './data/seoPages';
import { SeoGuidePage } from './pages/SeoGuidePage';
import { ComplianceSlug, StaticCompliancePage } from './pages/StaticCompliancePage';
import { GenderMode, InputMode, OccasionFilter, QuizAnswers } from './types/toneframe';
import { classifyFromQuiz, classifyFromSwatch } from './utils/classifier';

const STORAGE_KEY = 'toneframe_state_v1';

interface PersistedState {
  inputMode: InputMode;
  gender: GenderMode;
  occasion: OccasionFilter;
  quizAnswers: QuizAnswers;
  selectedSwatchId: string;
  selectedDrapeId: string;
}

const DEFAULT_STATE: PersistedState = {
  inputMode: 'quiz',
  gender: 'Women',
  occasion: 'All',
  quizAnswers: {
    depth: 'Medium / Wheatish',
    jewelry: 'gold',
    whiteTest: 'ivory_cream',
    veins: 'green_olive',
    contrast: 'medium',
  },
  selectedSwatchId: 'wheatish-olive',
  selectedDrapeId: 'emerald',
};

function loadInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      inputMode: parsed.inputMode === 'drape' ? 'drape' : 'quiz',
      gender: parsed.gender === 'Men' ? 'Men' : 'Women',
      occasion:
        parsed.occasion === 'Everyday' ||
        parsed.occasion === 'Work' ||
        parsed.occasion === 'Festive'
          ? parsed.occasion
          : 'All',
      quizAnswers: {
        ...DEFAULT_STATE.quizAnswers,
        ...(parsed.quizAnswers ?? {}),
      },
      selectedSwatchId:
        typeof parsed.selectedSwatchId === 'string'
          ? parsed.selectedSwatchId
          : DEFAULT_STATE.selectedSwatchId,
      selectedDrapeId:
        typeof parsed.selectedDrapeId === 'string'
          ? parsed.selectedDrapeId
          : DEFAULT_STATE.selectedDrapeId,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

const COMPLIANCE_ROUTES = new Set<string>(['/about', '/privacy-policy', '/terms', '/contact']);

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    return path;
  });

  const [state, setState] = useState<PersistedState>(() => loadInitialState());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [state]);

  useEffect(() => {
    const handlePopState = () => {
      const normalized = window.location.pathname.replace(/\/+$/, '') || '/';
      setCurrentPath(normalized);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    const normalized = path.replace(/\/+$/, '') || '/';
    if (normalized !== currentPath) {
      window.history.pushState({}, '', normalized);
      setCurrentPath(normalized);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const result = useMemo(() => {
    if (state.inputMode === 'drape') {
      return classifyFromSwatch(state.selectedSwatchId);
    }
    return classifyFromQuiz(state.quizAnswers);
  }, [state.inputMode, state.selectedSwatchId, state.quizAnswers]);

  const handleReset = () => {
    setState(DEFAULT_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const seoGuide = findSeoGuide(currentPath);
  const isCompliance = COMPLIANCE_ROUTES.has(currentPath);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#18181B]">
      <Header currentPath={currentPath} onNavigate={navigate} />

      <main className="flex-1">
        {isCompliance ? (
          <StaticCompliancePage path={currentPath as ComplianceSlug} onNavigate={navigate} />
        ) : seoGuide ? (
          <SeoGuidePage guide={seoGuide} onNavigate={navigate} />
        ) : (
          <>
            <SeoHead
              title="ToneFrame – Color Palette & Undertone Finder"
              description="Discover your Warm, Cool, Neutral, or Olive undertone and seasonal color palette in 60 seconds. 100% private with zero photo upload."
              path="/"
              faqs={HOME_FAQS}
            />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
              {/* Hero & Above-the-Fold Tool Controls */}
              <section className="space-y-6">
                <div className="max-w-3xl space-y-2.5">
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-[#047857]">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>100% Private — Zero Photo Upload. Runs locally in your browser.</span>
                  </div>
                  <h1 className="text-3xl sm:text-5xl font-bold text-[#18181B] tracking-tight text-balance leading-[1.12]">
                    Find Your True Undertone &amp; Color Palette
                  </h1>
                  <p className="text-sm sm:text-base text-zinc-600">
                    Inclusive color analysis across Fair to Deep skin for Warm, Cool, Neutral, and Olive undertones.
                  </p>
                </div>

                {/* Mode Tabs + Gender Symbol Toggle */}
                <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 pt-1">
                  <div
                    role="tablist"
                    aria-label="Color Analysis Method"
                    className="grid grid-cols-2 flex-1 min-w-[200px] sm:flex-none sm:inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#EFECE4] border border-[#E5E0D8]"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={state.inputMode === 'quiz'}
                      onClick={() => setState((prev) => ({ ...prev, inputMode: 'quiz' }))}
                      className={`min-h-[44px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] ${
                        state.inputMode === 'quiz'
                          ? 'bg-white text-[#18181B] shadow-sm'
                          : 'text-zinc-600 hover:text-[#18181B]'
                      }`}
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
                      <span className="sm:hidden">60s Quiz</span>
                      <span className="hidden sm:inline">60-Second Visual Quiz</span>
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={state.inputMode === 'drape'}
                      onClick={() => setState((prev) => ({ ...prev, inputMode: 'drape' }))}
                      className={`min-h-[44px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] ${
                        state.inputMode === 'drape'
                          ? 'bg-white text-[#18181B] shadow-sm'
                          : 'text-zinc-600 hover:text-[#18181B]'
                      }`}
                    >
                      <Palette className="w-3.5 h-3.5 shrink-0" />
                      <span className="sm:hidden">Drape</span>
                      <span className="hidden sm:inline">Digital Drape &amp; Swatch Picker</span>
                    </button>
                  </div>

                  <div
                    role="group"
                    aria-label="Wardrobe and Beauty Mode"
                    className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#EFECE4] border border-[#E5E0D8] shrink-0"
                  >
                    {(['Women', 'Men'] as GenderMode[]).map((g) => {
                      const active = state.gender === g;
                      return (
                        <button
                          key={g}
                          type="button"
                          aria-label={g}
                          title={g}
                          aria-pressed={active}
                          onClick={() => setState((prev) => ({ ...prev, gender: g }))}
                          className={`min-w-[44px] min-h-[44px] inline-flex items-center justify-center px-3 py-2 rounded-xl transition-all duration-150 active:scale-[0.98] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] ${
                            active
                              ? 'bg-[#B45309] text-white shadow-sm'
                              : 'text-zinc-600 hover:text-[#18181B]'
                          }`}
                        >
                          {g === 'Women' ? (
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.1"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="w-[18px] h-[18px]"
                              aria-hidden="true"
                            >
                              <circle cx="12" cy="9" r="5" />
                              <path d="M12 14v7" />
                              <path d="M9 18h6" />
                            </svg>
                          ) : (
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.1"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="w-[18px] h-[18px]"
                              aria-hidden="true"
                            >
                              <circle cx="10" cy="14" r="5" />
                              <path d="M13.5 10.5L19 5" />
                              <path d="M15 5h4v4" />
                            </svg>
                          )}
                          <span className="sr-only">{g}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Interactive Input Container */}
                <div className="rounded-2xl border border-[#E5E0D8] bg-[#FDFCF9] p-5 sm:p-7">
                  {state.inputMode === 'quiz' ? (
                    <QuizTab
                      answers={state.quizAnswers}
                      onChange={(next) =>
                        setState((prev) => ({ ...prev, quizAnswers: next }))
                      }
                    />
                  ) : (
                    <DrapePickerTab
                      selectedSwatchId={state.selectedSwatchId}
                      onSelectSwatch={(id) =>
                        setState((prev) => ({ ...prev, selectedSwatchId: id }))
                      }
                      selectedDrapeId={state.selectedDrapeId}
                      onSelectDrape={(id) =>
                        setState((prev) => ({ ...prev, selectedDrapeId: id }))
                      }
                    />
                  )}
                </div>
              </section>

              {/* Results Panel */}
              <ResultsPanel
                result={result}
                gender={state.gender}
                onGenderChange={(gender) => setState((prev) => ({ ...prev, gender }))}
                occasion={state.occasion}
                onOccasionChange={(occasion) => setState((prev) => ({ ...prev, occasion }))}
                onReset={handleReset}
              />

              {/* AdSense Slot 1: Below Results Card */}
              <AdSlot slotId="home-below-results" placement="below-results" />

              {/* AdSense Slot 2: Above FAQ */}
              <AdSlot slotId="home-above-faq" placement="above-faq" />

              <FaqSection faqs={HOME_FAQS} />

              <InternalLinkingMatrix onNavigate={navigate} />
            </div>
          </>
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
