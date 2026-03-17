import MotionWrapper from "../MotionWrapper";
import Image from "next/image";

export default function ServicesSection() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-linear-to-b from-white via-gray-50/30 to-white dark:from-black dark:via-gray-900/30 dark:to-black relative overflow-hidden">
      <div className="hidden lg:block absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-linear-to-r from-blue-400/15 to-purple-400/15 rounded-full blur-2xl" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-linear-to-r from-purple-400/15 to-pink-400/15 rounded-full blur-2xl" />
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
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-linear-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent mb-4 md:mb-6">
            Comprehensive Solutions
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            From concept to deployment, we deliver cutting-edge digital
            experiences that drive business growth and innovation.
          </p>
        </MotionWrapper>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 auto-rows-auto sm:auto-rows-[280px] lg:auto-rows-[320px]">
          <MotionWrapper
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="sm:col-span-2 relative overflow-hidden rounded-2xl sm:rounded-3xl bg-linear-to-br from-white via-blue-50/50 to-indigo-50/30 dark:from-gray-900 dark:via-blue-900/20 dark:to-indigo-900/10 border border-gray-200/50 dark:border-gray-700/50 group hover:shadow-lg sm:hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 sm:duration-500"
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
                  <div className="w-8 h-8 rounded-full bg-linear-to-r from-blue-500 to-purple-500 border-2 border-white dark:border-gray-900" />
                  <div className="w-8 h-8 rounded-full bg-linear-to-r from-purple-500 to-pink-500 border-2 border-white dark:border-gray-900" />
                  <div className="w-8 h-8 rounded-full bg-linear-to-r from-pink-500 to-red-500 border-2 border-white dark:border-gray-900" />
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
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R+IRjWjBqO6O2mhP//Z"
              />
            </div>
          </MotionWrapper>

          <MotionWrapper
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="sm:row-span-2 relative overflow-hidden rounded-2xl sm:rounded-3xl bg-linear-to-b from-gray-900 via-blue-900/80 to-purple-900/60 dark:from-gray-800 dark:via-blue-900/60 dark:to-purple-900/40 text-white p-6 sm:p-8 lg:p-10 group hover:shadow-lg sm:hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 sm:duration-500"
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
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R+IRjWjBqO6O2mhP//Z"
                />
              </div>
            </div>
            <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-black/20" />
          </MotionWrapper>

          <MotionWrapper
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-linear-to-br from-orange-50 via-pink-50/50 to-purple-50/30 dark:from-orange-900/20 dark:via-pink-900/20 dark:to-purple-900/10 border border-orange-200/50 dark:border-orange-800/30 p-6 sm:p-8 hover:shadow-lg sm:hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300 sm:duration-500 group"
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
                Research-driven interfaces that users love and businesses need.
              </p>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                <span className="w-2 h-2 bg-green-500 rounded-full" />
                Figma • User Research • Prototyping
              </div>
            </div>
            <div className="hidden sm:block absolute -right-6 -bottom-6 opacity-10 sm:opacity-20 group-hover:opacity-30 transition-opacity duration-500">
              <div className="w-24 sm:w-32 h-24 sm:h-32 rounded-full bg-linear-to-r from-orange-400 to-pink-400 blur-lg" />
            </div>
          </MotionWrapper>

          <MotionWrapper
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-linear-to-br from-green-50 via-emerald-50/50 to-teal-50/30 dark:from-green-900/20 dark:via-emerald-900/20 dark:to-teal-900/10 border border-green-200/50 dark:border-green-800/30 p-6 sm:p-8 hover:shadow-lg sm:hover:shadow-xl hover:shadow-green-500/10 transition-all duration-300 sm:duration-500 group"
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
                Streamline operations with intelligent workflows that learn and
                adapt.
              </p>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                <span className="w-2 h-2 bg-blue-500 rounded-full" />
                Zapier • Make • Custom APIs
              </div>
            </div>
            <div className="hidden sm:block absolute -right-4 -bottom-4 opacity-10 sm:opacity-20 group-hover:opacity-30 transition-opacity duration-500">
              <div className="w-20 sm:w-24 h-20 sm:h-24 rounded-full bg-linear-to-r from-green-400 to-emerald-400 blur-lg" />
            </div>
          </MotionWrapper>

          <MotionWrapper
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-linear-to-r from-gray-900 via-gray-800 to-black dark:from-gray-100 dark:via-white dark:to-gray-200 text-white dark:text-black p-6 sm:p-8 flex flex-col justify-between group hover:shadow-lg sm:hover:shadow-2xl hover:shadow-gray-500/20 transition-all duration-300 sm:duration-500"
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

          <MotionWrapper
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="sm:col-span-2 relative overflow-hidden rounded-2xl sm:rounded-3xl bg-linear-to-br from-cyan-50 via-blue-50/50 to-indigo-50/30 dark:from-cyan-900/20 dark:via-blue-900/20 dark:to-indigo-900/10 border border-cyan-200/50 dark:border-cyan-800/30 p-6 sm:p-8 hover:shadow-lg sm:hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300 sm:duration-500 group"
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
              <div className="w-20 sm:w-24 h-20 sm:h-24 rounded-full bg-linear-to-r from-cyan-400 to-blue-400 blur-lg" />
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}
