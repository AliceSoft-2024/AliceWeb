import Link from "next/link";
import MotionWrapper from "../../components/MotionWrapper";

export default function AIServices() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MotionWrapper
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              AI Enablement, Not AI Hype
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              We help companies adopt AI safely and effectively, focusing on
              real-world applications that drive business value.
            </p>
          </MotionWrapper>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "AI Enablement",
            provider: {
              "@type": "Organization",
              name: "Alice Soft",
              url: "https://alicesoft.com",
            },
            description:
              "AI enablement services including chatbots, automations, and production-ready AI integrations.",
            areaServed: "Global",
            audience: { "@type": "Audience", audienceType: "Enterprises" },
          }),
        }}
      />

      {/* Main Content */}
      <section className="py-16 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionWrapper
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Clear AI Solutions for Non-Technical Leaders
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              AI doesn't have to be complicated or risky. We provide
              straightforward AI implementations that integrate seamlessly with
              your existing systems and deliver measurable results.
            </p>
          </MotionWrapper>

          {/* AI Chatbot Development */}
          <MotionWrapper
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                  AI Chatbot Development & Integration
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  Custom chatbots that enhance customer service, automate
                  support, and integrate with your business workflows.
                </p>
                <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                  <li>
                    • Website chatbots for lead generation and customer support
                  </li>
                  <li>• Internal tool assistants for employee productivity</li>
                  <li>
                    • CRM integrations for automated customer interactions
                  </li>
                  <li>
                    • Multi-channel deployment (web, mobile, messaging apps)
                  </li>
                  <li>• Custom domain and branding integration</li>
                </ul>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Business Impact
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Reduce support costs by 40-60% while improving customer
                  satisfaction through 24/7 intelligent assistance.
                </p>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      24/7
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">
                      Availability
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      60%
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">
                      Cost Reduction
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </MotionWrapper>

          {/* AI Automations */}
          <MotionWrapper
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="lg:col-start-2">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                  AI Automations for Applications
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  Intelligent workflow automation that streamlines operations
                  and enhances decision-making.
                </p>
                <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                  <li>• Smart workflow automation and task prioritization</li>
                  <li>• Intelligent alerts and notifications</li>
                  <li>• Automated data processing and analysis</li>
                  <li>• Predictive analytics and recommendations</li>
                  <li>• Integration with existing business systems</li>
                </ul>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Automation Examples
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      Customer Service
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Auto-route tickets, suggest solutions, escalate complex
                      issues
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      Data Processing
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Extract insights from documents, generate reports
                      automatically
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      Decision Support
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Analyze patterns, predict outcomes, recommend actions
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </MotionWrapper>
        </div>
      </section>

      {/* Responsible AI Approach */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionWrapper
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Responsible AI Approach
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              We implement AI with ethics, security, and transparency at the
              forefront.
            </p>
          </MotionWrapper>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Security First",
                desc: "End-to-end encryption, secure data handling, and compliance with industry standards.",
              },
              {
                title: "Data Privacy",
                desc: "GDPR-compliant implementations with clear data usage policies and user consent.",
              },
              {
                title: "Explainability",
                desc: "Transparent AI decisions with audit trails and clear reasoning for automated actions.",
              },
              {
                title: "Production Ready",
                desc: "Thoroughly tested, monitored, and scalable AI systems designed for real-world deployment.",
              },
            ].map((principle, index) => (
              <MotionWrapper
                key={principle.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 p-6 rounded-lg"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {principle.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {principle.desc}
                </p>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Who This Is For */}
      <section className="py-16 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionWrapper
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Who This Is For
            </h2>
          </MotionWrapper>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <MotionWrapper
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-gray-50 dark:bg-gray-800 p-8 rounded-lg"
            >
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Starting AI Adoption
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Companies exploring AI for the first time and need guidance on
                where to start.
              </p>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300 text-sm">
                <li>• Assessment of AI readiness</li>
                <li>• Pilot project development</li>
                <li>• Training and change management</li>
                <li>• Risk assessment and mitigation</li>
              </ul>
            </MotionWrapper>

            <MotionWrapper
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-gray-50 dark:bg-gray-800 p-8 rounded-lg"
            >
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Scaling Existing AI Systems
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Organizations with AI pilots that need to scale to production
                and enterprise level.
              </p>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300 text-sm">
                <li>• System architecture optimization</li>
                <li>• Performance monitoring and tuning</li>
                <li>• Integration with enterprise systems</li>
                <li>• Governance and compliance frameworks</li>
              </ul>
            </MotionWrapper>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MotionWrapper
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Explore AI Opportunities with Alice Soft
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              Let's discuss how AI can transform your business operations and
              create new opportunities for growth.
            </p>
            <Link
              href="/contact"
              className="bg-gray-900 dark:bg-white text-white dark:text-black px-8 py-3 rounded-lg font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
            >
              Start AI Enablement Journey
            </Link>
          </MotionWrapper>
        </div>
      </section>
    </div>
  );
}
