export function RestaurantDemo() {
  return (
    <div className="min-h-screen bg-[#fcfcfb] text-[#1c1f1a]">
      {/* Top Bar */}
      <header className="border-b border-[#e5e5e0] bg-[#1f2922] text-[#f5f5f0]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="text-lg font-semibold tracking-tight">
              Osteria Verde
            </span>
            <span className="border border-[#47574b] px-2 py-0.5 text-[11px] uppercase tracking-wider text-[#c9d1cb]">
              Demo
            </span>
          </div>
          <nav className="hidden gap-6 text-sm text-[#d9dfd9] sm:flex">
            <a href="#menu" className="hover:text-white">
              Menu
            </a>
            <a href="#hours" className="hover:text-white">
              Hours
            </a>
            <a href="#reserve" className="hover:text-white">
              Reserve
            </a>
          </nav>
        </div>
      </header>

      {/* Editorial Hero */}
      <section className="bg-[#1f2922] px-5 py-16 text-[#f5f5f0] sm:py-24">
        <div className="mx-auto max-w-5xl">
          <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Seasonal Italian kitchen, wood-fired daily.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#c9d1cb]">
            Handmade pasta, market vegetables, and regional wines served in a
            quiet neighborhood dining room.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#reserve"
              className="bg-[#f5f5f0] px-5 py-2.5 text-sm font-medium text-[#1f2922] hover:bg-white"
            >
              Reserve a table
            </a>
            <a
              href="#menu"
              className="border border-[#47574b] px-5 py-2.5 text-sm font-medium text-[#f5f5f0] hover:border-[#f5f5f0]"
            >
              View evening menu
            </a>
          </div>
        </div>
      </section>

      {/* Two-Column Menu */}
      <section id="menu" className="mx-auto max-w-5xl px-5 py-16">
        <div className="border-b border-[#e5e5e0] pb-4">
          <h2 className="text-2xl font-semibold tracking-tight">
            Evening Menu
          </h2>
          <p className="mt-1 text-sm text-[#575b54]">
            Sample dishes — updated weekly with local produce.
          </p>
        </div>

        <div className="mt-10 grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#575b54]">
              Antipasti &amp; Primi
            </h3>
            <ul className="mt-5 space-y-5">
              <li className="border-b border-[#e5e5e0] pb-4">
                <p className="font-medium">Charred Leek &amp; Ricotta</p>
                <p className="mt-1 text-sm text-[#575b54]">
                  Wood-roasted leeks, whipped sheep ricotta, toasted hazelnuts.
                </p>
              </li>
              <li className="border-b border-[#e5e5e0] pb-4">
                <p className="font-medium">Tagliolini al Limone</p>
                <p className="mt-1 text-sm text-[#575b54]">
                  Hand-cut egg pasta, Meyer lemon butter, aged Parmigiano.
                </p>
              </li>
              <li className="border-b border-[#e5e5e0] pb-4">
                <p className="font-medium">Rigatoni alla Vodka Verde</p>
                <p className="mt-1 text-sm text-[#575b54]">
                  Herb-infused tomato cream, basil oil, breadcrumbs.
                </p>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#575b54]">
              Secondi &amp; Wood-Fired
            </h3>
            <ul className="mt-5 space-y-5">
              <li className="border-b border-[#e5e5e0] pb-4">
                <p className="font-medium">Roasted Sea Bass</p>
                <p className="mt-1 text-sm text-[#575b54]">
                  Fennel bulb, caperberries, olive oil emulsion.
                </p>
              </li>
              <li className="border-b border-[#e5e5e0] pb-4">
                <p className="font-medium">Braised Short Rib</p>
                <p className="mt-1 text-sm text-[#575b54]">
                  Soft polenta, rosemary jus, crispy shallots.
                </p>
              </li>
              <li className="border-b border-[#e5e5e0] pb-4">
                <p className="font-medium">Cast-Iron Maitake</p>
                <p className="mt-1 text-sm text-[#575b54]">
                  Garlic confit, thyme, salsa verde.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Hours & Reservation */}
      <section
        id="hours"
        className="border-t border-[#e5e5e0] bg-[#f4f4f0] px-5 py-14"
      >
        <div
          id="reserve"
          className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2"
        >
          <div>
            <h2 className="text-xl font-semibold">Dining Room Hours</h2>
            <dl className="mt-4 space-y-2 text-sm text-[#575b54]">
              <div className="flex justify-between border-b border-[#e5e5e0] py-2">
                <dt>Tuesday – Thursday</dt>
                <dd className="text-[#1c1f1a]">5:00 PM – 10:00 PM</dd>
              </div>
              <div className="flex justify-between border-b border-[#e5e5e0] py-2">
                <dt>Friday – Saturday</dt>
                <dd className="text-[#1c1f1a]">5:00 PM – 11:00 PM</dd>
              </div>
              <div className="flex justify-between py-2">
                <dt>Sunday</dt>
                <dd className="text-[#1c1f1a]">4:30 PM – 9:00 PM</dd>
              </div>
            </dl>
          </div>

          <div className="border border-[#e5e5e0] bg-white p-6">
            <h2 className="text-xl font-semibold">Request a Table</h2>
            <p className="mt-1 text-sm text-[#575b54]">
              Demo reservation form — parties up to 8 guests.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Your name"
                aria-label="Your name"
                className="border border-[#e5e5e0] px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Party size & date"
                aria-label="Party size and date"
                className="border border-[#e5e5e0] px-3 py-2 text-sm"
              />
            </div>
            <button
              type="button"
              className="mt-3 w-full bg-[#1f2922] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#2c3a30]"
            >
              Send reservation request
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
