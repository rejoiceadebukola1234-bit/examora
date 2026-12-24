
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle, XCircle, BookOpen } from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8002";

type Option = "A" | "B" | "C" | "D";

type Subject = {
  id: number;
  name: string;
  code: string;
  description: string;
};

type Question = {
  id: number;
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  difficulty: string;
  exam_year: number | null;
};

type AnswerResult = {
  is_correct: boolean;
  correct_option: Option;
  explanation: string;
};

export default function SubjectPage() {
  const params = useParams<{ id: string }>();
  const subjectId = params.id;

  const [subject, setSubject] = useState<Subject | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [selected, setSelected] = useState<Record<number, Option>>({});
  const [results, setResults] = useState<Record<number, AnswerResult>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState<number | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setError("");

        const [subjectResponse, questionResponse] = await Promise.all([
          fetch(`${API_URL}/api/academics/subjects/?exam=jamb`),
          fetch(
            `${API_URL}/api/academics/questions/?exam=jamb&subject=${subjectId}`
          ),
        ]);

        if (!subjectResponse.ok || !questionResponse.ok) {
          throw new Error("Unable to load subject materials.");
        }

        const subjectData = await subjectResponse.json();
        const questionData = await questionResponse.json();

        const subjectList = Array.isArray(subjectData)
          ? subjectData
          : subjectData.results || [];

        const questionList = Array.isArray(questionData)
          ? questionData
          : questionData.results || [];

        const currentSubject = subjectList.find(
          (item: Subject) => item.id === Number(subjectId)
        );

        if (!currentSubject) {
          throw new Error("This JAMB subject could not be found.");
        }

        setSubject(currentSubject);
        setQuestions(questionList);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    if (subjectId) {
      loadData();
    }
  }, [subjectId]);

  async function submitAnswer(questionId: number) {
    const selectedOption = selected[questionId];

    if (!selectedOption || results[questionId]) return;

    try {
      setSubmitting(questionId);

      const response = await fetch(
        `${API_URL}/api/academics/questions/check-answer/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            question_id: questionId,
            selected_option: selectedOption,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Unable to check your answer.");
      }

      const result: AnswerResult = await response.json();

      setResults((previous) => ({
        ...previous,
        [questionId]: result,
      }));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to submit your answer."
      );
    } finally {
      setSubmitting(null);
    }
  }

  const optionLabels: Option[] = ["A", "B", "C", "D"];

  function getOptionText(question: Question, option: Option) {
    const options = {
      A: question.option_a,
      B: question.option_b,
      C: question.option_c,
      D: question.option_d,
    };

    return options[option];
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <nav className="mx-auto flex max-w-4xl items-center justify-between px-5 py-5">
          <Link href="/" className="text-2xl font-black text-blue-600">
            Examora<span className="text-amber-500">.</span>
          </Link>

          <Link
            href="/jamb"
            className="flex items-center gap-2 text-sm font-semibold text-slate-600"
          >
            <ArrowLeft size={17} />
            Subjects
          </Link>
        </nav>
      </header>

      <section className="bg-slate-950 px-5 py-12 text-white">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center gap-2 text-blue-300">
            <BookOpen size={19} />
            JAMB Question Bank
          </div>

          <h1 className="mt-4 text-3xl font-black md:text-4xl">
            {subject?.name || "Subject Practice"}
          </h1>

          <p className="mt-3 text-slate-300">
            Practise questions and check your understanding.
          </p>

          {!loading && (
            <p className="mt-5 text-sm text-slate-300">
              {questions.length} question
              {questions.length === 1 ? "" : "s"} available
            </p>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-10">
        {loading && (
          <p className="text-slate-600">Loading questions...</p>
        )}

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && questions.length === 0 && (
          <div className="rounded-2xl border bg-white p-8 text-center">
            <BookOpen className="mx-auto text-blue-600" size={35} />
            <h2 className="mt-4 text-xl font-bold text-slate-900">
              No questions available yet
            </h2>
            <p className="mt-2 text-slate-600">
              Questions for this subject will appear here when added by the admin.
            </p>
          </div>
        )}

        <div className="space-y-6">
          {questions.map((question, index) => {
            const result = results[question.id];

            return (
              <article
                key={question.id}
                className="rounded-2xl border bg-white p-5 shadow-sm md:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-blue-600">
                    Question {index + 1}
                  </span>

                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs capitalize text-slate-600">
                    {question.difficulty}
                  </span>
                </div>

                <h2 className="mt-5 text-lg font-semibold leading-8 text-slate-900">
                  {question.question_text}
                </h2>

                <div className="mt-6 space-y-3">
                  {optionLabels.map((option) => {
                    const isSelected = selected[question.id] === option;
                    const isCorrect = result?.correct_option === option;

                    let style =
                      "border-slate-200 hover:border-blue-400";

                    if (isSelected && !result) {
                      style = "border-blue-600 bg-blue-50";
                    }

                    if (result && isCorrect) {
                      style = "border-green-500 bg-green-50";
                    } else if (result && isSelected && !result.is_correct) {
                      style = "border-red-400 bg-red-50";
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        disabled={!!result}
                        onClick={() =>
                          setSelected((previous) => ({
                            ...previous,
                            [question.id]: option,
                          }))
                        }
                        className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left transition ${style} disabled:cursor-default`}
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-slate-700">
                          {option}
                        </span>

                        <span className="flex-1 text-sm text-slate-800">
                          {getOptionText(question, option)}
                        </span>

                        {result && isCorrect && (
                          <CheckCircle className="text-green-600" size={20} />
                        )}

                        {result && isSelected && !result.is_correct && (
                          <XCircle className="text-red-600" size={20} />
                        )}
                      </button>
                    );
                  })}
                </div>

                {!result ? (
                  <button
                    type="button"
                    disabled={!selected[question.id] || submitting === question.id}
                    onClick={() => submitAnswer(question.id)}
                    className="mt-6 w-full rounded-xl bg-blue-600 px-5 py-3 font-bold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                  >
                    {submitting === question.id
                      ? "Checking answer..."
                      : "Submit Answer"}
                  </button>
                ) : (
                  <div className="mt-6 rounded-xl bg-slate-50 p-5">
                    <p
                      className={`font-bold ${
                        result.is_correct
                          ? "text-green-700"
                          : "text-red-700"
                      }`}
                    >
                      {result.is_correct
                        ? "Correct answer!"
                        : "Incorrect answer"}
                    </p>

                    <p className="mt-2 text-sm text-slate-700">
                      Correct option: {result.correct_option}
                    </p>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {result.explanation || "No explanation available yet."}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
