import React, { useState, useEffect, useMemo } from 'react';
import {
  ShieldAlert,
  TrendingUp,
  Zap,
  Target,
  Users,
  Clock,
  BarChart3,
  ChevronRight,
  Calculator,
  ArrowRight,
  ExternalLink,
  Globe
} from 'lucide-react';

const App = () => {
  const [scores, setScores] = useState({
    p1_1: 0, p1_2: 0, p1_3: 0, p1_4: 0,
    p2_1: 0, p2_2: 0, p2_3: 0, p2_4: 0,
    p3_1: 0, p3_2: 0
  });

  const [dealValue, setDealValue] = useState(1000000); // 10L default
  const [cycleMonths, setCycleMonths] = useState(6);

  const CALENDLY_LINK = "https://calendly.com/prashanthg/meeting";
  const SECONDARY_CTA_LINK = "https://www.growthaspire.com/ai-first-business-2";

  const phases = [
    {
      id: 'p1',
      title: 'Phase 1: Deal Intelligence',
      subtitle: 'The "Foggy Windshield" Check',
      icon: <Target className="w-5 h-5" />,
      questions: [
        { id: 'p1_1', label: 'Conversation Context', desc: 'Captures why prospects hesitate automatically vs. relying on rep summaries.' },
        { id: 'p1_2', label: 'Sentiment Tracking', desc: 'Instantly see stakeholder sentiment shifts (Champion to Skeptic) across threads.' },
        { id: 'p1_3', label: 'Hidden Stakeholders', desc: 'Alerts when Legal/Procurement enters threads but hasn\'t been engaged.' },
        { id: 'p1_4', label: 'Competitor Mentions', desc: 'Automated alerts the moment a competitor is mentioned in Zoom/Email.' },
      ]
    },
    {
      id: 'p2',
      title: 'Phase 2: Execution & Velocity',
      subtitle: 'The "Manual Drag" Check',
      icon: <Clock className="w-5 h-5" />,
      questions: [
        { id: 'p2_1', label: 'Data Entry ROI', desc: 'Reps spend < 4 hours/week manually updating deal stages and activities.' },
        { id: 'p2_2', label: 'Follow-up Lag', desc: 'Customized "Recap" emails sent within 24 hours of technical discovery.' },
        { id: 'p2_3', label: 'Content Precision', desc: 'Knowing exactly which case study to send based on specific objections.' },
        { id: 'p2_4', label: 'Pipeline Hygiene', desc: 'Automatic flagging of "Zombie Deals" (30+ days no activity) for Win-Back.' },
      ]
    },
    {
      id: 'p3',
      title: 'Phase 3: Coaching & Scalability',
      subtitle: 'The "Rep Gap" Check',
      icon: <Users className="w-5 h-5" />,
      questions: [
        { id: 'p3_1', label: 'Real-Time Coaching', desc: 'Junior reps have "AI Deal Coach" prompts during live pricing/objection calls.' },
        { id: 'p3_2', label: 'Win/Loss Analysis', desc: 'Instant report on top 3 patterns causing "Lost" deals vs. "Gut Feel".' },
      ]
    }
  ];

  const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);

  const scoreResult = useMemo(() => {
    if (totalScore === 0) return null;
    if (totalScore <= 25) return {
      label: 'High Manual Tax',
      color: 'text-red-600 bg-red-50',
      border: 'border-red-200',
      progress: 'bg-red-500',
      description: 'Your Enterprise sales are likely suffering from significant "Closing Delays." You are paying a high price in stalled revenue.'
    };
    if (totalScore <= 40) return {
      label: 'Maturing Process',
      color: 'text-blue-600 bg-blue-50',
      border: 'border-blue-200',
      progress: 'bg-blue-500',
      description: 'You have some visibility, but your reps are likely burnt out by administrative drag.'
    };
    return {
      label: 'AI-First Leader',
      color: 'text-green-600 bg-green-50',
      border: 'border-green-200',
      progress: 'bg-green-500',
      description: 'You are leveraging a "System of Intelligence" to outpace the market.'
    };
  }, [totalScore]);

  const potentialRevenue = useMemo(() => {
    return Math.round(dealValue * 0.15);
  }, [dealValue]);

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handleScoreChange = (id, val) => {
    setScores(prev => ({ ...prev, [id]: val }));
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <ShieldAlert className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-xl tracking-tight text-slate-800">Enterprise Sales AI Audit</h1>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Growth Aspire Velocity Tool</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs font-semibold text-slate-400 uppercase">Velocity Score</p>
              <p className={`text-2xl font-black ${scoreResult ? scoreResult.progress.replace('bg-', 'text-') : 'text-slate-300'}`}>
                {totalScore}<span className="text-sm font-normal text-slate-400">/50</span>
              </p>
            </div>
            <div className="w-24 md:w-32 h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
              <div
                className={`h-full transition-all duration-500 ease-out ${scoreResult ? scoreResult.progress : 'bg-slate-300'}`}
                style={{ width: `${(totalScore / 50) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        {/* Intro */}
        <section className="mb-12 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-slate-800 leading-tight">
            Identify the <span className="text-blue-600">"Manual Tax"</span> draining your revenue.
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl leading-relaxed">
            In long-cycle Enterprise sales, "no" isn't your biggest enemy—<strong>stalled deals are</strong>.
            Use this audit to identify where AI-driven intelligence can accelerate your 2026 targets.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Audit Checklist */}
          <div className="lg:col-span-2 space-y-8">
            {phases.map((phase) => (
              <div key={phase.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                  <div className="flex items-center gap-3 mb-1">
                    <div className="text-blue-600">{phase.icon}</div>
                    <h3 className="font-bold text-lg">{phase.title}</h3>
                  </div>
                  <p className="text-sm text-slate-500 font-medium">{phase.subtitle}</p>
                </div>

                <div className="divide-y divide-slate-100">
                  {phase.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/30 transition-colors">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div className="flex-1">
                          <h4 className="font-semibold text-slate-800 mb-1">{q.label}</h4>
                          <p className="text-sm text-slate-500 leading-relaxed">{q.desc}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((num) => (
                            <button
                              key={num}
                              onClick={() => handleScoreChange(q.id, num)}
                              className={`w-10 h-10 rounded-lg font-bold transition-all flex items-center justify-center border-2 
                                ${scores[q.id] === num
                                  ? 'bg-blue-600 border-blue-600 text-white scale-110 shadow-lg shadow-blue-200'
                                  : 'border-slate-200 text-slate-400 hover:border-blue-300 hover:text-blue-500'}`}
                            >
                              {num}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Final Footer Section */}
            <div className="pt-8 border-t border-slate-200 flex flex-col items-center md:items-start gap-4">
              <h4 className="font-bold text-slate-800 text-lg italic tracking-tight">Ready to unstick your pipeline?</h4>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <a
                  href={SECONDARY_CTA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-600 hover:text-blue-600 font-semibold text-sm transition-colors bg-white px-5 py-3 rounded-xl border border-slate-200 shadow-sm"
                >
                  <Globe className="w-4 h-4" />
                  Learn more about GrowthAspire offerings
                  <ExternalLink className="w-3 h-3 opacity-50" />
                </a>
              </div>
            </div>
          </div>

          {/* Side Panels */}
          <div className="space-y-6">
            {/* Score Result Card */}
            <div className={`p-6 rounded-2xl border-2 transition-all duration-500 sticky top-24 ${scoreResult ? `${scoreResult.border} ${scoreResult.color}` : 'bg-white border-slate-200 text-slate-400 opacity-50'}`}>
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="w-5 h-5" />
                <h3 className="font-bold uppercase tracking-wider text-sm">Audit Findings</h3>
              </div>

              {!scoreResult ? (
                <div className="py-4 text-center">
                  <p className="text-sm italic">Start scoring the checklist to see your results...</p>
                </div>
              ) : (
                <>
                  <p className="text-3xl font-black mb-2">{scoreResult.label}</p>
                  <p className="text-sm leading-relaxed mb-6 opacity-90">{scoreResult.description}</p>
                  <div className="pt-4 border-t border-current border-opacity-20 flex justify-between items-center">
                    <span className="text-xs font-bold uppercase">Maturity Level</span>
                    <span className="font-bold">{Math.round((totalScore / 50) * 100)}%</span>
                  </div>
                </>
              )}
            </div>

            {/* ROI Calculator */}
            <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl">
              <div className="flex items-center gap-2 mb-6">
                <Calculator className="w-5 h-5 text-blue-400" />
                <h3 className="font-bold text-sm uppercase tracking-widest text-slate-400">Cost of Inaction</h3>
              </div>

              <div className="space-y-6 mb-8">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Avg Enterprise Deal (₹)</label>
                  <input
                    type="number"
                    value={dealValue}
                    onChange={(e) => setDealValue(Number(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Sales Cycle (Months)</label>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="1"
                      max="24"
                      value={cycleMonths}
                      onChange={(e) => setCycleMonths(Number(e.target.value))}
                      className="flex-1 accent-blue-500"
                    />
                    <span className="w-12 text-center font-bold text-blue-400">{cycleMonths}m</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-600/10 border border-blue-500/20 rounded-xl p-4">
                <p className="text-xs text-blue-300 font-medium mb-1 italic">Impact of 15% Cycle Reduction:</p>
                <p className="text-2xl font-black text-blue-400">{formatCurrency(potentialRevenue)}</p>
                <p className="text-[10px] text-slate-400 mt-2 leading-tight uppercase tracking-tighter">Potential Cash Flow reclaimed per deal this year</p>
              </div>
            </div>

            {/* CTA */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden group">
              <div className="relative z-10">
                <h3 className="font-bold text-lg mb-2">Unstick your pipeline.</h3>
                <p className="text-blue-100 text-sm mb-6 leading-relaxed">
                  Take your 3 most "Stalled" deals and show you exactly how an AI Deal Coach would move them forward.
                </p>
                <a
                  href={CALENDLY_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-white text-blue-600 font-bold py-3 rounded-xl flex items-center justify-center gap-2 group-hover:bg-blue-50 transition-all shadow-lg shadow-black/20"
                >
                  Schedule Diagnostic <ArrowRight className="w-4 h-4" />
                </a>
                <p className="text-center mt-4 text-[10px] font-medium text-blue-200/60 uppercase tracking-widest">
                  15-Minute Sales Velocity Diagnostic
                </p>
              </div>
              <TrendingUp className="absolute -right-4 -bottom-4 w-32 h-32 text-white/5 rotate-12" />
            </div>
          </div>
        </div>
      </main>

      {/* Sticky Bottom Footer for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 md:hidden shadow-2xl flex justify-between items-center z-40">
        <div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Current Score</p>
          <p className={`text-xl font-black ${scoreResult ? scoreResult.progress.replace('bg-', 'text-') : 'text-slate-300'}`}>
            {totalScore} <span className="text-xs font-normal">/ 50</span>
          </p>
        </div>
        <a
          href={CALENDLY_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold text-sm flex items-center gap-2 shadow-lg shadow-blue-200"
        >
          Diagnostic <ChevronRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};

export default App;