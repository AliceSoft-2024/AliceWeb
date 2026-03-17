import MotionWrapper from "../MotionWrapper";

export default function TrustSection() {
  return (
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
  );
}
