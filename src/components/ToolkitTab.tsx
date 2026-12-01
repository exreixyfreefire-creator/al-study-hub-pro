'use client';

import React, { useMemo, useState } from 'react';
import {
  CheckSquare,
  LineChart,
  BookMarked,
  Sparkles,
  WifiOff,
  Send,
  Plus,
  Search,
} from 'lucide-react';
import type {
  AppSettings,
  PastPaperScore,
  ScheduleTask,
  SubjectId,
} from '@/lib/types';
import { SUBJECT_META, UI_TEXT } from '@/lib/i18n';
import { SL_AL_FORMULA_VAULT, SL_AL_SYLLABUS } from '@/lib/syllabusData';

interface ToolkitTabProps {
  settings: AppSettings;
  isOnline: boolean;
  syllabusProgress: Record<string, boolean>;
  onToggleUnit: (unitId: string) => void;
  pastPaperScores: PastPaperScore[];
  onAddScore: (score: PastPaperScore) => void;
  onImportAiSchedule: (tasks: ScheduleTask[]) => void;
}

export default function ToolkitTab({
  settings,
  isOnline,
  syllabusProgress,
  onToggleUnit,
  pastPaperScores,
  onAddScore,
  onImportAiSchedule,
}: ToolkitTabProps) {
  const t = UI_TEXT[settings.language];
  const [subTab, setSubTab] = useState<'formulas' | 'syllabus' | 'papers' | 'ai'>('formulas');

  // Formula Vault filters
  const [vaultSubject, setVaultSubject] = useState<'all' | SubjectId>('all');
  const [vaultSearch, setVaultSearch] = useState('');

  // Syllabus filter
  const [sylSubject, setSylSubject] = useState<SubjectId>('maths');

  // Past paper form
  const [ppYear, setPpYear] = useState(2025);
  const [ppSubject, setPpSubject] = useState<SubjectId>('physics');
  const [pp1, setPp1] = useState(38);
  const [pp2, setPp2] = useState(34);

  // Gemini AI Tutor state
  const [aiMode, setAiMode] = useState<'doubt-solver' | 'quiz' | 'short-notes' | 'study-plan'>(
    'doubt-solver'
  );
  const [aiPrompt, setAiPrompt] = useState('');
  const [weakSubjects, setWeakSubjects] = useState('Organic Chemistry, Trigonometry');
  const [dailyHours, setDailyHours] = useState(6);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiOutput, setAiOutput] = useState('');
  const [generatedPlan, setGeneratedPlan] = useState<
    Array<{ dayOffset: number; startTime: string; endTime: string; subject: SubjectId; unit: string }>
  >([]);

  const filteredFormulas = useMemo(() => {
    const q = vaultSearch.toLowerCase().trim();
    return SL_AL_FORMULA_VAULT.filter((f) => {
      if (vaultSubject !== 'all' && f.subject !== vaultSubject) return false;
      if (!q) return true;
      return (
        f.title.toLowerCase().includes(q) ||
        f.formula.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        f.notesSi.toLowerCase().includes(q)
      );
    });
  }, [vaultSubject, vaultSearch]);

  const subjectUnits = useMemo(
    () => SL_AL_SYLLABUS.filter((u) => u.subject === sylSubject),
    [sylSubject]
  );

  const handleAddScore = (e: React.FormEvent) => {
    e.preventDefault();
    onAddScore({
      id: `pp_${Date.now()}`,
      year: ppYear,
      subject: ppSubject,
      paper1: pp1,
      paper2: pp2,
      total: pp1 + pp2,
      dateLogged: new Date().toISOString().slice(0, 10),
    });
  };

  const handleRunAi = async () => {
    if (!isOnline) return;
    setAiLoading(true);
    setAiOutput('');
    setGeneratedPlan([]);
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: aiMode,
          prompt: aiPrompt,
          language: settings.language,
          model: settings.geminiModel,
          apiKey: settings.geminiApiKey || undefined,
          planInput:
            aiMode === 'study-plan'
              ? {
                  stream: settings.stream,
                  examYear: settings.batch,
                  weakSubjects,
                  dailyHours,
                }
              : undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'AI error');
      if (aiMode === 'study-plan' && data.result?.sessions) {
        setAiOutput(data.result.summary || '7-Day A/L Study Plan Ready!');
        setGeneratedPlan(data.result.sessions);
      } else {
        setAiOutput(data.text || data.raw || '');
      }
    } catch (err: unknown) {
      setAiOutput(
        `⚠️ ${err instanceof Error ? err.message : 'Please add your Gemini API Key in Settings.'}`
      );
    } finally {
      setAiLoading(false);
    }
  };

  const importPlanToSchedule = () => {
    const baseDate = new Date();
    const tasks: ScheduleTask[] = generatedPlan.map((s, idx) => {
      const d = new Date(baseDate.getTime() + (s.dayOffset || 0) * 86400000);
      return {
        id: `ai_${Date.now()}_${idx}`,
        date: d.toISOString().slice(0, 10),
        startTime: s.startTime || '06:00',
        endTime: s.endTime || '08:00',
        subject: s.subject || 'maths',
        unit: s.unit || 'AI Study Block',
        reminderEnabled: true,
        completed: false,
      };
    });
    onImportAiSchedule(tasks);
    setAiOutput((prev) => `${prev}\n\n✅ Added ${tasks.length} study blocks to your Schedule tab!`);
  };

  // Line Chart points for Past Papers
  const chartScores = [...pastPaperScores].sort((a, b) => a.year - b.year).slice(-10);

  return (
    <div className="space-y-5">
      {/* Sub-navigation */}
      <div className="glass-card rounded-3xl p-2 grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {(
          [
            { id: 'formulas', label: t.formulaVault, icon: BookMarked },
            { id: 'syllabus', label: t.syllabusTracker, icon: CheckSquare },
            { id: 'papers', label: t.pastPapers, icon: LineChart },
            { id: 'ai', label: t.aiTutor, icon: Sparkles },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = subTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSubTab(item.id)}
              className={`py-2.5 px-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                active
                  ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. FORMULA & TRIGONOMETRY VAULT */}
      {subTab === 'formulas' && (
        <div className="space-y-4">
          <div className="glass-card rounded-3xl p-4 flex flex-wrap gap-3 items-center justify-between">
            <div className="flex flex-wrap gap-1.5">
              {(['all', 'maths', 'bio', 'physics', 'chemistry'] as const).map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setVaultSubject(sub)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
                    vaultSubject === sub
                      ? 'bg-sky-500 text-white border-sky-500'
                      : 'bg-white/60 dark:bg-slate-900/60 border-slate-300/60 dark:border-slate-700'
                  }`}
                >
                  {sub === 'all' ? 'All Subjects' : SUBJECT_META[sub][settings.language]}
                </button>
              ))}
            </div>
            <div className="relative min-w-[200px] flex-1 max-w-xs">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search sin2A, Ψw, Hardy-Weinberg..."
                value={vaultSearch}
                onChange={(e) => setVaultSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300/60 dark:border-slate-700 text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredFormulas.map((entry) => (
              <div key={entry.id} className="glass-card rounded-3xl p-5 space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span
                    className={`px-2.5 py-0.5 rounded-full border font-semibold ${SUBJECT_META[entry.subject].badgeBg}`}
                  >
                    {entry.category}
                  </span>
                </div>
                <h4 className="font-bold text-sm sm:text-base">{entry.title}</h4>
                <div className="p-3 rounded-2xl bg-slate-900 text-sky-300 font-mono text-xs sm:text-sm overflow-x-auto leading-relaxed">
                  {entry.formula}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {settings.language === 'si' ? entry.notesSi : entry.notesEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. SYLLABUS TRACKER */}
      {subTab === 'syllabus' && (
        <div className="glass-card rounded-3xl p-5 space-y-4">
          <div className="flex flex-wrap gap-2">
            {(['maths', 'bio', 'physics', 'chemistry'] as SubjectId[]).map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSylSubject(sub)}
                className={`px-4 py-2 rounded-xl text-xs font-bold border ${
                  sylSubject === sub
                    ? 'bg-sky-500 text-white border-sky-500'
                    : 'bg-white/60 dark:bg-slate-900/60 border-slate-300/60 dark:border-slate-700'
                }`}
              >
                {SUBJECT_META[sub][settings.language]}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            {subjectUnits.map((unit) => {
              const done = Boolean(syllabusProgress[unit.id]);
              return (
                <label
                  key={unit.id}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white/60 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={() => onToggleUnit(unit.id)}
                      className="w-4 h-4 accent-emerald-500"
                    />
                    <div>
                      <span className="text-[11px] font-mono text-sky-600 dark:text-sky-400 font-bold">
                        {unit.unitNumber}
                      </span>
                      <p className={`text-sm font-semibold ${done ? 'line-through opacity-60' : ''}`}>
                        {settings.language === 'si' ? unit.titleSi : unit.titleEn}
                      </p>
                    </div>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. PAST PAPER TRACKER & LINE CHART */}
      {subTab === 'papers' && (
        <div className="space-y-4">
          <form onSubmit={handleAddScore} className="glass-card rounded-3xl p-5 space-y-3">
            <h3 className="font-bold text-sm">Log Past Paper Marks (2015–2026)</h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-sm">
              <select
                value={ppYear}
                onChange={(e) => setPpYear(Number(e.target.value))}
                className="px-3 py-2 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700"
              >
                {Array.from({ length: 12 }, (_, i) => 2026 - i).map((yr) => (
                  <option key={yr} value={yr}>
                    {yr} A/L
                  </option>
                ))}
              </select>
              <select
                value={ppSubject}
                onChange={(e) => setPpSubject(e.target.value as SubjectId)}
                className="px-3 py-2 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700"
              >
                {(['maths', 'bio', 'physics', 'chemistry'] as SubjectId[]).map((s) => (
                  <option key={s} value={s}>
                    {SUBJECT_META[s][settings.language]}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min={0}
                max={50}
                value={pp1}
                onChange={(e) => setPp1(Number(e.target.value))}
                placeholder="Paper I (/50)"
                className="px-3 py-2 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700"
              />
              <input
                type="number"
                min={0}
                max={50}
                value={pp2}
                onChange={(e) => setPp2(Number(e.target.value))}
                placeholder="Paper II (/50)"
                className="px-3 py-2 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700"
              />
              <button
                type="submit"
                className="py-2 rounded-xl bg-sky-600 text-white font-bold flex items-center justify-center gap-1"
              >
                <Plus className="w-4 h-4" /> Log
              </button>
            </div>
          </form>

          {/* Clean SVG Progress Line Graph */}
          <div className="glass-card rounded-3xl p-5 space-y-3">
            <h4 className="font-bold text-sm">Past Paper Score Trend (%)</h4>
            {chartScores.length === 0 ? (
              <p className="text-xs text-slate-500">Log your first past paper above to view your progress curve.</p>
            ) : (
              <svg viewBox="0 0 400 130" className="w-full h-36 overflow-visible">
                <polyline
                  fill="none"
                  stroke="#0ea5e9"
                  strokeWidth="3"
                  points={chartScores
                    .map((s, i) => {
                      const x = chartScores.length === 1 ? 200 : (i / (chartScores.length - 1)) * 360 + 20;
                      const y = 110 - (Math.min(100, s.total) / 100) * 90;
                      return `${x},${y}`;
                    })
                    .join(' ')}
                />
                {chartScores.map((s, i) => {
                  const x = chartScores.length === 1 ? 200 : (i / (chartScores.length - 1)) * 360 + 20;
                  const y = 110 - (Math.min(100, s.total) / 100) * 90;
                  return (
                    <g key={s.id}>
                      <circle cx={x} cy={y} r="4.5" fill="#10b981" />
                      <text x={x} y={y - 8} textAnchor="middle" fontSize="9" fill="currentColor">
                        {s.total}%
                      </text>
                      <text x={x} y={126} textAnchor="middle" fontSize="9" fill="#64748b">
                        {s.year}
                      </text>
                    </g>
                  );
                })}
              </svg>
            )}
          </div>
        </div>
      )}

      {/* 4. GEMINI AI STUDY ASSISTANT */}
      {subTab === 'ai' && (
        <div className="glass-card rounded-3xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-bold text-base flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-sky-500" /> {t.aiTutor}
              </h3>
              <p className="text-xs text-slate-500">
                Active Model: <span className="font-mono font-bold">{settings.geminiModel}</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'doubt-solver', label: 'Doubt & Maths Solver' },
                  { id: 'study-plan', label: 'Study Plan Generator' },
                  { id: 'quiz', label: '5 A/L MCQs' },
                  { id: 'short-notes', label: 'Short Notes' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setAiMode(m.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                    aiMode === m.id
                      ? 'bg-sky-500 text-white'
                      : 'bg-slate-200/70 dark:bg-slate-800'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {!isOnline ? (
            <div className="p-4 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-sm flex items-center gap-3">
              <WifiOff className="w-5 h-5 text-amber-500 shrink-0" />
              <span>
                You are currently offline. Connect to the internet and configure your Gemini API
                Key in Settings to unlock the AI Study Assistant.
              </span>
            </div>
          ) : (
            <div className="space-y-3">
              {aiMode === 'study-plan' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <input
                    type="text"
                    value={weakSubjects}
                    onChange={(e) => setWeakSubjects(e.target.value)}
                    placeholder="Weak Units (e.g. Organic, Mechanics, Genetics)"
                    className="px-3.5 py-2.5 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700"
                  />
                  <input
                    type="number"
                    min={1}
                    max={14}
                    value={dailyHours}
                    onChange={(e) => setDailyHours(Number(e.target.value))}
                    placeholder="Daily Free Hours"
                    className="px-3.5 py-2.5 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700"
                  />
                </div>
              ) : (
                <textarea
                  rows={3}
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Enter any Combined Maths equation, Physics problem, Organic conversion, or Biology essay topic..."
                  className="w-full px-4 py-3 rounded-2xl bg-white/70 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
                />
              )}

              <button
                type="button"
                disabled={aiLoading}
                onClick={handleRunAi}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-bold text-sm inline-flex items-center gap-2 shadow-sm"
              >
                <Send className="w-4 h-4" />
                {aiLoading ? 'Gemini is thinking...' : 'Generate Answer'}
              </button>

              {aiOutput && (
                <div className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 whitespace-pre-wrap text-sm leading-relaxed">
                  {aiOutput}
                </div>
              )}

              {generatedPlan.length > 0 && (
                <button
                  type="button"
                  onClick={importPlanToSchedule}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-sm"
                >
                  + Add All {generatedPlan.length} Generated Blocks to Schedule Tab
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
