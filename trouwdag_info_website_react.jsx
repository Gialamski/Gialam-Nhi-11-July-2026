export default function WeddingInfoWebsite() {
  return (
    <div className="min-h-screen bg-[#f5f7f2] text-[#1f2a22] font-sans">
      {/* Hero */}
      <section className="relative bg-[url('https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center h-[70vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-5xl md:text-7xl font-light tracking-wide mb-4">
            Gialam & Nhi
          </h1>
          <p className="text-xl md:text-2xl mb-6">Wij gaan trouwen!</p>
          <p className="text-lg">11 July 2026 • Strijen</p>
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-semibold mb-6">Welkom</h2>
          <p className="text-lg leading-relaxed mb-4">
            Wat leuk dat je samen met ons deze bijzondere dag wilt vieren.
            Op deze website vind je alle praktische informatie over onze
            trouwdag.
          </p>
          <p className="text-lg leading-relaxed">
            Bewaar deze pagina zodat je altijd de laatste updates kunt bekijken.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 border border-[#d7e2d3]">
          <h3 className="text-2xl font-semibold mb-4">Belangrijke informatie</h3>
          <ul className="space-y-4 text-lg">
            <li>📅 Datum: 11 juli 2026</li>
            <li>📍 Locatie: Land van Es, Strijen</li>
            <li>🕓 Aanvang ceremonie: 15:00</li>
            <li>👗 Dresscode: Summerchic — buitenlocatie, neem iets warms mee voor de avond en draag makkelijke schoenen</li>
            <li>🎉 Feest tot: 01:00</li>
          </ul>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-semibold text-center mb-14">Programma</h2>

          <div className="space-y-8">
            {[
              ["14:30", "Ontvangst gasten"],
              ["15:00", "Ceremonie"],
              ["16:00", "Toast & taart"],
              ["18:00", "Diner"],
              ["20:30", "Feestavond"],
            ].map(([time, title]) => (
              <div
                key={time}
                className="flex items-center gap-6 bg-[#f5f7f2] rounded-2xl p-6 shadow-sm"
              >
                <div className="text-2xl font-bold min-w-[90px]">{time}</div>
                <div className="text-xl">{title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="rounded-3xl overflow-hidden shadow-xl">
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop"
            alt="Trouwlocatie"
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <h2 className="text-4xl font-semibold mb-6">Locatie</h2>
          <p className="text-lg leading-relaxed mb-4">
            Onze trouwdag vindt plaats op de prachtige buitenlocatie Land van Es in Strijen.
          </p>
          <div className="bg-white border border-[#d7e2d3] rounded-2xl p-6 shadow-sm space-y-3 text-lg">
            <p><strong>Naam locatie:</strong> Land van Es</p>
            <p><strong>Adres:</strong> Land van Esseweg 6, 3291 LJ Strijen</p>
            <p><strong>Parkeren:</strong> Gratis aanwezig</p>
            <p><strong>Openbaar vervoer:</strong> 10 minuten lopen vanaf station</p>
          </div>
        </div>
      </section>

      {/* RSVP */}
      <section className="bg-[#1f3b2d] text-white py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-semibold mb-6">RSVP</h2>
          <p className="text-lg mb-8 leading-relaxed">
            Laat ons uiterlijk vóór 1 augustus 2026 weten of je aanwezig kunt zijn.
          </p>

          <form className="grid gap-4 text-left">
            <input
              type="text"
              placeholder="Naam"
              className="rounded-xl px-4 py-3 text-black"
            />
            <input
              type="email"
              placeholder="E-mailadres"
              className="rounded-xl px-4 py-3 text-black"
            />
            <textarea
              placeholder="Dieetwensen of berichtje"
              rows={4}
              className="rounded-xl px-4 py-3 text-black"
            />

            <button
              type="submit"
              className="bg-white text-black rounded-xl py-3 text-lg font-medium hover:opacity-90 transition"
            >
              Verstuur RSVP
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center text-neutral-500 text-sm">
        Met liefde gemaakt voor onze trouwdag 💍
      </footer>
    </div>
  );
}
