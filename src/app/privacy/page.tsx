import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-4">Privacy Policy</h1>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          This is a placeholder privacy policy. Alice Soft collects minimal
          analytics and uses cookies to improve site functionality. For any data
          processed as part of AI services, we provide clear DPA and
          opt-in/opt-out controls during onboarding.
        </p>
        <p className="text-gray-700 dark:text-gray-300">
          For enterprise data processing agreements and detailed controls,
          contact us via the Contact page.
        </p>
        <div className="mt-8">
          <Link href="/" className="text-blue-600">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
