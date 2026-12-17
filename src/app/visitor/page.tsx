"use client";

import { useEffect, useState } from "react";

interface VisitorLog {
  ip: string;
  place: string;
  page: string;
  time: string;
}

interface VisitorStats {
  total: number;
  unique: number;
  today: number;
  logs: VisitorLog[];
}

export default function VisitorPage() {
  const [stats, setStats] = useState<VisitorStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  async function loadStats() {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("/api/visitor.php", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed");
      const data: VisitorStats = await res.json();
      setStats(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStats();
  }, []);

  return (
    <div className="py-12 sm:py-16 bg-white min-h-[70vh]">
      <div className="container-boxed space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00A862]">
              Live Analytics
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#111916]">
              Website Visitor Counter
            </h1>
          </div>
          <button
            type="button"
            onClick={loadStats}
            className="px-4 py-2 rounded-xl bg-[#00A862] hover:bg-[#00874E] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Refresh
          </button>
        </div>

        {loading && !stats ? (
          <div className="rounded-2xl border border-slate-200 bg-[#F6F8F7] p-8 text-center text-sm text-[#5A6560]">
            Loading visitor data...
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
            Unable to load visitor logs right now. Please try again.
          </div>
        ) : stats ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-slate-200 bg-[#F6F8F7] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5A6560]">
                  Total Visits
                </p>
                <p className="text-3xl font-bold text-[#111916] mt-2 tabular-nums">
                  {stats.total}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-[#F6F8F7] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5A6560]">
                  Unique Visitors (IP)
                </p>
                <p className="text-3xl font-bold text-[#00A862] mt-2 tabular-nums">
                  {stats.unique}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-[#F6F8F7] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5A6560]">
                  Today&apos;s Visits
                </p>
                <p className="text-3xl font-bold text-[#111916] mt-2 tabular-nums">
                  {stats.today}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
              <div className="px-6 py-4 bg-[#F6F8F7] border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-base font-semibold text-[#111916]">
                  Recent Visitors (Last 100)
                </h2>
                <span className="text-xs text-[#5A6560]">IST Timezone</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase text-[#5A6560] border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-3">IP Address</th>
                      <th className="px-6 py-3">Place / Location</th>
                      <th className="px-6 py-3">Page</th>
                      <th className="px-6 py-3">Date &amp; Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {stats.logs.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-6 py-8 text-center text-[#5A6560]">
                          No visits recorded yet.
                        </td>
                      </tr>
                    ) : (
                      stats.logs.map((log, i) => (
                        <tr key={`${log.ip}-${log.time}-${i}`} className="hover:bg-slate-50/70">
                          <td className="px-6 py-3 font-mono text-xs text-[#111916]">{log.ip}</td>
                          <td className="px-6 py-3 text-[#111916]">{log.place}</td>
                          <td className="px-6 py-3 text-[#00A862] font-medium">{log.page}</td>
                          <td className="px-6 py-3 text-xs text-[#5A6560] whitespace-nowrap">
                            {log.time}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
