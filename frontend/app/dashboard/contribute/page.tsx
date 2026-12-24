
"use client";

import { useState } from "react";
import Link from "next/link";
import { submitQuestionContribution } from "@/lib/api";

export default function ContributePage() {
  const [examination, setExamination] = useState("JAMB");
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [question, setQuestion] = useState("");
  const [optionA, setOptionA] = useState("");
  const [optionB, setOptionB] = useState("");
  const [optionC, setOptionC] = useState("");
  const [optionD, setOptionD] = useState("");
  const [answer, setAnswer] = useState("A");
  const [explanation, setExplanation] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMessage("");
    setError("");

    const token = sessionStorage.getItem("examora_access");

    if (!token) {
      setError("Please log in before submitting a contribution.");
      return;
    }

    if (!question.trim() && !file) {
      setError("Enter a question or select a file to upload.");
      return;
    }

    setLoading(true);

    try {
      await submitQuestionContribution(
        {
          examination,
          subject,
          topic,
          question_text: question,
          options: [
            optionA,
            optionB,
            optionC,
            optionD,
          ],
          correct_answer: answer,
          explanation,
          uploaded_file: file || undefined,
        },
        token
      );

      setMessage("Your contribution has been submitted successfully!");

      setSubject("");
      setTopic("");
      setQuestion("");
      setOptionA("");
      setOptionB("");
      setOptionC("");
      setOptionD("");
      setAnswer("A");
      setExplanation("");
      setFile(null);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Submission failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10">
      <div className="mx-auto max-w-3xl">

        <Link
          href="/dashboard"
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          ← Back to Dashboard
        </Link>

        <div className="mb-8 mt-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Examora Community
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Question Contribution Centre
          </h1>

          <p className="mt-3 text-slate-600">
            Share useful examination questions and learning
            materials with other students.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div>
            <label className="mb-2 block font-medium text-slate-700">
              Examination
            </label>

            <select
              value={examination}
              onChange={(e) => setExamination(e.target.value)}
              className="w-full rounded-lg border p-3"
            >
              <option value="JAMB">JAMB</option>
              <option value="WAEC">WAEC</option>
              <option value="NECO">NECO</option>
              <option value="OTHER">Other</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block font-medium text-slate-700">
              Subject
            </label>

            <input
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Mathematics"
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium text-slate-700">
              Topic
            </label>

            <input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Algebra"
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium text-slate-700">
              Question
            </label>

            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              rows={5}
              placeholder="Type your examination question here..."
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <h2 className="mb-4 font-semibold text-slate-800">
              Answer Options
            </h2>

            {[
              { label: "Option A", value: optionA, setter: setOptionA },
              { label: "Option B", value: optionB, setter: setOptionB },
              { label: "Option C", value: optionC, setter: setOptionC },
              { label: "Option D", value: optionD, setter: setOptionD },
            ].map((option) => (
              <div key={option.label} className="mb-3">
                <label className="mb-1 block text-sm text-slate-600">
                  {option.label}
                </label>

                <input
                  value={option.value}
                  onChange={(e) => option.setter(e.target.value)}
                  placeholder={option.label}
                  className="w-full rounded-lg border p-3"
                />
              </div>
            ))}
          </div>

          <div>
            <label className="mb-2 block font-medium text-slate-700">
              Correct Answer
            </label>

            <select
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="w-full rounded-lg border p-3"
            >
              <option value="A">Option A</option>
              <option value="B">Option B</option>
              <option value="C">Option C</option>
              <option value="D">Option D</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block font-medium text-slate-700">
              Explanation
            </label>

            <textarea
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              rows={4}
              placeholder="Explain why the answer is correct..."
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium text-slate-700">
              Upload a document or image
            </label>

            <input
              type="file"
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
              onChange={(e) =>
                setFile(e.target.files?.[0] || null)
              }
              className="w-full rounded-lg border p-3"
            />

            <p className="mt-2 text-xs text-slate-500">
              Supported formats: PDF, DOC, DOCX, JPG, JPEG and PNG.
            </p>
          </div>

          {message && (
            <p className="rounded-lg bg-green-50 p-3 text-green-700">
              {message}
            </p>
          )}

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit Contribution"}
          </button>
        </form>
      </div>
    </main>
  );
}
