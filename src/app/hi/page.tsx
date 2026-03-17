import Link from "next/link";

export default function HomeHi() {
  return (
    <div className="min-h-screen">
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">
            व्यावसायिक परिणामों के लिए AI इंजीनियरिंग
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            उत्पादन-तैयार AI फीचर, ऑटोमेशन और बुद्धिमान यूजर अनुभव।
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="bg-blue-600 text-white px-4 py-2 rounded-md"
            >
              डेमो अनुरोध करें
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
