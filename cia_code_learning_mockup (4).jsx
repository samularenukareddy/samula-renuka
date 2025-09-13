import React, { useRef } from "react";

// CIA_CodeLearningMockup.jsx
// Single-file React component. Tailwind CSS required in the host project.
// Optional: `npm install html2canvas` to enable the "Export as PNG" button.

export default function CIA_CodeLearningMockup() {
  const containerRef = useRef(null);

  async function exportAsImage() {
    try {
      const html2canvas = (await import("html2canvas")).default;
      const canvas = await html2canvas(containerRef.current, { scale: 2 });
      const url = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = url;
      a.download = "cia-code-learning-mockup.png";
      a.click();
    } catch (err) {
      alert("html2canvas not available or export failed. Install html2canvas to use this feature.");
      console.error(err);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-start justify-center p-8">
      <div
        ref={containerRef}
        className="relative w-full max-w-6xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200"
      >
        {/* Watermark background text */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -left-40 text-8xl md:text-[140px] font-extrabold text-slate-200 opacity-10 transform -rotate-12 select-none">
            PROGRAMMING PLATFORM
          </div>
          <div className="absolute bottom-6 right-8 text-sm text-slate-200 opacity-8 tracking-widest select-none">
            CIA — CODE LEARNING ASSISTANT
          </div>
        </div>

        {/* Header */}
        <header className="relative z-10 flex items-center px-8 py-6 border-b border-slate-100 bg-gradient-to-r from-white via-slate-50 to-white">
          <div className="flex items-center gap-4">
            {/* Logo on the left */}
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-indigo-600 to-cyan-500 flex items-center justify-center shadow-md">
                <span className="text-white font-extrabold tracking-widest">CIA</span>
              </div>
              <div className="text-slate-700 font-semibold">CODE LEARNING ASSISTANT</div>
            </div>
          </div>

          {/* Title centered */}
          <div className="absolute left-1/2 transform -translate-x-1/2 text-center">
            <h1 className="text-2xl md:text-3xl font-extrabold uppercase tracking-tight">
              <span className="text-slate-800">Empower</span>
              <span className="text-indigo-600"> · </span>
              <span className="text-slate-800">Code</span>
              <span className="text-indigo-600"> · </span>
              <span className="text-slate-800">Comprehend</span>
            </h1>
            <p className="text-sm text-slate-500 mt-1">An erudite platform for nascent coders — lucid guidance, incisive analysis.</p>
          </div>

          <div className="ml-auto flex items-center gap-3">
            <button
              onClick={exportAsImage}
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:brightness-110 shadow"
            >
              Export as PNG
            </button>
          </div>
        </header>

        {/* Main content */}
        <main className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
          {/* Left column: feature list */}
          <section className="col-span-1 md:col-span-1 space-y-6">
            <Card title="Code Analysis" subtitle="Automated scrutiny and elucidation">
              <p>
                A compendious engine that inspects source code to reveal latent antipatterns, complexity hotspots,
                and optimization vectors. Explanations are prosaic yet perspicuous for beginners.
              </p>
            </Card>

            <Card title="Error Detection" subtitle="Proactive fault identification">
              <p>
                Real-time syntactic and semantic error identification with prescriptive remediation steps. Alerts are
                contextualized with exemplary fixes and rationale to foster comprehension.
              </p>
            </Card>

            <Card title="Debugging Suggestions" subtitle="Strategic, pedagogic troubleshooting">
              <p>
                Systematic debugging pathways that recommend breakpoints, variable introspection, and differential
                testing strategies to streamline problem-solving and inculcate disciplined debugging habits.
              </p>
            </Card>
          </section>

          {/* Center column: laptop mockup / code preview */}
          <section className="col-span-1 md:col-span-1 flex items-center justify-center">
            <div className="w-full max-w-md">
              <div className="rounded-2xl overflow-hidden shadow-lg border">
                {/* Mock laptop top bar */}
                <div className="bg-slate-900 px-4 py-3 flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                  <div className="ml-auto text-xs text-slate-400">index.js — CIA Sandbox</div>
                </div>

                {/* Code area */}
                <pre className="px-4 py-6 bg-[#0b1220] text-sm text-slate-100 font-mono overflow-auto" style={{ minHeight: 260 }}>
{`function greet(name) {
  // Intentionally simple: demonstrates diagnostics
  if (!name) throw new Error('Name required');
  return 'Hello, ' + name;
}

console.log(greet('Student'));
`}
                </pre>

                {/* Footer with analysis badges */}
                <div className="px-4 py-4 bg-white flex items-center gap-3">
                  <div className="text-xs font-semibold bg-emerald-100 text-emerald-800 px-2 py-1 rounded">No syntax errors</div>
                  <div className="text-xs font-semibold bg-amber-100 text-amber-800 px-2 py-1 rounded">Potential exception on missing arg</div>
                  <div className="ml-auto text-xs text-slate-500">Latency: 45ms · Confidence: 92%</div>
                </div>
              </div>
            </div>
          </section>

          {/* Right column: exercises, task forces, tutorials */}
          <section className="col-span-1 md:col-span-1 space-y-6">
            <Card title="Exercise Generation" subtitle="Tailored practice cohorts">
              <p>
                Dynamically curated exercises calibrated to a learner's proficiency. Each problem includes stepwise
                hints, exemplar solutions, and progressive difficulty tiers.
              </p>
            </Card>

            <Card title="Task Forces" subtitle="Collaborative micro-projects">
              <p>
                Short, mission-oriented group tasks that emulate real-world workflows. Roles and deliverables are
                delineated to cultivate teamwork and practical engineering judgement.
              </p>
            </Card>

            <Card title="Interactive Tutorials" subtitle="Immersive, scaffolded learning">
              <p>
                Guided, hands-on tutorials that interleave didactic expositions with executable code sandboxes and
                instant feedback loops to accelerate mastery.
              </p>
            </Card>
          </section>
        </main>

        {/* Footer with brief description */}
        <footer className="relative z-10 border-t border-slate-100 px-8 py-6 bg-white">
          <div className="text-sm text-slate-600 max-w-4xl">
            <strong className="font-semibold">CIA — CODE LEARNING ASSISTANT</strong> is an educational platform that
            amalgamates algorithmic analysis, heuristic debugging, bespoke exercises, and cooperative assignments to
            shepherd fledgling developers toward competence. Its ethos is clarity, rigor, and pragmatic pedagogy.
          </div>
        </footer>
      </div>
    </div>
  );
}

function Card({ title, subtitle, children }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border">
      <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
      <div className="text-xs text-indigo-600 font-medium uppercase tracking-wider mt-1">{subtitle}</div>
      <div className="mt-3 text-sm text-slate-600">{children}</div>
    </div>
  );
}
