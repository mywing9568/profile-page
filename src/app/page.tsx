"use client";

import { FormEvent, useState } from "react";

type RatingField = "satisfaction" | "understanding" | "applicability";

const RATING_QUESTIONS: {
  key: RatingField;
  title: string;
  leftLabel: string;
  rightLabel: string;
}[] = [
  {
    key: "satisfaction",
    title: "1. 이번 AI 강의의 전반적인 만족도는 어떠셨나요?",
    leftLabel: "매우불만족",
    rightLabel: "매우만족",
  },
  {
    key: "understanding",
    title: "2. 강의 내용은 이해하기 쉬웠나요?",
    leftLabel: "전혀그렇지않다",
    rightLabel: "매우그렇다",
  },
  {
    key: "applicability",
    title: "3. 오늘 배운 내용을 실제 업무 또는 일상에서 활용할 수 있을 것 같나요?",
    leftLabel: "전혀그렇지않다",
    rightLabel: "매우그렇다",
  },
];

export default function SurveyPage() {
  const [ratings, setRatings] = useState<Record<RatingField, number | null>>({
    satisfaction: null,
    understanding: null,
    applicability: null,
  });
  const [bestPart, setBestPart] = useState("");
  const [wantedTopic, setWantedTopic] = useState("");
  const [wantsNews, setWantsNews] = useState(false);
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!ratings.satisfaction || !ratings.understanding || !ratings.applicability) {
      setError("1~3번 만족도 문항에 모두 응답해 주세요.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/responses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          satisfaction: ratings.satisfaction,
          understanding: ratings.understanding,
          applicability: ratings.applicability,
          bestPart,
          wantedTopic,
          name: wantsNews ? name : "",
          organization: wantsNews ? organization : "",
          contact: wantsNews ? contact : "",
          email: wantsNews ? email : "",
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? "제출 중 오류가 발생했습니다.");
      }

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "제출 중 오류가 발생했습니다.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-3 px-4 text-center">
        <h1 className="text-2xl font-bold">제출이 완료되었습니다</h1>
        <p className="text-gray-600 dark:text-gray-400">
          소중한 의견을 남겨주셔서 감사합니다. 더 나은 AI 교육을 위해 참고하겠습니다.
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col gap-6 px-4 py-10">
      <header className="rounded-lg border-t-8 border-indigo-600 bg-white p-6 shadow-sm dark:bg-neutral-900">
        <h1 className="text-2xl font-bold">AI 강의 만족도 조사</h1>
        <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
          안녕하세요. 강의에 참여해 주셔서 감사합니다. 더 나은 AI 교육을 제공하기 위해
          만족도 조사에 참여 부탁드립니다. (소요 시간: 약 1분)
        </p>
      </header>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {RATING_QUESTIONS.map((q) => (
          <fieldset
            key={q.key}
            className="rounded-lg bg-white p-6 shadow-sm dark:bg-neutral-900"
          >
            <legend className="mb-4 text-sm font-medium">{q.title}</legend>
            <div className="flex items-center justify-between gap-2">
              <span className="w-24 shrink-0 text-xs text-gray-500">{q.leftLabel}</span>
              <div className="flex flex-1 items-center justify-center gap-4 sm:gap-8">
                {[1, 2, 3, 4, 5].map((value) => (
                  <label
                    key={value}
                    className="flex flex-col items-center gap-1 text-xs text-gray-500"
                  >
                    <span>{value}</span>
                    <input
                      type="radio"
                      name={q.key}
                      value={value}
                      checked={ratings[q.key] === value}
                      onChange={() =>
                        setRatings((prev) => ({ ...prev, [q.key]: value }))
                      }
                      className="h-4 w-4 accent-indigo-600"
                      required
                    />
                  </label>
                ))}
              </div>
              <span className="w-24 shrink-0 text-right text-xs text-gray-500">
                {q.rightLabel}
              </span>
            </div>
          </fieldset>
        ))}

        <fieldset className="rounded-lg bg-white p-6 shadow-sm dark:bg-neutral-900">
          <legend className="mb-3 text-sm font-medium">
            4. 이번 강의에서 가장 도움이 되었던 내용은 무엇인가요?
          </legend>
          <textarea
            value={bestPart}
            onChange={(e) => setBestPart(e.target.value)}
            rows={3}
            className="w-full rounded border border-gray-300 bg-transparent p-2 text-sm outline-none focus:border-indigo-500 dark:border-gray-700"
            placeholder="장문형 텍스트"
          />
        </fieldset>

        <fieldset className="rounded-lg bg-white p-6 shadow-sm dark:bg-neutral-900">
          <legend className="mb-3 text-sm font-medium">
            5. 다음에 듣고 싶은 AI 교육 주제를 작성해주세요.
          </legend>
          <textarea
            value={wantedTopic}
            onChange={(e) => setWantedTopic(e.target.value)}
            rows={3}
            className="w-full rounded border border-gray-300 bg-transparent p-2 text-sm outline-none focus:border-indigo-500 dark:border-gray-700"
            placeholder="장문형 텍스트"
          />
        </fieldset>

        <fieldset className="rounded-lg bg-white p-6 shadow-sm dark:bg-neutral-900">
          <legend className="mb-3 text-sm font-medium">
            최신 AI 교육, 실습 강의, 무료 특강 등 다양한 교육 소식을 받아보시려면 아래
            정보를 작성해주세요.
          </legend>

          <label className="mb-4 flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={wantsNews}
              onChange={(e) => setWantsNews(e.target.checked)}
              className="h-4 w-4 accent-indigo-600"
            />
            AI 강의 소식을 받아보고 싶습니다.
          </label>

          {wantsNews && (
            <div className="flex flex-col gap-3">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="성명"
                className="w-full rounded border border-gray-300 bg-transparent p-2 text-sm outline-none focus:border-indigo-500 dark:border-gray-700"
              />
              <input
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="소속(회사/기관)"
                className="w-full rounded border border-gray-300 bg-transparent p-2 text-sm outline-none focus:border-indigo-500 dark:border-gray-700"
              />
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="연락처"
                className="w-full rounded border border-gray-300 bg-transparent p-2 text-sm outline-none focus:border-indigo-500 dark:border-gray-700"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="이메일"
                className="w-full rounded border border-gray-300 bg-transparent p-2 text-sm outline-none focus:border-indigo-500 dark:border-gray-700"
              />
            </div>
          )}
        </fieldset>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="self-start rounded bg-indigo-600 px-6 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {submitting ? "제출 중..." : "제출"}
        </button>
      </form>
    </main>
  );
}
