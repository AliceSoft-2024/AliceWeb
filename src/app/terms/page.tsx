import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-4">Terms of Service</h1>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          These are placeholder terms of service for Alice Soft. They outline
          standard terms for engaging our services, payment terms, and liability
          limits. For enterprise agreements, contact our sales team.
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
