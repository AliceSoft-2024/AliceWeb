import Link from "next/link";

export default function AIServiceHi() {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-4">AI समाधान</h1>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          हम कंपनियों को सुरक्षित और प्रभावी रूप से AI अपनाने में मदद करते हैं।
        </p>
        <div className="mt-8">
          <Link href="/hi" className="text-blue-600">
            ← होम पर वापस जाएं
          </Link>
        </div>
      </div>
    </div>
  );
}
