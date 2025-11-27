// app/how-it-works/page.tsx
import Link from 'next/link';

export default function HowItWorksPage() {
  return (
    <div className="space-y-16 py-12 lg:py-20">
      {/* HERO */}
      <section className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
            HOW IT WORKS
          </p>
          <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            How Sam E-Bullion &amp; Physical Gold Work Together
          </h1>
          <p className="mt-4 max-w-xl text-sm text-zinc-700 sm:text-base">
            Whether you choose digital E-Bullion, physical bars and coins, or a
            mix of both, the process is simple. This page walks you through the
            steps and answers the most common questions.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              href="/products"
              className="rounded-full bg-amber-500 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-600"
            >
              Explore products
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-zinc-300 bg-white px-6 py-2.5 text-sm font-semibold text-zinc-900 shadow-sm transition hover:border-amber-300 hover:text-amber-800"
            >
              Speak with our team
            </Link>
          </div>
        </div>

        {/* Simple process summary card */}
        <div className="rounded-3xl border border-amber-100 bg-gradient-to-br from-amber-50 via-amber-100/60 to-white p-6 shadow-sm">
          <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">
            3 SIMPLE STEPS
          </h2>
          <ol className="mt-4 space-y-4 text-sm text-zinc-800">
            <li>
              <span className="font-semibold text-amber-700">1. Choose: </span>
              Decide if you want digital E-Gold &amp; E-Silver, physical bars
              and coins, or both.
            </li>
            <li>
              <span className="font-semibold text-amber-700">2. Fund: </span>
              Place your order, make payment, and receive a clear confirmation.
            </li>
            <li>
              <span className="font-semibold text-amber-700">3. Receive: </span>
              For E-Bullion, your grams appear in your account. For physical,
              bars and coins are prepared for delivery or collection.
            </li>
          </ol>
          <p className="mt-4 text-xs text-zinc-600">
            Behind every option is Sam Precious Metals: refining, testing,
            minting, and sourcing in line with international standards.
          </p>
        </div>
      </section>

      {/* STEP-BY-STEP TIMELINE */}
      <section className="space-y-8">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Step-by-step: from first visit to holding your gold.
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-700">
            Here is the same journey shown as clear, beginner-friendly steps.
            You can use this as a reference for your own process or to explain
            it to clients.
          </p>
        </div>

        <div className="relative grid gap-8 md:grid-cols-3">
          {/* vertical / horizontal line for timeline */}
          <div className="pointer-events-none absolute left-4 top-4 bottom-4 hidden w-px bg-zinc-200 md:left-auto md:right-0 md:top-10 md:block md:h-px md:w-full" />

          {[
            {
              step: '1',
              title: 'Create your account or contact the desk',
              body: 'Start by creating an online account or reaching out to the sales desk. This helps us link every order to the correct client and keep records clear.',
            },
            {
              step: '2',
              title: 'Choose digital or physical products',
              body: 'Select E-Gold / E-Silver for digital holdings, or pick physical bars and coins in the weights that suit your plan. You can always mix both.',
            },
            {
              step: '3',
              title: 'Pay, confirm & receive',
              body: 'You receive a clear order summary before paying. For E-Bullion, your grams appear in your balance. For physical products, we prepare delivery or collection.',
            },
          ].map((item) => (
            <article
              key={item.step}
              className="relative rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 text-xs font-semibold text-white">
                  {item.step}
                </div>
                <h3 className="text-sm font-semibold tracking-tight text-zinc-900">
                  {item.title}
                </h3>
              </div>
              <p className="mt-3 text-sm text-zinc-700">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* DIGITAL VS PHYSICAL PATHS */}
      <section className="grid gap-8 lg:grid-cols-2">
        {/* Digital path */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">
            DIGITAL PATH
          </h2>
          <h3 className="mt-2 text-lg font-semibold tracking-tight text-zinc-900">
            How E-Bullion (E-Gold &amp; E-Silver) works
          </h3>
          <p className="mt-2 text-sm text-zinc-700">
            Digital metals are shown as grams in your online balance, while the
            underlying gold and silver are stored securely by Sam Precious
            Metals or its partners.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-zinc-700">
            <li>
              • Place an order for a specific AED amount or weight in grams.
            </li>
            <li>
              • After payment, your E-Gold and E-Silver balances are updated.
            </li>
            <li>
              • You can hold, add to, or reduce your digital metals over time.
            </li>
            <li>
              • When available, you may redeem your E-Bullion into physical
              products subject to platform terms.
            </li>
          </ul>
          <p className="mt-4 text-xs text-zinc-500">
            E-Bullion gives you exposure to gold and silver without needing to
            store metal at home. Exact product rules depend on the live
            platform.
          </p>
        </div>

        {/* Physical path */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">
            PHYSICAL PATH
          </h2>
          <h3 className="mt-2 text-lg font-semibold tracking-tight text-zinc-900">
            How gold &amp; silver bars and coins work
          </h3>
          <p className="mt-2 text-sm text-zinc-700">
            For clients who prefer to see and hold their metal, Sam offers
            investment-grade bars and coins in a range of weights and designs.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-zinc-700">
            <li>
              • Choose from minted bars, cast bars, and coins in gold or silver.
            </li>
            <li>
              • Review purity, weight, and brand details before confirming.
            </li>
            <li>
              • Once payment is complete, products are prepared for delivery or
              collection in line with local rules.
            </li>
            <li>
              • Storage options may be available through secure vault partners
              where applicable.
            </li>
          </ul>
          <p className="mt-4 text-xs text-zinc-500">
            Physical products are ideal for long-term holding, gifting, or
            building a visible allocation alongside digital metals.
          </p>
        </div>
      </section>

      {/* RESPONSIBLE SOURCING & SECURITY */}
      <section className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center">
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">
            RESPONSIBLE SOURCING
          </h2>
          <h3 className="mt-2 text-lg font-semibold tracking-tight text-zinc-900">
            Built on traceability, testing and compliance.
          </h3>
          <p className="mt-2 text-sm text-zinc-700">
            Sam Precious Metals works to align its refining and sourcing
            practices with international expectations around responsible supply
            chains. This helps clients feel confident that their gold and silver
            come from properly checked sources.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-zinc-700">
            <li>• Due-diligence on suppliers and material origination.</li>
            <li>
              • Testing and assaying procedures aimed at ensuring accurate
              purity.
            </li>
            <li>
              • Documentation and record-keeping designed to support
              traceability.
            </li>
            <li>
              • Secure storage arrangements with professional vault providers
              where applicable.
            </li>
          </ul>
          <p className="mt-4 text-xs text-zinc-500">
            For formal policies, certifications, or detailed compliance
            statements, please refer to Sam Precious Metals’ official
            documentation or contact the compliance team.
          </p>
        </div>

        <div className="rounded-3xl border border-amber-100 bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900 p-6 text-emerald-50 shadow-sm">
          <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-100">
            QUICK REASSURANCE
          </h3>
          <p className="mt-3 text-sm">
            Every gram of metal — whether digital or physical — is linked to
            refinery-level processes: refining, testing, minting, and secure
            storage. The goal is simple: make gold and silver ownership feel
            clear, responsible, and straightforward.
          </p>
          <p className="mt-4 text-xs text-emerald-200">
            For specific questions on sourcing or storage, you can always{' '}
            <Link href="/contact" className="underline">
              contact Sam directly
            </Link>
            .
          </p>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">
              Frequently asked questions
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-700">
              These answers are written in simple language so beginners can feel
              comfortable. You can adapt the wording later to match your legal
              and compliance requirements.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {faqItems.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-zinc-200 bg-white p-4 text-sm shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <span className="font-semibold text-zinc-900">{item.q}</span>
                <span className="text-xs text-zinc-500 group-open:hidden">
                  +
                </span>
                <span className="hidden text-xs text-zinc-500 group-open:inline">
                  –
                </span>
              </summary>
              <p className="mt-3 text-sm text-zinc-700">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}

const faqItems = [
  {
    q: 'What is E-Bullion in simple terms?',
    a: 'E-Bullion is a way to hold gold and silver as digital balances instead of physical bars at home. You see your holdings as grams in your online account, while the underlying metal is stored and managed by Sam Precious Metals or approved partners.',
  },
  {
    q: 'Is E-Bullion backed by real gold and silver?',
    a: 'The intention of E-Bullion is that each balance is supported by physical metal in the background. Exact details depend on the live platform and its terms, so always review the official documentation and disclosures before investing.',
  },
  {
    q: 'Can I convert my E-Bullion into physical bars and coins?',
    a: 'In many E-Bullion models, clients can redeem digital balances for physical products such as bars or coins, subject to platform rules, minimums, and fees. Check the current terms or contact Sam to confirm what is available at the time you use the platform.',
  },
  {
    q: 'How is my metal stored and protected?',
    a: 'Physical metal linked to E-Bullion or to allocated holdings is typically stored in secure vaults with strict access controls. Insurance, audits, and exact arrangements can differ, so review the current storage and security information provided by Sam Precious Metals.',
  },
  {
    q: 'What are the main differences between digital metals and physical bars?',
    a: 'Digital metals are easier to adjust in small amounts and do not require home storage. Physical bars and coins are tangible and may be preferred for long-term saving or gifting. Many clients choose a mix of both.',
  },
  {
    q: 'How do I get started if I’m completely new?',
    a: 'A simple path is to first learn the basics, then speak with the sales or support team about your goals and budget. They can explain digital and physical options, and help you decide which approach feels most comfortable.',
  },
];
