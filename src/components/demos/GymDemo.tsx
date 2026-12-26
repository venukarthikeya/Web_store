export function GymDemo() {
  const schedule = [
    { day: "Mon", time: "06:30", className: "Strength Foundations", coach: "Coach Sam" },
    { day: "Tue", time: "18:00", className: "Metabolic Conditioning", coach: "Coach Priya" },
    { day: "Wed", time: "07:00", className: "Barbell Technique", coach: "Coach Sam" },
    { day: "Thu", time: "18:30", className: "Kettlebell & Core", coach: "Coach Devon" },
    { day: "Sat", time: "09:00", className: "Open Gym & Mobility", coach: "All Coaches" },
  ];

  return (
    <div className="min-h-screen bg-[#111215] text-[#f4f4f5]">
      <header className="border-b border-[#27282e]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="text-lg font-bold tracking-tight uppercase">
              Ironhouse Training
            </span>
            <span className="bg-[#27282e] px-2 py-0.5 text-[11px] font-medium uppercase text-[#a1a1aa]">
              Demo
            </span>
          </div>
          <a
            href="#trial"
            className="bg-[#e11d48] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#be123c]"
          >
            Free trial pass
          </a>
        </div>
      </header>

      {/* Bold Athletic Hero */}
      <section className="mx-auto max-w-5xl px-5 py-16 sm:py-20">
        <h1 className="max-w-2xl text-4xl font-bold uppercase leading-none tracking-tight sm:text-6xl">
          Small-group strength &amp; conditioning.
        </h1>
        <p className="mt-5 max-w-xl text-base text-[#a1a1aa]">
          Coached sessions capped at 12 athletes. Structured programming,
          calibrated barbells, and zero guesswork.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="border border-[#27282e] bg-[#18191e] p-5">
            <p className="text-sm font-semibold text-white">Coached Sessions</p>
            <p className="mt-1 text-xs text-[#a1a1aa]">
              Every class led by a certified strength coach.
            </p>
          </div>
          <div className="border border-[#27282e] bg-[#18191e] p-5">
            <p className="text-sm font-semibold text-white">Open Gym Access</p>
            <p className="mt-1 text-xs text-[#a1a1aa]">
              Dedicated turf, racks, and conditioning ergs.
            </p>
          </div>
          <div className="border border-[#27282e] bg-[#18191e] p-5">
            <p className="text-sm font-semibold text-white">Beginner Friendly</p>
            <p className="mt-1 text-xs text-[#a1a1aa]">
              On-ramp movement screen included with your first visit.
            </p>
          </div>
        </div>
      </section>

      {/* Weekly Timetable */}
      <section className="border-t border-[#27282e] bg-[#18191e] px-5 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-lg font-bold uppercase tracking-wide">
            Weekly Class Schedule
          </h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#27282e] text-xs uppercase text-[#a1a1aa]">
                  <th className="py-3 pr-4">Day</th>
                  <th className="py-3 pr-4">Time</th>
                  <th className="py-3 pr-4">Session</th>
                  <th className="py-3">Coach</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#27282e]">
                {schedule.map((row) => (
                  <tr key={`${row.day}-${row.time}`}>
                    <td className="py-3.5 pr-4 font-semibold">{row.day}</td>
                    <td className="py-3.5 pr-4 text-[#a1a1aa]">{row.time}</td>
                    <td className="py-3.5 pr-4">{row.className}</td>
                    <td className="py-3.5 text-[#a1a1aa]">{row.coach}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Trial Pass */}
      <section id="trial" className="mx-auto max-w-5xl px-5 py-14">
        <div className="flex flex-col justify-between gap-6 border border-[#27282e] bg-[#18191e] p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold uppercase">
              Claim a 7-Day Trial Pass
            </h2>
            <p className="mt-1 text-sm text-[#a1a1aa]">
              Demo signup — try two coached classes and open gym.
            </p>
          </div>
          <button
            type="button"
            className="shrink-0 bg-[#e11d48] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#be123c]"
          >
            Book trial session
          </button>
        </div>
      </section>
    </div>
  );
}
