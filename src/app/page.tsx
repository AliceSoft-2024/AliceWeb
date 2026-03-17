import Link from "next/link";
import Image from "next/image";
import MotionWrapper from "../components/MotionWrapper";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-black selection:bg-blue-100 dark:selection:bg-blue-900">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-24 lg:pb-16 overflow-hidden bg-gradient-to-br from-gray-50/50 via-white to-blue-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-blue-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <MotionWrapper
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="space-y-8">
                <div className="space-y-4">
                  <p className="text-blue-600 dark:text-blue-400 font-medium text-sm uppercase tracking-wider">
                    AI-First Software Development
                  </p>
                  <h1
                    style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
                    className="font-bold text-gray-900 dark:text-white leading-[1.1] tracking-tight"
                  >
                    Engineering intelligence for measurable business outcomes
                  </h1>
                </div>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-lg leading-relaxed">
                  Build production-ready AI features, automation, and
                  intelligent user experiences — delivered with engineering
                  rigor and product clarity.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/contact"
                    className="btn-primary bg-gray-900 dark:bg-white text-white dark:text-black px-8 py-4 rounded-full font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition-all text-center shadow-lg"
                  >
                    Request a Demo
                  </Link>
                  <Link
                    href="/ai-services"
                    className="group px-8 py-4 rounded-full font-medium border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-all flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    <span>View AI Solutions</span>
                    <span className="group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </Link>
                </div>
                <div className="flex items-center gap-8 pt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Available for new projects
                    </span>
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    Trusted by 50+ companies
                  </div>
                </div>
              </div>
            </MotionWrapper>

            <div className="relative hidden lg:block">
              <div className="relative aspect-square w-full max-w-lg mx-auto">
                {/* Enhanced Abstract 3D Hero Image */}
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 rounded-3xl blur-lg" />
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-blue-600/10 rounded-3xl blur-md" />
                <Image
                  src="/hero-abstract.png"
                  alt="Abstract AI Visualization"
                  width={1200}
                  height={1200}
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="relative z-10 w-full h-full object-contain drop-shadow-2xl"
                  quality={85}
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Credibility */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionWrapper
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-4 tracking-tight">
              Engineering-first mindset
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              We prioritize product thinking over shortcuts, responsible AI
              adoption, and long-term partnership.
            </p>
          </MotionWrapper>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Engineering Excellence",
                desc: "Scalable, maintainable systems built with modern technologies.",
                icon: "⚡️",
              },
              {
                title: "AI Integration",
                desc: "Meaningful AI adoption as production-ready systems, not experiments.",
                icon: "🧠",
              },
              {
                title: "Human-Centered Design",
                desc: "Clear communication and partnership-focused approach.",
                icon: "🤝",
              },
            ].map((item, i) => (
              <MotionWrapper
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-blue-500/20 hover:shadow-lg transition-all"
              >
                <div className="text-4xl mb-6">{item.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {item.desc}
                </p>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Services Bento Grid */}
      <section className="py-16 md:py-24 lg:py-32 bg-gradient-to-b from-white via-gray-50/30 to-white dark:from-black dark:via-gray-900/30 dark:to-black relative overflow-hidden">
        {/* Background Elements - Hidden on mobile for performance */}
        <div className="hidden lg:block absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-r from-blue-400/15 to-purple-400/15 rounded-full blur-2xl" />
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-gradient-to-r from-purple-400/15 to-pink-400/15 rounded-full blur-2xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <MotionWrapper
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12 md:mb-16 lg:mb-20 text-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800/30 mb-4 md:mb-6">
              <span className="w-2 h-2 bg-blue-500 rounded-full" />
              <span className="text-xs md:text-sm font-medium text-blue-700 dark:text-blue-300">
                Our Expertise
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent mb-4 md:mb-6">
              Comprehensive Solutions
            </h2>
            <p className="text-base md:text-lg lg:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              From concept to deployment, we deliver cutting-edge digital
              experiences that drive business growth and innovation.
            </p>
          </MotionWrapper>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 auto-rows-[auto] sm:auto-rows-[280px] lg:auto-rows-[320px]">
            {/* Large Card 1 - Web & Mobile Development */}
            <MotionWrapper
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="sm:col-span-2 relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-white via-blue-50/50 to-indigo-50/30 dark:from-gray-900 dark:via-blue-900/20 dark:to-indigo-900/10 border border-gray-200/50 dark:border-gray-700/50 group hover:shadow-lg sm:hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 sm:duration-500"
            >
              <div className="absolute inset-0 p-6 sm:p-8 lg:p-10 flex flex-col justify-between z-10">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/80 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-xs sm:text-sm font-medium mb-3 sm:mb-4">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                    Development
                  </div>
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-4">
                    Web & Mobile Development
                  </h3>
                  <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                    High-performance applications built with Next.js, React
                    Native, and modern frameworks that scale globally.
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 border-2 border-white dark:border-gray-900" />
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 border-2 border-white dark:border-gray-900" />
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-red-500 border-2 border-white dark:border-gray-900" />
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    Next.js • React • TypeScript
                  </span>
                </div>
              </div>
              <div className="hidden sm:block absolute right-0 bottom-0 w-1/2 h-full opacity-50 sm:opacity-60 group-hover:scale-105 sm:group-hover:scale-110 transition-all duration-500 sm:duration-700">
                <Image
                  src="/web-dev.png"
                  alt="Web Development"
                  width={833}
                  height={476}
                  sizes="(max-width: 1024px) 50vw, 400px"
                  className="w-full h-full object-cover object-left"
                  quality={80}
                  loading="lazy"
                />
              </div>
            </MotionWrapper>

            {/* Tall Card - AI Chatbots & Agents */}
            <MotionWrapper
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="sm:row-span-2 relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-b from-gray-900 via-blue-900/80 to-purple-900/60 dark:from-gray-800 dark:via-blue-900/60 dark:to-purple-900/40 text-white p-6 sm:p-8 lg:p-10 group hover:shadow-lg sm:hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 sm:duration-500"
            >
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs sm:text-sm font-medium mb-3 sm:mb-6">
                    <span className="w-1.5 h-1.5 bg-purple-400 rounded-full" />
                    AI-Powered
                  </div>
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-3 sm:mb-6">
                    AI Chatbots & Agents
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-sm sm:text-base lg:text-lg">
                    Custom intelligent assistants that understand your business
                    context and automate complex workflows with enterprise-grade
                    security.
                  </p>
                  <div className="mt-3 sm:mt-6 flex flex-wrap gap-2">
                    {["GPT-4", "Claude", "Custom Models"].map((tech) => (
                      <span
                        key={tech}
                        className="px-2 sm:px-3 py-1 bg-white/10 rounded-full text-xs sm:text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="hidden sm:block mt-4 sm:mt-8">
                  <Image
                    src="/ai-brain.png"
                    alt="AI Brain"
                    width={500}
                    height={334}
                    sizes="(max-width: 1024px) 80vw, 400px"
                    className="w-full h-auto drop-shadow-2xl group-hover:scale-105 transition-all duration-500"
                    quality={80}
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Background gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20" />
            </MotionWrapper>

            {/* Card 3 - UX & Product Design */}
            <MotionWrapper
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-orange-50 via-pink-50/50 to-purple-50/30 dark:from-orange-900/20 dark:via-pink-900/20 dark:to-purple-900/10 border border-orange-200/50 dark:border-orange-800/30 p-6 sm:p-8 hover:shadow-lg sm:hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300 sm:duration-500 group"
            >
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100/80 dark:bg-orange-900/50 text-orange-700 dark:text-orange-300 text-xs sm:text-sm font-medium mb-3 sm:mb-4">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                  Design
                </div>
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3">
                  UX & Product Design
                </h3>
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-4 sm:mb-6 leading-relaxed">
                  Research-driven interfaces that users love and businesses
                  need.
                </p>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                  <span className="w-2 h-2 bg-green-500 rounded-full" />
                  Figma • User Research • Prototyping
                </div>
              </div>
              <div className="hidden sm:block absolute -right-6 -bottom-6 opacity-10 sm:opacity-20 group-hover:opacity-30 transition-opacity duration-500">
                <div className="w-24 sm:w-32 h-24 sm:h-32 rounded-full bg-gradient-to-r from-orange-400 to-pink-400 blur-lg" />
              </div>
            </MotionWrapper>

            {/* Card 4 - AI Automations */}
            <MotionWrapper
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-green-50 via-emerald-50/50 to-teal-50/30 dark:from-green-900/20 dark:via-emerald-900/20 dark:to-teal-900/10 border border-green-200/50 dark:border-green-800/30 p-6 sm:p-8 hover:shadow-lg sm:hover:shadow-xl hover:shadow-green-500/10 transition-all duration-300 sm:duration-500 group"
            >
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100/80 dark:bg-green-900/50 text-green-700 dark:text-green-300 text-xs sm:text-sm font-medium mb-3 sm:mb-4">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                  Automation
                </div>
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3">
                  AI Automations
                </h3>
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-4 sm:mb-6 leading-relaxed">
                  Streamline operations with intelligent workflows that learn
                  and adapt.
                </p>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                  <span className="w-2 h-2 bg-blue-500 rounded-full" />
                  Zapier • Make • Custom APIs
                </div>
              </div>
              <div className="hidden sm:block absolute -right-4 -bottom-4 opacity-10 sm:opacity-20 group-hover:opacity-30 transition-opacity duration-500">
                <div className="w-20 sm:w-24 h-20 sm:h-24 rounded-full bg-gradient-to-r from-green-400 to-emerald-400 blur-lg" />
              </div>
            </MotionWrapper>

            {/* Large Card Bottom - Project Consulting */}
            <MotionWrapper
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-gray-900 via-gray-800 to-black dark:from-gray-100 dark:via-white dark:to-gray-200 text-white dark:text-black p-6 sm:p-8 flex flex-col justify-between group hover:shadow-lg sm:hover:shadow-2xl hover:shadow-gray-500/20 transition-all duration-300 sm:duration-500"
            >
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 dark:bg-black/10 text-white dark:text-black text-xs sm:text-sm font-medium mb-3 sm:mb-4">
                  <span className="w-1.5 h-1.5 bg-white dark:bg-black rounded-full" />
                  Strategy
                </div>
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-2 sm:mb-4">
                  Project Consulting
                </h3>
                <p className="text-gray-400 dark:text-gray-600 text-sm sm:text-base leading-relaxed mb-3 sm:mb-4">
                  Expert guidance on technical strategy, architecture decisions,
                  and roadmap planning.
                </p>
                <div className="flex flex-wrap gap-2 text-xs text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5  bg-purple-400 dark:bg-purple rounded-full" />
                    Architecture
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-purple-400 dark:bg-purple rounded-full" />
                    Strategy
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-purple-400 dark:bg-purple rounded-full" />
                    Scaling
                  </span>
                </div>
              </div>
              <div className="flex justify-end mt-4">
                <div className="text-4xl group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">
                  🚀
                </div>
              </div>
            </MotionWrapper>

            {/* Cloud & DevOps Card */}
            <MotionWrapper
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="sm:col-span-2 relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-cyan-50 via-blue-50/50 to-indigo-50/30 dark:from-cyan-900/20 dark:via-blue-900/20 dark:to-indigo-900/10 border border-cyan-200/50 dark:border-cyan-800/30 p-6 sm:p-8 hover:shadow-lg sm:hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300 sm:duration-500 group"
            >
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100/80 dark:bg-cyan-900/50 text-cyan-700 dark:text-cyan-300 text-xs sm:text-sm font-medium mb-3 sm:mb-4">
                  <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full" />
                  Infrastructure
                </div>
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3">
                  Cloud & DevOps
                </h3>
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-4 sm:mb-6 leading-relaxed">
                  Scalable cloud infrastructure, CI/CD pipelines, and automated
                  deployment solutions.
                </p>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                  <span className="w-2 h-2 bg-cyan-500 rounded-full" />
                  AWS • Azure • Docker • Kubernetes
                </div>
              </div>
              <div className="hidden sm:block absolute -right-4 -bottom-4 opacity-10 sm:opacity-20 group-hover:opacity-30 transition-opacity duration-500">
                <div className="w-20 sm:w-24 h-20 sm:h-24 rounded-full bg-gradient-to-r from-cyan-400 to-blue-400 blur-lg" />
              </div>
            </MotionWrapper>
          </div>
        </div>
      </section>

      {/* AI Enablement Highlight */}
      <section className="py-32 bg-gradient-to-b from-gray-50/50 via-white to-gray-50/50 dark:from-gray-900/50 dark:via-black dark:to-gray-900/50 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <MotionWrapper
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-200/50 dark:border-blue-800/30 mb-8 backdrop-blur-sm">
                <span className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse" />
                <span className="text-sm font-semibold text-blue-700 dark:text-blue-300 uppercase tracking-wider">
                  AI-First Approach
                </span>
              </div>

              <h3 className="text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 dark:from-white dark:via-blue-100 dark:to-purple-100 bg-clip-text text-transparent mb-8 leading-tight">
                Real AI Integration for Real Business Impact
              </h3>

              <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 leading-relaxed">
                We don't just wrap ChatGPT. We build secure, private, and
                context-aware AI systems that actually solve problems and drive
                measurable results.
              </p>

              <div className="space-y-6 mb-10">
                {[
                  {
                    text: "Custom chatbots trained on your proprietary data",
                    icon: "🧠",
                  },
                  {
                    text: "Intelligent document processing & automation",
                    icon: "📄",
                  },
                  {
                    text: "Predictive analytics & decision support systems",
                    icon: "📊",
                  },
                  {
                    text: "Enterprise-grade security & privacy compliance",
                    icon: "🔒",
                  },
                ].map((item, index) => (
                  <MotionWrapper
                    key={item.text}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300 group"
                  >
                    <span className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </span>
                    <span className="text-gray-700 dark:text-gray-300 font-medium leading-relaxed pt-1">
                      {item.text}
                    </span>
                  </MotionWrapper>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/ai-services"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-blue-500/25 group"
                >
                  <span>Explore AI Strategy</span>
                  <span className="text-xl group-hover:translate-x-1 transition-transform duration-300">
                    →
                  </span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white font-semibold rounded-full hover:bg-white dark:hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <span>Schedule Consultation</span>
                  <span className="text-xl">📅</span>
                </Link>
              </div>
            </MotionWrapper>

            <MotionWrapper
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 dark:from-gray-800 dark:via-blue-900/20 dark:to-purple-900/20 shadow-2xl relative border border-gray-200/50 dark:border-gray-700/50 backdrop-blur-sm">
                <Image
                  src="/mobile-dev.png"
                  alt="Mobile AI Interface"
                  width={625}
                  height={834}
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="w-full h-full object-cover"
                  quality={80}
                  loading="lazy"
                />

                {/* Enhanced Floating Glass Element */}
                <div className="absolute bottom-8 left-8 right-8 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/50 p-6 rounded-3xl shadow-2xl">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center shadow-lg">
                      <span className="text-xl">🤖</span>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-900 dark:text-white">
                        AI Agent Active
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">
                        Processing business data...
                      </div>
                    </div>
                  </div>
                  <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden mb-2">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 w-3/4 rounded-full animate-pulse" />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                    <span>Analyzing patterns</span>
                    <span>75%</span>
                  </div>
                </div>

                {/* Floating accent elements */}
                <div className="absolute top-8 right-8 w-16 h-16 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-xl animate-bounce delay-300" />
                <div className="absolute top-1/2 left-4 w-8 h-8 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-lg animate-bounce delay-700" />
              </div>
            </MotionWrapper>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-32 bg-gradient-to-b from-white via-gray-50/30 to-white dark:from-black dark:via-gray-900/30 dark:to-black relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-40">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-blue-400/10 via-purple-400/10 to-pink-400/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <MotionWrapper
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Floating badge */}
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-200/50 dark:border-blue-800/30 mb-8 backdrop-blur-sm">
              <span className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse" />
              <span className="text-sm font-semibold text-blue-700 dark:text-blue-300 uppercase tracking-wider">
                Ready to Transform?
              </span>
            </div>

            <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent mb-8 leading-tight">
              Ready to Modernize Your Business?
            </h2>

            <p className="text-xl text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
              Let's discuss how we can engineer your next breakthrough with
              AI-first solutions that deliver measurable results.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-gray-900 to-black dark:from-white dark:to-gray-200 text-white dark:text-black font-semibold text-lg rounded-full hover:shadow-2xl hover:shadow-gray-500/25 transition-all duration-300 group hover:scale-105"
              >
                <span>Start Your Project</span>
                <span className="text-xl group-hover:translate-x-1 transition-transform duration-300">
                  →
                </span>
              </Link>

              <Link
                href="/about"
                className="inline-flex items-center gap-3 px-10 py-5 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white font-semibold text-lg rounded-full hover:bg-white dark:hover:bg-gray-800 hover:shadow-xl transition-all duration-300"
              >
                <span>Learn More About Us</span>
                <span className="text-xl">ℹ️</span>
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="mt-16 flex flex-wrap justify-center items-center gap-8 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span>Free Consultation</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                <span>Custom Solutions</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
                <span>Enterprise Security</span>
              </div>
            </div>
          </MotionWrapper>
        </div>
      </section>
    </div>
  );
}
