"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

type ResponseRow = {
  id: number;
  created_at: string;
  satisfaction: number;
  understanding: number;
  applicability: number;
  best_part: string | null;
  wanted_topic: string | null;
  name: string | null;
  organization: string | null;
  contact: string | null;
  email: string | null;
};

type Tab = "sheet1" | "sheet2" | "sheet3";

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("ko-KR");
}

function avg(nums: number[]) {
  if (nums.length === 0) return 0;
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

export default function AdminPage() {
  const router = useRouter();
  const [responses, setResponses] = useState<ResponseRow[] | null>(null);
  const [tab, setTab] = useState<Tab>("sheet1");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/responses")
      .then(async (res) => {
        if (!res.ok) throw new Error("불러오기에 실패했습니다.");
        const data = await res.json();
        setResponses(data.responses);
      })
      .catch((err) => setError(err instanceof Error ? err.message : "오류"));
  }, []);

  const rowsWithTotal = useMemo(
    () =>
      (responses ?? []).map((r) => ({
        ...r,
        total: avg([r.satisfaction, r.understanding, r.applicability]),
      })),
    [responses]
  );

  const overallAverage = useMemo(
    () => avg(rowsWithTotal.map((r) => r.total)),
    [rowsWithTotal]
  );

  const newsSubscribers = useMemo(
    () =>
      (responses ?? []).filter(
        (r) => r.name || r.organization || r.contact || r.email
      ),
    [responses]
  );

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-4 px-4 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">AI 강의 만족도 조사 - 관리자</h1>
        <button
          onClick={handleLogout}
          className="rounded border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-neutral-800"
        >
          로그아웃
        </button>
      </div>

      <div className="flex gap-2 border-b border-gray-200 dark:border-gray-800">
        {[
          { id: "sheet1" as const, label: "시트1 - 개인 만족도 / 총평점" },
          { id: "sheet2" as const, label: "시트2 - 주관식" },
          { id: "sheet3" as const, label: "시트3 - AI 강의소식 수신자" },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 text-sm font-medium ${
              tab === t.id
                ? "border-b-2 border-indigo-600 text-indigo-600"
                : "text-gray-500 hover:text-gray-800 dark:hover:text-gray-200"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}
      {!responses && !error && <p className="text-sm text-gray-500">불러오는 중...</p>}

      {responses && tab === "sheet1" && (
        <div className="flex flex-col gap-3">
          <div className="rounded border border-gray-200 bg-white p-4 text-sm dark:border-gray-800 dark:bg-neutral-900">
            전체 응답 {rowsWithTotal.length}건 · 전체 평균 총평점{" "}
            <span className="font-bold">{overallAverage.toFixed(2)}</span> / 5
          </div>
          <div className="overflow-x-auto rounded border border-gray-200 dark:border-gray-800">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <thead className="bg-gray-100 dark:bg-neutral-800">
                <tr>
                  <th className="border border-gray-200 px-3 py-2 text-left dark:border-gray-700">응답일시</th>
                  <th className="border border-gray-200 px-3 py-2 dark:border-gray-700">전반적 만족도</th>
                  <th className="border border-gray-200 px-3 py-2 dark:border-gray-700">이해도</th>
                  <th className="border border-gray-200 px-3 py-2 dark:border-gray-700">활용 가능성</th>
                  <th className="border border-gray-200 px-3 py-2 dark:border-gray-700">총평점</th>
                </tr>
              </thead>
              <tbody>
                {rowsWithTotal.map((r) => (
                  <tr key={r.id} className="odd:bg-white even:bg-gray-50 dark:odd:bg-neutral-900 dark:even:bg-neutral-800/50">
                    <td className="border border-gray-200 px-3 py-2 dark:border-gray-700">{formatDate(r.created_at)}</td>
                    <td className="border border-gray-200 px-3 py-2 text-center dark:border-gray-700">{r.satisfaction}</td>
                    <td className="border border-gray-200 px-3 py-2 text-center dark:border-gray-700">{r.understanding}</td>
                    <td className="border border-gray-200 px-3 py-2 text-center dark:border-gray-700">{r.applicability}</td>
                    <td className="border border-gray-200 px-3 py-2 text-center font-semibold dark:border-gray-700">{r.total.toFixed(2)}</td>
                  </tr>
                ))}
                {rowsWithTotal.length === 0 && (
                  <tr>
                    <td colSpan={5} className="border border-gray-200 px-3 py-6 text-center text-gray-400 dark:border-gray-700">
                      아직 응답이 없습니다.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {responses && tab === "sheet2" && (
        <div className="overflow-x-auto rounded border border-gray-200 dark:border-gray-800">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead className="bg-gray-100 dark:bg-neutral-800">
              <tr>
                <th className="border border-gray-200 px-3 py-2 text-left dark:border-gray-700">응답일시</th>
                <th className="border border-gray-200 px-3 py-2 text-left dark:border-gray-700">가장 도움이 되었던 내용</th>
                <th className="border border-gray-200 px-3 py-2 text-left dark:border-gray-700">듣고 싶은 주제</th>
              </tr>
            </thead>
            <tbody>
              {responses.map((r) => (
                <tr key={r.id} className="odd:bg-white even:bg-gray-50 dark:odd:bg-neutral-900 dark:even:bg-neutral-800/50">
                  <td className="border border-gray-200 px-3 py-2 whitespace-nowrap dark:border-gray-700">{formatDate(r.created_at)}</td>
                  <td className="border border-gray-200 px-3 py-2 dark:border-gray-700">{r.best_part || "-"}</td>
                  <td className="border border-gray-200 px-3 py-2 dark:border-gray-700">{r.wanted_topic || "-"}</td>
                </tr>
              ))}
              {responses.length === 0 && (
                <tr>
                  <td colSpan={3} className="border border-gray-200 px-3 py-6 text-center text-gray-400 dark:border-gray-700">
                    아직 응답이 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {responses && tab === "sheet3" && (
        <div className="overflow-x-auto rounded border border-gray-200 dark:border-gray-800">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead className="bg-gray-100 dark:bg-neutral-800">
              <tr>
                <th className="border border-gray-200 px-3 py-2 text-left dark:border-gray-700">응답일시</th>
                <th className="border border-gray-200 px-3 py-2 text-left dark:border-gray-700">성명</th>
                <th className="border border-gray-200 px-3 py-2 text-left dark:border-gray-700">소속(회사/기관)</th>
                <th className="border border-gray-200 px-3 py-2 text-left dark:border-gray-700">연락처</th>
                <th className="border border-gray-200 px-3 py-2 text-left dark:border-gray-700">이메일</th>
              </tr>
            </thead>
            <tbody>
              {newsSubscribers.map((r) => (
                <tr key={r.id} className="odd:bg-white even:bg-gray-50 dark:odd:bg-neutral-900 dark:even:bg-neutral-800/50">
                  <td className="border border-gray-200 px-3 py-2 whitespace-nowrap dark:border-gray-700">{formatDate(r.created_at)}</td>
                  <td className="border border-gray-200 px-3 py-2 dark:border-gray-700">{r.name || "-"}</td>
                  <td className="border border-gray-200 px-3 py-2 dark:border-gray-700">{r.organization || "-"}</td>
                  <td className="border border-gray-200 px-3 py-2 dark:border-gray-700">{r.contact || "-"}</td>
                  <td className="border border-gray-200 px-3 py-2 dark:border-gray-700">{r.email || "-"}</td>
                </tr>
              ))}
              {newsSubscribers.length === 0 && (
                <tr>
                  <td colSpan={5} className="border border-gray-200 px-3 py-6 text-center text-gray-400 dark:border-gray-700">
                    수신 희망자가 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
