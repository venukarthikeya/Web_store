export function ClinicDemo() {
  const practitioners = [
    {
      name: "Dr. Hannah Patel, MD",
      specialty: "Family Medicine & Preventive Care",
    },
    {
      name: "Dr. David Chen, MD",
      specialty: "Pediatrics & Adolescent Health",
    },
    {
      name: "Claire Gomez, NP",
      specialty: "Primary Care & Chronic Management",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0f172a]">
      <header className="border-b border-[#e2e8f0] bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="text-base font-semibold text-[#0f172a]">
              Northside Family Clinic
            </span>
            <span className="rounded bg-[#e0f2fe] px-2 py-0.5 text-[11px] font-medium text-[#0369a1]">
              Demo
            </span>
          </div>
          <a
            href="#appointment"
            className="rounded-md bg-[#0369a1] px-4 py-2 text-sm font-medium text-white hover:bg-[#075985]"
          >
            Book appointment
          </a>
        </div>
      </header>

      {/* Calm Clinical Hero */}
      <section className="mx-auto max-w-5xl px-5 py-14 sm:py-18">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-semibold tracking-tight text-[#0f172a] sm:text-4xl">
            Primary care for every stage of life.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#475569]">
            Same-week appointments, unhurried consultations, and coordinated
            preventive care for individuals and families.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {practitioners.map((doc) => (
            <div
              key={doc.name}
              className="rounded-lg border border-[#e2e8f0] bg-white p-5"
            >
              <p className="text-base font-semibold text-[#0f172a]">
                {doc.name}
              </p>
              <p className="mt-1.5 text-sm text-[#475569]">{doc.specialty}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Patient Visit Guide & Appointment */}
      <section
        id="appointment"
        className="border-t border-[#e2e8f0] bg-white px-5 py-14"
      >
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-lg font-semibold text-[#0f172a]">
              Preparing for your visit
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#475569]">
              <li className="border-b border-[#e2e8f0] pb-2">
                Bring a photo ID and your current medication list.
              </li>
              <li className="border-b border-[#e2e8f0] pb-2">
                Arrive 10 minutes early for new patient intake.
              </li>
              <li>
                Lab results and visit summaries are shared within 48 hours.
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-6">
            <h2 className="text-lg font-semibold text-[#0f172a]">
              Request an Appointment
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Demo intake form — new and returning patients.
            </p>
            <div className="mt-4 space-y-3">
              <input
                type="text"
                placeholder="Patient name"
                aria-label="Patient name"
                className="w-full rounded-md border border-[#cbd5e1] bg-white px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Reason for visit"
                aria-label="Reason for visit"
                className="w-full rounded-md border border-[#cbd5e1] bg-white px-3 py-2 text-sm"
              />
              <button
                type="button"
                className="w-full rounded-md bg-[#0369a1] py-2.5 text-sm font-medium text-white hover:bg-[#075985]"
              >
                Submit request
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
