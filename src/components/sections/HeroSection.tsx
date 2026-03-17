import Link from "next/link";
import Image from "next/image";
import MotionWrapper from "../MotionWrapper";

export default function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-24 lg:pb-16 overflow-hidden bg-linear-to-br from-gray-50/50 via-white to-blue-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-blue-900/10">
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
                Build production-ready AI features, automation, and intelligent
                user experiences — delivered with engineering rigor and product
                clarity.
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
              <div className="absolute inset-0 bg-linear-to-tr from-blue-500/20 to-purple-500/20 rounded-3xl blur-lg" />
              <div className="absolute inset-0 bg-linear-to-br from-cyan-400/10 to-blue-600/10 rounded-3xl blur-md" />
              <Image
                src="/hero-abstract.png"
                alt="Abstract AI Visualization"
                width={1200}
                height={1200}
                sizes="(max-width: 1024px) 100vw, 600px"
                className="relative z-10 w-full h-full object-contain drop-shadow-2xl"
                quality={85}
                priority
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R+IRjWjBqO6O2mhP//Z"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
