import MotionWrapper from "../../components/MotionWrapper";

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-black py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MotionWrapper
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              AI-first engineering for modern businesses
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              We build scalable digital products with clarity, purpose, and
              responsible AI integration.
            </p>
          </MotionWrapper>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-16 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionWrapper
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Who We Are
            </h2>
          </MotionWrapper>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <MotionWrapper
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                AI-First Engineering Team
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Alice Soft is a team of experienced engineers and designers who
                understand that AI is not just a technology trend—it's a
                fundamental shift in how businesses operate and compete.
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                We combine deep technical expertise with product thinking to
                create solutions that are not only technically sound but also
                deliver real business value.
              </p>
            </MotionWrapper>
            <MotionWrapper
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Product-Driven Mindset
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                We don't just write code—we build products. Every project starts
                with understanding your users, your business goals, and how
                technology can best serve both.
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                Our approach ensures that the solutions we build are scalable,
                maintainable, and aligned with your long-term objectives.
              </p>
            </MotionWrapper>
          </div>
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionWrapper
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Our Philosophy
            </h2>
          </MotionWrapper>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <MotionWrapper
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="bg-white dark:bg-gray-800 p-8 rounded-lg"
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Human-Centered Design
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Every solution we build starts with people. We believe
                technology should augment human capabilities, not replace them.
                Our designs prioritize usability, accessibility, and real user
                needs.
              </p>
            </MotionWrapper>
            <MotionWrapper
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white dark:bg-gray-800 p-8 rounded-lg"
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                AI as an Augmentation Layer
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                We view AI as a tool to enhance existing processes and
                capabilities, not as a replacement for human intelligence. Our
                implementations focus on practical applications that deliver
                measurable value.
              </p>
            </MotionWrapper>
            <MotionWrapper
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-white dark:bg-gray-800 p-8 rounded-lg"
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Scalable and Maintainable Systems
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                We build for the long term. Our code is clean, well-documented,
                and designed to grow with your business. We prioritize technical
                excellence over quick wins.
              </p>
            </MotionWrapper>
          </div>
        </div>
      </section>

      {/* Why Alice Soft */}
      <section className="py-16 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionWrapper
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Why Alice Soft
            </h2>
          </MotionWrapper>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Clear Communication",
                desc: "We believe in transparent, jargon-free communication. You always know what's happening and why.",
              },
              {
                title: "Strong Technical Foundation",
                desc: "Our team has deep expertise across modern web technologies, mobile development, and AI integration.",
              },
              {
                title: "Long-term Partnership",
                desc: "We're invested in your success. Our relationship doesn't end at project delivery.",
              },
              {
                title: "Responsible AI Adoption",
                desc: "We implement AI thoughtfully, focusing on security, ethics, and real business impact.",
              },
            ].map((reason, index) => (
              <MotionWrapper
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {reason.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {reason.desc}
                </p>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MotionWrapper
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Our Vision
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Helping businesses transition into AI-ready organizations that
              leverage technology intelligently to solve real problems and
              create meaningful value.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              We believe the future belongs to companies that can harness AI not
              as a buzzword, but as a practical tool for innovation and growth.
            </p>
          </MotionWrapper>
        </div>
      </section>
    </div>
  );
}
