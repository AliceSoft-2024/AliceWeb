import Link from "next/link";
import MotionWrapper from "../../components/MotionWrapper";

export default function Services() {
  const services = [
    {
      title: "Web Application Development",
      description:
        "Scalable, secure, performance-driven applications built with modern technologies.",
      whatWeDo: [
        "Custom web application development",
        "Progressive Web Apps (PWAs)",
        "E-commerce platforms",
        "SaaS applications",
        "API development and integration",
      ],
      businessValue:
        "Fast, reliable web applications that scale with your business and provide exceptional user experiences.",
      aiIntegration:
        "AI-powered features like intelligent search, personalized recommendations, and automated content generation.",
    },
    {
      title: "Mobile Application Development",
      description:
        "iOS, Android, and cross-platform solutions that deliver native performance and user experience.",
      whatWeDo: [
        "Native iOS and Android apps",
        "Cross-platform development (React Native, Flutter)",
        "Mobile-first web applications",
        "App store optimization",
        "Maintenance and updates",
      ],
      businessValue:
        "Reach your customers where they are with apps that drive engagement and conversion.",
      aiIntegration:
        "Smart notifications, voice interfaces, and AI-driven personalization for mobile experiences.",
    },
    {
      title: "UX & Product Design",
      description:
        "Research-driven UX that puts users first and creates products people love to use.",
      whatWeDo: [
        "User research and analysis",
        "Information architecture",
        "Wireframing and prototyping",
        "Usability testing",
        "Design systems and guidelines",
      ],
      businessValue:
        "Products that convert visitors into customers through intuitive, accessible design.",
      aiIntegration:
        "AI-assisted design tools and user behavior analysis for data-driven design decisions.",
    },
    {
      title: "Graphic Design & Brand Identity",
      description:
        "Visual systems aligned with product and business goals that create lasting impressions.",
      whatWeDo: [
        "Brand identity development",
        "Logo and visual identity",
        "Marketing materials",
        "UI/UX design",
        "Brand guidelines",
      ],
      businessValue:
        "Consistent, professional branding that builds trust and recognition in your market.",
      aiIntegration:
        "AI-powered design tools for rapid prototyping and brand asset generation.",
    },
  ];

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
              Services that drive results
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              From concept to deployment, we build digital products that scale
              and deliver value.
            </p>
          </MotionWrapper>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <MotionWrapper
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                    {service.description}
                  </p>

                  <div className="mb-6">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                      What We Do
                    </h3>
                    <ul className="space-y-2">
                      {service.whatWeDo.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-center text-gray-600 dark:text-gray-300"
                        >
                          <span className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-3 flex-shrink-0"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                      Business Value
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {service.businessValue}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                      AI Integration
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {service.aiIntegration}
                    </p>
                  </div>
                </div>

                <div
                  className={`bg-gray-50 dark:bg-gray-800 p-8 rounded-lg ${
                    index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""
                  }`}
                >
                  <div className="aspect-square bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-lg flex items-center justify-center">
                    <div className="text-6xl opacity-20">
                      {service.title.includes("Web") && "🌐"}
                      {service.title.includes("Mobile") && "📱"}
                      {service.title.includes("UX") && "🎨"}
                      {service.title.includes("Graphic") && "✨"}
                    </div>
                  </div>
                </div>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* AI Integration Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionWrapper
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              AI-Enhanced Services
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Every service we offer can be enhanced with AI capabilities to
              provide smarter, more efficient solutions.
            </p>
          </MotionWrapper>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <MotionWrapper
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg text-center"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Intelligent Automation
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Automate repetitive tasks and workflows with AI-powered systems.
              </p>
            </MotionWrapper>
            <MotionWrapper
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg text-center"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Smart User Experiences
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Personalized interfaces that adapt to user behavior and
                preferences.
              </p>
            </MotionWrapper>
            <MotionWrapper
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg text-center"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Data-Driven Insights
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                AI-powered analytics and recommendations for better decision
                making.
              </p>
            </MotionWrapper>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white dark:bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MotionWrapper
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Ready to start your project?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              Let's discuss how our services can help bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-gray-900 dark:bg-white text-white dark:text-black px-8 py-3 rounded-lg font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
              >
                Get Started
              </Link>
              <Link
                href="/ai-services"
                className="border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 px-8 py-3 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                Explore AI Services
              </Link>
            </div>
          </MotionWrapper>
        </div>
      </section>
    </div>
  );
}
