import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import {
  ArrowRight,
  BrainCircuit,
  ChevronRight,
  CircleUserRound,
  Headset,
  Linkedin,
  MessageSquareText,
  SearchCheck,
  Sparkles,
  Twitter,
  Workflow,
} from 'lucide-react'
import logoUrl from '../assets/logo.png'

export const Route = createFileRoute('/')({ component: App })

function App() {
  const navigate = useNavigate()
  const features = [
    {
      icon: <MessageSquareText className="h-6 w-6 text-sky-300" />,
      title: 'Real-Time Conversation Insights',
      description:
        'Get actionable suggestions as conversations happen so teams can respond with confidence.',
    },
    {
      icon: <Headset className="h-6 w-6 text-sky-300" />,
      title: 'Customer Service Enhancement',
      description:
        'Resolve issues faster with AI-guided responses that help agents deliver consistent outcomes.',
    },
    {
      icon: <SearchCheck className="h-6 w-6 text-sky-300" />,
      title: 'Market Research Analysis',
      description:
        'Extract meaningful patterns from conversation data to improve strategy and decision-making.',
    },
    {
      icon: <BrainCircuit className="h-6 w-6 text-sky-300" />,
      title: 'Content Analysis',
      description:
        'Understand sentiment, tone, and key topics automatically with NLP-powered analysis.',
    },
    {
      icon: <Workflow className="h-6 w-6 text-sky-300" />,
      title: 'Multi-Domain Support',
      description:
        'Works across industries and conversation types from support desks to research interviews.',
    },
    {
      icon: <Sparkles className="h-6 w-6 text-sky-300" />,
      title: 'Smart Learning',
      description:
        'Continuously improves from interactions using advanced machine learning models.',
    },
  ]
  const testimonials = [
    {
      quote:
        'ConvoBoost helped our team cut average response time by 40% while improving customer satisfaction scores.',
      name: 'Sarah Chen',
      role: 'Customer Success Manager',
      company: 'TechFlow',
      initials: 'SC',
    },
    {
      quote:
        'The analysis depth is exactly what we needed. We can now spot trends in interview data in a fraction of the time.',
      name: 'Marcus Rodriguez',
      role: 'Market Research Lead',
      company: 'InsightCorp',
      initials: 'MR',
    },
    {
      quote:
        'Our support leads use ConvoBoost daily. It boosted team productivity and made coaching much more targeted.',
      name: 'Priya Sharma',
      role: 'Head of Support',
      company: 'CloudBase',
      initials: 'PS',
    },
  ]
  const steps = [
    {
      number: '01',
      title: 'Connect',
      description: 'Integrate ConvoBoost with your conversation channels.',
      icon: <CircleUserRound className="h-6 w-6 text-sky-300" />,
    },
    {
      number: '02',
      title: 'Analyze',
      description:
        'AI processes conversations in real-time using NLP and intent modeling.',
      icon: <BrainCircuit className="h-6 w-6 text-sky-300" />,
    },
    {
      number: '03',
      title: 'Elevate',
      description:
        'Receive intelligent insights and suggestions to boost outcomes.',
      icon: <Sparkles className="h-6 w-6 text-sky-300" />,
    },
  ]

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id)
    if (!section) return
    section.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-screen bg-[#070b1a] text-white [scroll-behavior:smooth]">
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-500/30 blur-3xl animate-pulse" />
        <div
          className="absolute top-44 -left-16 h-80 w-80 rounded-full bg-sky-500/20 blur-3xl animate-pulse"
          style={{ animationDelay: '1.2s' }}
        />
        <div
          className="absolute bottom-20 right-0 h-80 w-80 rounded-full bg-rose-500/20 blur-3xl animate-pulse"
          style={{ animationDelay: '2.1s' }}
        />
      </div>

      <nav className="sticky top-0 z-50 border-b border-indigo-200/10 bg-[#070b1a]/75 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-3">
            <img src={logoUrl} alt="Echo Logic AI" className="h-10 w-10 object-contain" />
            <span className="text-base font-semibold tracking-wide sm:text-lg">
              Echo Logic AI
            </span>
          </Link>

          <div className="hidden items-center gap-8 text-sm text-slate-200 md:flex">
            <a
              href="#features"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('features')
              }}
              className="transition-colors hover:text-sky-300"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('how-it-works')
              }}
              className="transition-colors hover:text-sky-300"
            >
              How It Works
            </a>
            <a
              href="#testimonials"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('testimonials')
              }}
              className="transition-colors hover:text-sky-300"
            >
              Testimonials
            </a>
            <a
              href="#pricing"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('pricing')
              }}
              className="transition-colors hover:text-sky-300"
            >
              Pricing
            </a>
          </div>

          <button
            onClick={() => navigate({ to: '/chat' })}
            className="rounded-full bg-gradient-to-r from-sky-500 via-violet-500 to-fuchsia-500 px-5 py-2.5 text-sm font-semibold shadow-[0_0_36px_-14px_rgba(99,102,241,0.9)] transition-all hover:scale-[1.03] hover:from-sky-400 hover:to-rose-400"
          >
            Start Chatting
          </button>
        </div>
      </nav>

      <section className="relative mx-auto flex max-w-7xl flex-col items-center px-4 pb-20 pt-20 text-center sm:px-6 sm:pt-28">
        <div className="mb-6 inline-flex items-center rounded-full border border-sky-300/30 bg-sky-400/10 px-4 py-2 text-xs font-medium tracking-wide text-sky-100">
          Echo Logic AI Flagship Product
        </div>

        <h1 className="text-5xl font-black tracking-tight sm:text-7xl lg:text-8xl">
          <span className="text-transparent bg-gradient-to-r from-sky-300 via-violet-400 to-rose-400 bg-clip-text">
            ConvoBoost
          </span>
        </h1>
        <p className="mt-5 text-2xl font-semibold text-slate-100 sm:text-3xl">
          Supercharge Your Conversations with AI-Powered Insights
        </p>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
          ConvoBoost enhances customer service, market research, and content analysis
          with intelligent real-time suggestions, helping teams move from reactive
          conversations to outcome-focused interactions.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => navigate({ to: '/chat' })}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-7 py-3 font-semibold shadow-[0_0_36px_-14px_rgba(217,70,239,0.75)] transition-all hover:scale-[1.03] hover:from-violet-400 hover:to-fuchsia-400"
          >
            Start Chatting
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => scrollToSection('features')}
            className="inline-flex items-center gap-2 rounded-full border border-indigo-200/20 bg-white/5 px-7 py-3 font-semibold text-slate-100 backdrop-blur transition-all hover:scale-[1.03] hover:border-sky-300/50 hover:bg-sky-300/10"
          >
            Learn More
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      <section id="features" className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">
            Features
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Why ConvoBoost?</h2>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-2xl border border-indigo-200/15 bg-slate-900/45 p-6 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-sky-300/50 hover:bg-slate-900/70 hover:shadow-[0_0_30px_-16px_rgba(56,189,248,0.7)]"
            >
              <div className="mb-4 inline-flex rounded-xl border border-sky-300/30 bg-sky-400/10 p-3">
                {feature.icon}
              </div>
              <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
              <p className="text-slate-300">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">
            Workflow
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">How It Works</h2>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {steps.map((step, idx) => (
            <div
              key={step.title}
              className="relative rounded-2xl border border-indigo-200/15 bg-slate-900/45 p-6 backdrop-blur-xl"
            >
              {idx < steps.length - 1 && (
                <div className="absolute -right-3 top-1/2 hidden h-[2px] w-6 bg-gradient-to-r from-sky-400 to-violet-500 lg:block" />
              )}
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm font-bold tracking-wider text-sky-300">
                  {step.number}
                </span>
                <div className="rounded-lg border border-sky-300/30 bg-sky-400/10 p-2">
                  {step.icon}
                </div>
              </div>
              <h3 className="mb-2 text-xl font-semibold">{step.title}</h3>
              <p className="text-slate-300">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="testimonials" className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">
            Testimonials
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">What Our Users Say</h2>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="rounded-2xl border border-indigo-200/15 bg-slate-900/45 p-6 backdrop-blur-xl transition-all hover:border-rose-300/40 hover:shadow-[0_0_30px_-16px_rgba(251,113,133,0.7)]"
            >
              <p className="text-slate-200">"{testimonial.quote}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-r from-sky-400 to-violet-500 text-sm font-bold text-slate-950">
                  {testimonial.initials}
                </div>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-slate-300">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="pricing"
        className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6"
      >
        <div className="rounded-3xl border border-sky-300/20 bg-gradient-to-br from-violet-500/25 via-[#101832] to-sky-500/25 p-8 text-center backdrop-blur-xl sm:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">
            Get Started
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-5xl">
            Ready to Elevate Your Conversations?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-200">
            Start using ConvoBoost to drive faster responses, stronger insights, and
            better outcomes across every interaction.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => navigate({ to: '/chat' })}
              className="rounded-full bg-gradient-to-r from-sky-500 via-violet-500 to-fuchsia-500 px-7 py-3 font-semibold shadow-[0_0_36px_-14px_rgba(99,102,241,0.9)] transition-all hover:scale-[1.03]"
            >
              Start Chatting Now
            </button>
            <a
              href="mailto:contact@echologic.ai"
              className="rounded-full border border-indigo-200/25 bg-white/10 px-7 py-3 font-semibold backdrop-blur transition-all hover:scale-[1.03] hover:border-sky-300/50 hover:bg-sky-300/10"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-indigo-200/10 bg-[#060913]/85">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-5 px-4 py-8 text-sm text-slate-300 sm:flex-row sm:px-6">
          <div>
            <p>© 2025 Echo Logic AI. All rights reserved.</p>
            <p className="mt-1 text-slate-400">Powered by Echo Logic AI</p>
          </div>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-sky-300 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-sky-300 transition-colors">
              Terms of Service
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-sky-300 transition-colors">
              <Twitter className="h-4 w-4" />
            </a>
            <a href="#" aria-label="LinkedIn" className="hover:text-sky-300 transition-colors">
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
