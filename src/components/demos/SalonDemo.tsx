export function SalonDemo() {
  const services = [
    { name: "Precision Cut & Finish", duration: "60 min" },
    { name: "Botanical Scalp Ritual", duration: "45 min" },
    { name: "Dimensional Color & Gloss", duration: "120 min" },
    { name: "Barrier Repair Facial", duration: "60 min" },
  ];

  const stylists = [
    { name: "Elena R.", role: "Creative Director — Cut & Shape" },
    { name: "Marcus T.", role: "Senior Colorist — Natural Balayage" },
    { name: "Sora K.", role: "Esthetician — Skin & Scalp Care" },
  ];

  return (
    <div className="min-h-screen bg-white text-[#18181b]">
      <header className="border-b border-[#ececee]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <span className="text-base font-medium tracking-wide uppercase">
              Atelier Hair &amp; Skin
            </span>
            <span className="bg-[#f4f4f5] px-2 py-0.5 text-[11px] text-[#52525b]">
              Demo
            </span>
          </div>
          <a
            href="#book"
            className="border border-[#18181b] px-4 py-1.5 text-xs font-medium uppercase tracking-wider hover:bg-[#18181b] hover:text-white transition-colors"
          >
            Book visit
          </a>
        </div>
      </header>

      {/* Split Hero */}
      <section className="mx-auto grid max-w-5xl gap-10 px-6 py-16 md:grid-cols-12 md:items-center">
        <div className="md:col-span-7">
          <h1 className="text-3xl font-normal leading-snug tracking-tight sm:text-5xl">
            Quiet care for hair and skin, tailored to your routine.
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-[#52525b]">
            One-on-one appointments in a calm studio. Thoughtful cuts, low-ammonia
            color, and restorative skin treatments.
          </p>
        </div>
        <div className="md:col-span-5">
          <div className="aspect-[4/5] border border-[#ececee] bg-[#f4f4f5] p-6 flex flex-col justify-between">
            <span className="text-xs uppercase tracking-widest text-[#71717a]">
              Studio Note
            </span>
            <p className="text-sm leading-relaxed text-[#27272a]">
              Every appointment begins with a 10-minute consultation so your
              stylist understands your hair texture and daily schedule.
            </p>
          </div>
        </div>
      </section>

      {/* Service Directory */}
      <section className="border-t border-[#ececee] bg-[#fafafa] px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[#71717a]">
            Services
          </h2>
          <ul className="mt-6 divide-y divide-[#ececee] border-y border-[#ececee] bg-white">
            {services.map((service) => (
              <li
                key={service.name}
                className="flex items-center justify-between px-5 py-4 text-sm"
              >
                <span className="font-medium">{service.name}</span>
                <span className="text-[#71717a]">{service.duration}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stylists & Booking */}
      <section id="book" className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#71717a]">
              Specialists
            </h2>
            <ul className="mt-6 space-y-5">
              {stylists.map((person) => (
                <li key={person.name} className="border-l-2 border-[#18181b] pl-4">
                  <p className="text-sm font-medium">{person.name}</p>
                  <p className="text-xs text-[#52525b]">{person.role}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#ececee] p-6">
            <h2 className="text-base font-medium">Request an Appointment</h2>
            <p className="mt-1 text-xs text-[#71717a]">
              Demo booking form — choose a service and preferred day.
            </p>
            <div className="mt-4 space-y-3">
              <input
                type="text"
                placeholder="Full name"
                aria-label="Full name"
                className="w-full border border-[#ececee] px-3 py-2 text-sm"
              />
              <select
                aria-label="Select service"
                className="w-full border border-[#ececee] bg-white px-3 py-2 text-sm"
              >
                {services.map((s) => (
                  <option key={s.name}>{s.name}</option>
                ))}
              </select>
              <button
                type="button"
                className="w-full bg-[#18181b] py-2.5 text-xs font-medium uppercase tracking-wider text-white hover:bg-[#27272a]"
              >
                Request appointment
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
