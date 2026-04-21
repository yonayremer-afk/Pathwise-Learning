export default function PathwiseLandingPage() {
  const navItems = ["How it Works", "Who It's For", "Why Pathwise", "Contact"];

  const phases = [
    {
      step: "01",
      title: "Plan the pathway",
      body:
        "We map the student's target schools, intended majors, transfer requirements, and ideal course sequence before costly mistakes happen.",
    },
    {
      step: "02",
      title: "Execute with precision",
      body:
        "We guide community college enrollment, course selection, academic pacing, and support strategy to protect GPA and maintain momentum.",
    },
    {
      step: "03",
      title: "Apply from strength",
      body:
        "We manage the transfer application process with clear positioning, essay guidance, and a plan built around real requirements—not guesswork.",
    },
  ];

  const audience = [
    "Students with a strong academic foundation who want a smarter route to selective universities",
    "Families looking for a more structured and cost-efficient alternative to the traditional freshman admissions process",
    "Students who would benefit from a guided community college transfer strategy instead of navigating the system alone",
  ];

  const features = [
    "Personalized school + major targeting",
    "Transfer requirement mapping",
    "Course planning and enrollment support",
    "Academic pacing and GPA protection",
    "Application strategy and essay guidance",
    "Parent visibility and structured milestones",
  ];

  const differentiators = [
    {
      label: "More structured",
      text: "Transfer admissions are driven more by completed coursework, GPA, and major preparation than by the ambiguity of freshman admissions.",
    },
    {
      label: "More efficient",
      text: "A well-designed transfer pathway can reduce cost, limit wasted credits, and create a clearer timeline to a top university.",
    },
    {
      label: "More supported",
      text: "Most families do not know how to optimize articulation, sequencing, and timing. We bring structure to every step.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-slate-900">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[720px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(46,91,255,0.12),transparent_58%)]" />
        <div className="absolute right-[-120px] top-[280px] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(15,23,42,0.09),transparent_60%)]" />
        <div className="absolute left-[-140px] bottom-[60px] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.08),transparent_60%)]" />
      </div>

      <header className="sticky top-0 z-30 border-b border-white/60 bg-[#F5F7FA]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <div className="flex items-center gap-3">
            <BrandMark />
            <div className="text-[24px] font-semibold tracking-[-0.03em] text-slate-900">
              Path<span className="text-slate-500">wise</span>
            </div>
          </div>
          <nav className="hidden items-center gap-8 text-sm text-slate-600 md:flex">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} className="transition hover:text-slate-900">
                {item}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="rounded-full border border-slate-900 bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            Inquire Now
          </a>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 pb-16 pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:pb-24 lg:pt-24">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-slate-600 shadow-sm">
              Structured transfer pathways for ambitious students
            </div>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] tracking-[-0.05em] text-slate-950 md:text-6xl lg:text-[72px]">
              Engineering the path to top university admission.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 md:text-xl">
              Pathwise designs and manages a smarter transfer pathway through community college—helping students pursue selective universities with more structure, more clarity, and less wasted motion.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3.5 text-sm font-medium text-white shadow-[0_12px_30px_rgba(15,23,42,0.16)] transition hover:-translate-y-0.5 hover:bg-slate-800"
              >
                Request a Student Pathway Review
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
              >
                See How It Works
              </a>
            </div>

            <div className="mt-12 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
              <MetricCard value="Structured" label="transfer planning built around real requirements" />
              <MetricCard value="Selective" label="school and major targeting with execution support" />
              <MetricCard value="High-touch" label="guidance for both students and families" />
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-[32px] bg-gradient-to-b from-white/70 to-transparent blur-2xl" />
            <div className="relative overflow-hidden rounded-[32px] border border-white/80 bg-white/80 p-6 shadow-[0_30px_80px_rgba(15,23,42,0.14)] backdrop-blur-xl md:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-slate-500">What Pathwise does</p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-slate-950">
                    A transfer pathway, not tutoring.
                  </h2>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                  Built for clarity
                </div>
              </div>

              <div className="mt-8 grid gap-4">
                {features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white px-4 py-4 shadow-sm"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white">
                      <CheckIcon />
                    </div>
                    <div className="text-sm font-medium text-slate-700">{feature}</div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-[28px] border border-slate-200 bg-slate-950 p-6 text-white">
                <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Positioning</div>
                <p className="mt-3 text-xl font-medium leading-8 tracking-[-0.03em] text-white">
                  We help families replace uncertainty with a structured pathway grounded in coursework, planning, and execution.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="why-pathwise" className="mx-auto max-w-7xl px-6 py-8 lg:px-10 lg:py-12">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {differentiators.map((item) => (
              <div
                key={item.label}
                className="rounded-[28px] border border-slate-200 bg-white p-7 shadow-[0_10px_30px_rgba(15,23,42,0.05)]"
              >
                <div className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">{item.label}</div>
                <p className="mt-4 text-base leading-7 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">How it works</div>
              <h2 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-slate-950 md:text-5xl">
                A disciplined process designed to reduce guesswork.
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
                The traditional admissions process feels opaque because it is. Pathwise introduces a more deliberate system—one built around planning, execution, and a transfer strategy that families can actually understand.
              </p>
            </div>
            <div className="space-y-5">
              {phases.map((phase) => (
                <div
                  key={phase.step}
                  className="group rounded-[30px] border border-slate-200 bg-white p-7 shadow-[0_12px_40px_rgba(15,23,42,0.06)] transition hover:-translate-y-0.5"
                >
                  <div className="flex items-start gap-5">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-sm font-semibold text-white shadow-lg">
                      {phase.step}
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold tracking-[-0.03em] text-slate-950">{phase.title}</h3>
                      <p className="mt-3 text-base leading-7 text-slate-600">{phase.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-8 lg:px-10 lg:py-12">
          <div className="overflow-hidden rounded-[36px] border border-slate-200 bg-[linear-gradient(180deg,#0f172a_0%,#111827_100%)] text-white shadow-[0_30px_80px_rgba(15,23,42,0.22)]">
            <div className="grid grid-cols-1 gap-0 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="p-8 md:p-12">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Why families are interested</div>
                <h2 className="mt-3 text-4xl font-semibold tracking-[-0.04em] md:text-5xl">
                  A clearer, more controllable path than the freshman admissions lottery.
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
                  Transfer admissions are typically driven more by college GPA, completed coursework, and major preparation. That creates a pathway families can plan for—with more transparency than the traditional process.
                </p>
              </div>
              <div className="border-t border-white/10 bg-white/[0.03] p-8 md:border-l md:border-t-0 md:p-12">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <DarkStat title="More clarity" body="A pathway built around milestones, not mystery." />
                  <DarkStat title="More efficiency" body="A strategy designed to reduce wasted courses and excess cost." />
                  <DarkStat title="More control" body="Execution centered on coursework, sequencing, and performance." />
                  <DarkStat title="More support" body="Guidance for decisions families should not have to navigate alone." />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="who-it's-for" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.92fr_1.08fr]">
            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Who it’s for</div>
              <h2 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-slate-950 md:text-5xl">
                Best for ambitious students who want a smarter route.
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
                Pathwise is not for every student. It is designed for families who value structure, discipline, and a long-range strategy built around strong academic execution.
              </p>
            </div>
            <div className="grid gap-4">
              {audience.map((item, index) => (
                <div
                  key={item}
                  className="flex items-start gap-4 rounded-[28px] border border-slate-200 bg-white px-6 py-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)]"
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-700">
                    {index + 1}
                  </div>
                  <p className="text-base leading-7 text-slate-600">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-8 lg:px-10 lg:py-10">
          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-[0_18px_50px_rgba(15,23,42,0.06)] md:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">What makes Pathwise different</div>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-950 md:text-4xl">
                  We bring strategy, systems, and accountability to a process most families approach blind.
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <MiniCard title="Strategic planning" text="School, major, and requirement mapping before students commit to the wrong path." />
                <MiniCard title="Execution support" text="Course selection, pacing, and ongoing guidance during the transfer journey." />
                <MiniCard title="Family clarity" text="A process parents can understand without becoming full-time advisors." />
                <MiniCard title="Premium positioning" text="Built to feel like a serious pathway, not an hourly tutoring service." />
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="relative overflow-hidden rounded-[40px] border border-slate-200 bg-white shadow-[0_30px_80px_rgba(15,23,42,0.1)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(46,91,255,0.08),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(15,23,42,0.06),transparent_32%)]" />
            <div className="relative grid grid-cols-1 gap-10 p-8 md:p-12 lg:grid-cols-[0.9fr_1.1fr] lg:p-14">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Inquiry
                </div>
                <h2 className="mt-5 text-4xl font-semibold tracking-[-0.04em] text-slate-950 md:text-5xl">
                  Start with a student pathway inquiry.
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
                  Tell us about the student, target schools, intended major, and current academic standing. We’ll review fit and outline what a Pathwise-guided transfer strategy could look like.
                </p>
                <div className="mt-8 rounded-[24px] border border-slate-200 bg-slate-50 p-5 text-sm leading-7 text-slate-600">
                  <strong className="text-slate-900">Suggested call to action:</strong> Request a consultation for families exploring a more structured pathway to selective university admission.
                </div>
              </div>

              <form className="grid gap-4 rounded-[28px] border border-slate-200 bg-slate-50 p-6 md:p-7">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <Input label="Parent / Guardian Name" placeholder="Your name" />
                  <Input label="Student Name" placeholder="Student name" />
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <Input label="Email" placeholder="name@email.com" type="email" />
                  <Input label="Phone" placeholder="(555) 555-5555" type="tel" />
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <Input label="Current School / Grade" placeholder="e.g. 11th grade, public high school" />
                  <Input label="Target Schools / Major" placeholder="e.g. UCLA / Economics" />
                </div>
                <TextArea
                  label="Tell us more"
                  placeholder="Share the student's goals, academic profile, timeline, and what you are hoping to accomplish through Pathwise."
                />
                <button
                  type="button"
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3.5 text-sm font-medium text-white shadow-[0_12px_30px_rgba(15,23,42,0.18)] transition hover:-translate-y-0.5 hover:bg-slate-800"
                >
                  Submit Inquiry
                </button>
                <p className="text-xs leading-6 text-slate-500">
                  By submitting, you’re requesting a Pathwise consultation. This form is a placeholder for your CRM, email capture, or scheduling workflow.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200/80 px-6 py-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <BrandMark small />
            <div className="text-lg font-semibold tracking-[-0.03em] text-slate-900">
              Path<span className="text-slate-500">wise</span>
            </div>
          </div>
          <p className="text-sm text-slate-500">
            Structured transfer pathways for students and families pursuing a smarter route to selective universities.
          </p>
        </div>
      </footer>
    </div>
  );
}

function BrandMark({ small = false }: { small?: boolean }) {
  const size = small ? 34 : 42;

  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.08)]"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 64 64" className="h-full w-full">
        <defs>
          <linearGradient id="orbit" x1="0" x2="1">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="100%" stopColor="#64748b" />
          </linearGradient>
          <linearGradient id="flow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="55%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#0f766e" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="23" fill="none" stroke="#d7dee8" strokeWidth="1.5" />
        <path d="M19 43C24 36 29 31 42 26" stroke="url(#orbit)" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M18 46C24 38 30 33 45 28" stroke="#cbd5e1" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.8" />
        <path d="M17 49C24 41 31 36 43 31" stroke="#e2e8f0" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.8" />
        <circle cx="19" cy="21" r="2.5" fill="#334155" />
        <circle cx="32" cy="14" r="2.5" fill="#94a3b8" />
        <circle cx="48" cy="19" r="2.7" fill="#cbd5e1" />
        <circle cx="46" cy="42" r="2.7" fill="#94a3b8" />
        <circle cx="43" cy="27" r="3.4" fill="#7dd3fc" />
        <path d="M14 42C21 39 28 37 42 26" stroke="#334155" strokeWidth="1.4" fill="none" opacity="0.4" />
        <path d="M17 51C25 46 33 39 42 26" stroke="#94a3b8" strokeWidth="1.2" fill="none" opacity="0.65" />
        <path d="M17 51C25 47 31 42 43 28" stroke="url(#flow)" strokeWidth="7.2" fill="none" strokeLinecap="round" opacity="0.9" />
      </svg>
    </div>
  );
}

function MetricCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-[24px] border border-slate-200 bg-white px-5 py-5 shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
      <div className="text-lg font-semibold tracking-[-0.03em] text-slate-950">{value}</div>
      <div className="mt-2 text-sm leading-6 text-slate-500">{label}</div>
    </div>
  );
}

function DarkStat({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
      <div className="text-base font-semibold text-white">{title}</div>
      <p className="mt-2 text-sm leading-6 text-slate-300">{body}</p>
    </div>
  );
}

function MiniCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
      <div className="text-base font-semibold text-slate-900">{title}</div>
      <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
    </div>
  );
}

function Input({ label, placeholder, type = "text" }: { label: string; placeholder: string; type?: string }) {
  return (
    <label className="grid gap-2 text-sm font-medium text-slate-700">
      <span>{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        className="h-12 rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-4 focus:ring-slate-200/70"
      />
    </label>
  );
}

function TextArea({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="grid gap-2 text-sm font-medium text-slate-700">
      <span>{label}</span>
      <textarea
        rows={6}
        placeholder={placeholder}
        className="rounded-[24px] border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-4 focus:ring-slate-200/70"
      />
    </label>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
