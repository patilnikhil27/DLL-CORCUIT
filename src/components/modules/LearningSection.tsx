import React, { useState } from 'react';
import {
  QUIZ_QUESTIONS,
  SOLVED_EXAMPLES,
  VIVA_QUESTIONS,
} from '../../data/learningContent';
import {
  Award,
  HelpCircle,
  CheckCircle,
  XCircle,
  FileText,
  RotateCcw,
} from 'lucide-react';

export const LearningSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'QUIZ' | 'SOLVED' | 'VIVA'>('QUIZ');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSelectOption = (questionId: number, optionIdx: number) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIdx,
    }));
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setSubmitted(false);
  };

  const calculateScore = () => {
    let score = 0;
    QUIZ_QUESTIONS.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        score++;
      }
    });
    return score;
  };

  return (
    <div className="space-y-6">
      {/* Header & Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-lg">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              📚
            </span>
            Learning Resources & Practice Lab
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Review formulas, solved examples, viva questions, and test your knowledge with instant evaluation.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('QUIZ')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'QUIZ'
                ? 'bg-cyan-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Award className="w-4 h-4" /> Lab Quiz
          </button>
          <button
            onClick={() => setActiveTab('SOLVED')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'SOLVED'
                ? 'bg-cyan-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4" /> Solved Examples
          </button>
          <button
            onClick={() => setActiveTab('VIVA')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'VIVA'
                ? 'bg-cyan-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <HelpCircle className="w-4 h-4" /> Viva Questions
          </button>
        </div>
      </div>

      {/* TAB 1: QUIZ */}
      {activeTab === 'QUIZ' && (
        <div className="space-y-6">
          {/* Score banner if submitted */}
          {submitted && (
            <div className="p-5 bg-gradient-to-r from-cyan-950/60 to-slate-900 border border-cyan-500/40 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-cyan-500/20 text-cyan-300 rounded-xl font-black text-2xl font-mono">
                  {calculateScore()} / {QUIZ_QUESTIONS.length}
                </div>
                <div>
                  <h3 className="font-bold text-white text-base">Quiz Completed!</h3>
                  <p className="text-xs text-slate-400">
                    {calculateScore() >= 5
                      ? 'Outstanding performance! You have a strong grasp of DSAM concepts.'
                      : 'Good effort! Review the explanations below to master the fundamentals.'}
                  </p>
                </div>
              </div>
              <button
                onClick={handleResetQuiz}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded-xl text-xs font-bold border border-slate-700 flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" /> Retake Quiz
              </button>
            </div>
          )}

          {/* Question Cards */}
          <div className="space-y-4">
            {QUIZ_QUESTIONS.map((q, idx) => {
              const selected = selectedAnswers[q.id];
              const isCorrect = selected === q.correctAnswer;

              return (
                <div
                  key={q.id}
                  className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/20">
                        {q.unit}
                      </span>
                      <h4 className="text-sm font-bold text-slate-100 mt-2">
                        {idx + 1}. {q.question}
                      </h4>
                    </div>
                  </div>

                  {/* Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      const isOptionSelected = selected === optIdx;
                      let optionStyle = 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700';

                      if (submitted) {
                        if (optIdx === q.correctAnswer) {
                          optionStyle = 'bg-emerald-950/40 border-emerald-500 text-emerald-200 font-bold';
                        } else if (isOptionSelected && !isCorrect) {
                          optionStyle = 'bg-rose-950/40 border-rose-500 text-rose-200';
                        }
                      } else if (isOptionSelected) {
                        optionStyle = 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold';
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => handleSelectOption(q.id, optIdx)}
                          className={`p-3 rounded-xl border text-left text-xs transition-all flex items-center justify-between ${optionStyle}`}
                        >
                          <span>{opt}</span>
                          {submitted && optIdx === q.correctAnswer && (
                            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                          )}
                          {submitted && isOptionSelected && !isCorrect && (
                            <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation if submitted */}
                  {submitted && (
                    <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 text-xs text-slate-400 space-y-1">
                      <strong className="text-slate-300 block">Explanation:</strong>
                      <p>{q.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!submitted && (
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setSubmitted(true)}
                disabled={Object.keys(selectedAnswers).length === 0}
                className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm rounded-xl shadow-lg shadow-cyan-600/30 transition-all"
              >
                Submit Answers ({Object.keys(selectedAnswers).length}/{QUIZ_QUESTIONS.length})
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: SOLVED EXAMPLES */}
      {activeTab === 'SOLVED' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOLVED_EXAMPLES.map((ex) => (
            <div
              key={ex.id}
              className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/20">
                  {ex.unit}
                </span>
                <h4 className="text-sm font-bold text-slate-100">{ex.title}</h4>
                <p className="text-xs text-slate-400">{ex.problem}</p>
              </div>

              <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 text-xs font-mono space-y-1.5 text-slate-300">
                <strong className="text-cyan-400 block mb-1">Step-by-step Solution:</strong>
                {ex.solution.map((s, idx) => (
                  <div key={idx}>{s}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: VIVA QUESTIONS */}
      {activeTab === 'VIVA' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {VIVA_QUESTIONS.map((v) => (
            <div
              key={v.id}
              className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 shadow-md space-y-3"
            >
              <div className="flex items-start gap-2">
                <HelpCircle className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <h4 className="text-sm font-bold text-slate-100">{v.question}</h4>
              </div>
              <p className="text-xs text-slate-400 pl-7 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                {v.answer}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
