import Link from "next/link";

const faqs = [
  {
    question: "How do I register as a student?",
    answer:
      "Open the registration page and provide the required academic and personal details.",
  },
  {
    question: "How do I submit an application?",
    answer:
      "Log in to your student dashboard and complete the application form with your academic and extracurricular achievements.",
  },
  {
    question: "Who reviews my application?",
    answer:
      "Your assigned mentor reviews your application before forwarding it to the Dean for final approval.",
  },
  {
    question: "How can I track my application?",
    answer:
      "Log in to the student dashboard to view your application and its current status.",
  },
  {
    question: "What is the maximum score?",
    answer:
      "The maximum professional development score is 100 marks.",
  },
  {
    question: "Can mentors modify awarded marks?",
    answer:
      "Mentors can review and adjust applicable marks with appropriate justification.",
  },
  {
    question: "What if changes are requested?",
    answer:
      "Review the feedback provided by your mentor and follow the instructions for making corrections.",
  },
];

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/"
          className="text-blue-600 hover:underline"
        >
          Back to Home
        </Link>

        <h1 className="text-4xl font-bold text-gray-900 mt-6">
          Frequently Asked Questions
        </h1>

        <p className="text-gray-600 mt-3 mb-8">
          Find answers to common questions about the
          Mentor-Student Portal.
        </p>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="bg-white rounded-lg shadow-sm p-5"
            >
              <summary className="font-semibold text-gray-800 cursor-pointer">
                {faq.question}
              </summary>

              <p className="mt-4 text-gray-600 leading-relaxed">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </main>
  );
}
