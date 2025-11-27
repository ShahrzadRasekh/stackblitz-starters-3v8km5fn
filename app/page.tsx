'use client';

import { useState } from 'react';

type CompareTab = 'overview' | 'costs' | 'who';
type Goal = 'preserve' | 'kids' | 'gifts' | null;
type MetalKey = 'esilver' | 'gold24';

const METALS: Record<MetalKey, { label: string; pricePerGram: number }> = {
  esilver: {
    label: 'E-Silver',
    pricePerGram: 45, // sample AED/g
  },
  gold24: {
    label: '24k Gold',
    pricePerGram: 385, // sample AED/g
  },
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#FBF5EE] text-slate-900">
      <Header />

      {/* HERO BAND */}
      <section className="w-full border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 pb-16 pt-32 md:flex-row md:items-center">
          <HeroLeft />
          <HeroRight />
        </div>
      </section>

      {/* DIGITAL OR PHYSICAL CHOICE STRIP */}
      <section className="w-full border-b border-slate-200 bg-[#FBF5EE]">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <DigitalPhysicalChoice />
        </div>
      </section>

      {/* SAM E-BULLION SECTION (TEXT + CALCULATOR + BENEFITS) */}
      <section className="w-full border-b border-slate-200 bg-[#FBF5EE]">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <EbullionSection />
        </div>
      </section>

      {/* TRUSTED BY BAND */}
      <section className="w-full border-b border-amber-100 bg-amber-50/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-700">
            Trusted By
          </p>
          <div className="flex flex-wrap items-center gap-4 md:gap-8">
            <LogoPlaceholder label="Bank / Fintech Logo" />
            <LogoPlaceholder label="Exchange / Platform" />
            <LogoPlaceholder label="Jewellery Group" />
            <LogoPlaceholder label="Institutional Client" />
          </div>
        </div>
      </section>

      {/* JOURNEY TIMELINE */}
      <section className="w-full border-b border-slate-200 bg-[#FBF5EE]">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <JourneyTimeline />
        </div>
      </section>

      {/* COMPARE DIGITAL VS PHYSICAL */}
      <section className="w-full border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <CompareSection />
        </div>
      </section>

      {/* BUILD YOUR STACK */}
      <section className="w-full border-b border-slate-200 bg-[#FBF5EE]">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <BuildYourStack />
        </div>
      </section>

      {/* PRODUCTS OVERVIEW (DIGITAL + PHYSICAL CATEGORIES) */}
      <section className="w-full border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <ProductHighlight />
        </div>
      </section>

      {/* VISUAL GALLERY STRIP */}
      <section className="w-full border-b border-amber-100 bg-amber-50/70">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <VisualGallery />
        </div>
      </section>

      {/* VISIT / APPOINTMENT */}
      <section className="w-full border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <VisitAppointment />
        </div>
      </section>

      {/* EDUCATION + NEWSLETTER */}
      <section className="w-full bg-[#FBF5EE]">
        <div className="mx-auto max-w-7xl space-y-8 px-6 py-12">
          <EducationStrip />
          <Newsletter />
        </div>
      </section>
    </main>
  );
}

/* ---------------- HEADER + LIVE PRICE BAR ---------------- */

function Header() {
  const esilver = METALS.esilver.pricePerGram;
  const gold24 = METALS.gold24.pricePerGram;

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-white/95 backdrop-blur">
      {/* Top live prices bar */}
      <div className="border-b border-emerald-900/20 bg-emerald-900 px-4 text-[11px] text-emerald-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between py-1">
          <span className="font-semibold tracking-[0.18em] uppercase">
            Live Prices
          </span>
          <div className="flex flex-wrap items-center gap-4 md:gap-6">
            <span>
              <span className="font-semibold">E-Silver:</span> AED{' '}
              {esilver.toFixed(2)}/gms
            </span>
            <span>
              <span className="font-semibold">24k Gold:</span> AED{' '}
              {gold24.toFixed(2)}/gms
            </span>
            <span className="text-[10px] text-emerald-200">
              (Sample values for design)
            </span>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="border-b border-slate-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-amber-300 via-amber-400 to-yellow-500" />
            <span className="text-sm font-semibold tracking-wide">
              SAM Precious Metals
            </span>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-slate-700 md:flex">
            <a href="/" className="hover:text-amber-700">
              Home
            </a>
            <a href="#ebullion" className="hover:text-amber-700">
              Sam E-Bullion
            </a>
            <a href="#compare" className="hover:text-amber-700">
              E-Bullion vs Physical
            </a>
            <a href="#products" className="hover:text-amber-700">
              Products
            </a>
            <a href="#visit" className="hover:text-amber-700">
              Visit Us
            </a>

            {/* ⭐ NEW — Replaces "Learn" */}
            <a href="/how-it-works" className="hover:text-amber-700">
              How it works
            </a>
          </nav>

          <div className="flex items-center gap-3 text-sm">
            <button className="text-xs font-medium text-slate-700 hover:text-amber-700">
              Login
            </button>
            <button className="rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-800 hover:border-amber-500 hover:text-amber-700">
              Cart (0)
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ---------------- HERO ---------------- */

function HeroLeft() {
  return (
    <div className="max-w-xl space-y-5">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-700">
        Dubai Refinery • Gold &amp; Silver
      </p>
      <h1 className="text-3xl font-semibold leading-tight md:text-4xl">
        Own gold and silver in the way that feels right for you.
      </h1>
      <p className="text-sm text-slate-700">
        Use Sam E-Bullion to buy small amounts of digital gold and silver, or
        choose physical bars and coins you can hold. Everything is backed by Sam
        Precious Metals.
      </p>

      <div className="flex flex-wrap gap-3">
        <button className="rounded-full bg-amber-700 px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-amber-800">
          Start with digital metals
        </button>
        <button className="rounded-full border border-slate-300 px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-800 hover:border-amber-500 hover:text-amber-700">
          Explore physical products
        </button>
      </div>

      <ul className="mt-3 space-y-1 text-xs text-slate-600">
        <li>• Real gold and silver behind every balance</li>
        <li>• Simple online experience, clear prices</li>
        <li>• Option to turn digital metals into real bars and coins</li>
      </ul>

      <p className="pt-2 text-[11px] text-slate-500">
        Scroll to see how it works ↓
      </p>
    </div>
  );
}

function HeroRight() {
  return (
    <div className="flex flex-1 flex-col gap-4 md:items-end">
      {/* Big visual placeholder */}
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-slate-100 p-4 md:p-5">
        <div className="mb-3 flex items-center justify-between text-[11px] text-slate-500">
          <span>Visual composition</span>
          <span>Hero image</span>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {/* Tall bar stack */}
          <div className="flex h-40 flex-col justify-between rounded-2xl bg-gradient-to-br from-slate-200 to-slate-100 p-3 text-[10px] text-slate-500">
            <span>Placeholder: stack of gold bars</span>
            <span className="self-end rounded-full bg-white/80 px-2 py-1 text-[9px] font-semibold text-amber-700">
              999.9 Fine Gold
            </span>
          </div>
          {/* App UI placeholder */}
          <div className="flex h-40 flex-col justify-between rounded-2xl bg-gradient-to-br from-slate-200 to-slate-50 p-3 text-[10px] text-slate-500">
            <span>Placeholder: E-Bullion app UI</span>
            <div className="space-y-1 text-[9px]">
              <div className="flex justify-between">
                <span>E-Gold balance</span>
                <span className="font-semibold text-amber-700">12.5 g</span>
              </div>
              <div className="flex justify-between">
                <span>E-Silver balance</span>
                <span className="font-semibold text-amber-700">230 g</span>
              </div>
              <div className="mt-2 h-10 rounded-lg bg-white/80" />
            </div>
          </div>
        </div>
      </div>

      {/* Small mini-form to interact */}
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs">
        <p className="font-semibold text-slate-800">Not sure where to start?</p>
        <form className="mt-2 space-y-2">
          <div className="space-y-1">
            <label className="block text-slate-700">I’m interested in</label>
            <select className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800 focus:border-amber-500 focus:outline-none">
              <option>Trying digital gold and silver</option>
              <option>Buying physical bars and coins</option>
              <option>I want to learn the difference</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="block text-slate-700">Rough budget (AED)</label>
            <input
              type="number"
              placeholder="e.g. 1,000"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 focus:border-amber-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="mt-2 w-full rounded-full bg-amber-700 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white hover:bg-amber-800"
          >
            Suggest a simple start
          </button>
        </form>
      </div>
    </div>
  );
}

/* ---------------- DIGITAL vs PHYSICAL CHOICE ---------------- */

function DigitalPhysicalChoice() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-700">
            Start Here
          </p>
          <h2 className="text-lg font-semibold">
            Choose digital metals or physical products.
          </h2>
        </div>
        <p className="max-w-sm text-xs text-slate-600">
          On Sam’s platform you can keep your gold and silver as{' '}
          <span className="font-semibold">digital balances</span> or as{' '}
          <span className="font-semibold">real bars and coins</span>. This
          section explains both options in a very simple way.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Digital card */}
        <article className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-5 text-xs">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-700">
            Digital metals
          </p>
          <h3 className="text-sm font-semibold text-slate-900">
            E-Gold &amp; E-Silver in your online wallet.
          </h3>
          <p className="text-slate-600">
            You buy gold and silver in grams, and see them as numbers in your
            account. The metal is stored safely in Sam’s vaults.
          </p>

          <div className="mt-2 h-24 rounded-xl bg-slate-100 p-3 text-[11px] text-slate-500">
            Placeholder: app screen with E-Gold &amp; E-Silver balances.
          </div>

          <ul className="mt-2 space-y-1 text-slate-700">
            <li>• Start with small amounts</li>
            <li>• Buy and sell online in a few clicks</li>
            <li>• Backed by real gold and silver at Sam</li>
          </ul>

          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href="#ebullion"
              className="rounded-full border border-slate-300 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-800 hover:border-amber-500 hover:text-amber-700"
            >
              Learn about E-Bullion
            </a>
            <a
              href="#ebullion"
              className="text-[11px] font-semibold text-amber-700 hover:underline"
            >
              Go to digital metals →
            </a>
          </div>
        </article>

        {/* Physical card */}
        <article className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-5 text-xs">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-700">
            Physical products
          </p>
          <h3 className="text-sm font-semibold text-slate-900">
            Gold &amp; silver bars and coins you can hold.
          </h3>
          <p className="text-slate-600">
            If you like the feel of real metal, choose from bars and coins in
            different sizes and designs.
          </p>

          <div className="mt-2 h-24 rounded-xl bg-slate-100 p-3 text-[11px] text-slate-500">
            Placeholder: gold &amp; silver bars and coins.
          </div>

          <ul className="mt-2 space-y-1 text-slate-700">
            <li>• Gold minted bars &amp; cast bars</li>
            <li>• Silver minted bars &amp; cast bars</li>
            <li>• Gold coins &amp; silver coins</li>
          </ul>

          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href="#products"
              className="rounded-full border border-slate-300 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-800 hover:border-amber-500 hover:text-amber-700"
            >
              View all physical products
            </a>
          </div>
        </article>
      </div>
    </div>
  );
}

/* ---------------- SAM E-BULLION SECTION ---------------- */

function EbullionSection() {
  return (
    <div id="ebullion" className="space-y-10">
      {/* Top: text + calculator side by side */}
      <div className="grid gap-8 md:grid-cols-[1.3fr,1.1fr] md:items-start">
        {/* LEFT: TEXT CONTENT */}
        <div className="space-y-4 text-xs">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-amber-700">
            Sam E-Bullion
          </p>
          <h2 className="text-xl font-semibold text-slate-900">
            Buy digital precious metals in any amount.
          </h2>
          <p className="text-sm text-slate-700">
            You don’t need a large budget to begin. With Sam E-Bullion you can
            buy small amounts of gold and silver online. Every gram is backed by
            real metal stored safely by Sam Precious Metals.
          </p>

          {/* What is Sam E-Bullion */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-slate-900">
              What is Sam E-Bullion?
            </h3>
            <p className="text-xs text-slate-700">
              Sam E-Bullion is an easy-to-use digital platform from Sam Precious
              Metals. It lets you buy gold and silver online with just a few
              taps. You can start with a small amount, watch your grams grow,
              and later swap your digital metals for Sam’s physical bars, coins,
              or jewellery if you wish.
            </p>
          </div>

          {/* 3 STEPS */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-slate-900">
              Start in 3 simple steps
            </h3>
            <ol className="space-y-1 text-slate-700">
              <li>1. Sign up or log in</li>
              <li>2. Decide how much you want to invest</li>
              <li>3. Tap to buy E-Gold or E-Silver</li>
            </ol>
          </div>

          <button className="mt-2 inline-flex items-center justify-center rounded-full bg-amber-700 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white hover:bg-amber-800">
            Start with E-Bullion
          </button>
        </div>

        {/* RIGHT: CALCULATOR WIDGET */}
        <LivePriceCalculatorCard />
      </div>

      {/* Why invest + What makes special */}
      <div className="space-y-8">
        {/* WHY INVEST */}
        <div className="space-y-3">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <h3 className="text-sm font-semibold text-slate-900">
              Why invest in E-Bullion?
            </h3>
            <p className="text-[11px] text-slate-600">
              Enjoy the benefits of gold and silver without worrying about
              storage or large upfront costs.
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <WhyInvestCard
              title="Simple digital ownership"
              text="See your grams of gold and silver in a clear online wallet. No need to handle or store the metal yourself."
            />
            <WhyInvestCard
              title="Start with small amounts"
              text="Invest the amount that feels comfortable for you. You can add more whenever you like."
            />
            <WhyInvestCard
              title="Turn digital into physical"
              text="Later, you can swap your E-Bullion for Sam’s gold and silver pendants, coins, or bars."
            />
          </div>
        </div>

        {/* WHAT MAKES SPECIAL */}
        <div className="space-y-3">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <h3 className="text-sm font-semibold text-slate-900">
              What makes Sam E-Bullion special?
            </h3>
            <p className="text-[11px] text-slate-600">
              Built by a real refinery with strong security and clear standards.
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-4">
            <SpecialCard
              title="Regulated & clear"
              text="Your gold and silver are recorded and traceable, following strong rules and checks in the UAE."
            />
            <SpecialCard
              title="High-purity metals"
              text="You own gold and silver that follow the quality standards of Sam Precious Metals."
            />
            <SpecialCard
              title="Secure like a bank"
              text="The platform uses bank-level protection so every action in your account is monitored and kept safe."
            />
            <SpecialCard
              title="No storage worries"
              text="Your metals are kept in professional, insured vaults run by trusted custodians, not at home in a drawer."
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function LivePriceCalculatorCard() {
  const [active, setActive] = useState<MetalKey>('esilver');
  const [amount, setAmount] = useState<number>(500);

  const metal = METALS[active];
  const grams =
    metal.pricePerGram > 0 && amount > 0 ? amount / metal.pricePerGram : 0;

  const quickAmounts = [500, 1000, 2000, 5000];

  return (
    <div className="flex justify-center md:justify-end">
      <article className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-md md:p-8">
        {/* Tabs */}
        <div className="mb-4 flex items-center justify-between text-sm text-slate-600">
          <button
            type="button"
            onClick={() => setActive('esilver')}
            className={`flex-1 border-b-2 pb-2 text-center ${
              active === 'esilver'
                ? 'border-emerald-700 font-semibold text-emerald-800'
                : 'border-transparent hover:text-emerald-700'
            }`}
          >
            E-Silver
          </button>
          <button
            type="button"
            onClick={() => setActive('gold24')}
            className={`flex-1 border-b-2 pb-2 text-center ${
              active === 'gold24'
                ? 'border-emerald-700 font-semibold text-emerald-800'
                : 'border-transparent hover:text-emerald-700'
            }`}
          >
            24k Gold
          </button>
        </div>

        {/* Live price */}
        <div className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-slate-500">
            Current live price (example)
          </p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            AED {metal.pricePerGram.toFixed(2)}/gms
          </p>
          <p className="mt-1 text-[11px] text-slate-500">
            Later, this can connect to your real live price feed.
          </p>
        </div>

        {/* Calculator row */}
        <div className="mt-6 flex flex-col items-center gap-3 text-xs md:flex-row md:justify-center">
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-slate-300 px-3 py-2 text-[11px] text-slate-600">
              AED
            </span>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value) || 0)}
              className="w-24 rounded-lg border border-slate-300 px-3 py-2 text-right text-xs text-slate-800 focus:border-emerald-600 focus:outline-none"
            />
          </div>
          <span className="text-sm font-semibold text-slate-600">=</span>
          <div className="flex items-center gap-2">
            <input
              readOnly
              value={grams ? grams.toFixed(4) : '0.0000'}
              className="w-28 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-right text-xs text-slate-800"
            />
            <span className="rounded-full border border-slate-300 px-3 py-2 text-[11px] text-slate-600">
              gms
            </span>
          </div>
        </div>

        {/* Quick amount buttons */}
        <div className="mt-5 flex flex-wrap justify-center gap-2 text-[11px]">
          {quickAmounts.map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setAmount(val)}
              className="rounded-full border border-slate-300 bg-slate-50 px-3 py-1.5 text-slate-700 hover:border-emerald-600 hover:text-emerald-700"
            >
              AED {val.toLocaleString()}
            </button>
          ))}
        </div>

        {/* CTA */}
        <button
          type="button"
          className="mt-6 w-full rounded-full bg-emerald-800 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-emerald-900"
        >
          Buy now
        </button>
      </article>
    </div>
  );
}

function WhyInvestCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 text-xs">
      <h4 className="text-sm font-semibold text-slate-900">{title}</h4>
      <p className="mt-1 text-slate-600">{text}</p>
    </div>
  );
}

function SpecialCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 text-xs">
      <h4 className="text-sm font-semibold text-slate-900">{title}</h4>
      <p className="mt-1 text-slate-600">{text}</p>
    </div>
  );
}

/* ---------------- TRUSTED BY LOGO PLACEHOLDER ---------------- */

function LogoPlaceholder({ label }: { label: string }) {
  return (
    <div className="flex h-10 items-center justify-center rounded-xl border border-amber-100 bg-white px-4 text-[11px] text-slate-500">
      {label}
    </div>
  );
}

/* ---------------- JOURNEY TIMELINE ---------------- */

function JourneyTimeline() {
  const steps = [
    {
      title: '1. Learn the options',
      text: 'First, see the difference between digital E-Bullion and physical gold and silver.',
    },
    {
      title: '2. Choose your mix',
      text: 'Decide how much you want to keep as digital grams and how much as real bars and coins.',
    },
    {
      title: '3. Add over time',
      text: 'Keep adding a little when you can and review your plan as life changes.',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-700">
            Your Gold Journey
          </p>
          <h2 className="text-lg font-semibold">
            A clear path from curious to confident.
          </h2>
        </div>
        <p className="text-xs text-slate-600">
          This timeline shows the simple story your homepage tells as people
          scroll.
        </p>
      </div>

      <div className="relative mt-4 grid gap-6 md:grid-cols-3">
        <div className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px bg-slate-300 md:block" />
        {steps.map((step, index) => (
          <div key={step.title} className="relative space-y-2">
            <div className="flex items-center gap-2">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm">
                <span className="text-xs font-semibold text-amber-700">
                  {index + 1}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-slate-900">
                {step.title}
              </h3>
            </div>
            <p className="pl-12 text-xs text-slate-600">{step.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- COMPARE DIGITAL VS PHYSICAL ---------------- */

function CompareSection() {
  const [tab, setTab] = useState<CompareTab>('overview');

  return (
    <div id="compare" className="space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-700">
            Simple Comparison
          </p>
          <h2 className="text-lg font-semibold">
            Digital E-Bullion vs physical bars &amp; coins.
          </h2>
        </div>
        <p className="text-xs text-slate-600">
          Use this area to answer a very common question in a friendly way:
          “Which type is better for me?”
        </p>
      </div>

      {/* Tabs */}
      <div className="inline-flex rounded-full border border-slate-200 bg-slate-50 p-1 text-[11px]">
        <CompareTabButton
          label="Overview"
          active={tab === 'overview'}
          onClick={() => setTab('overview')}
        />
        <CompareTabButton
          label="Costs"
          active={tab === 'costs'}
          onClick={() => setTab('costs')}
        />
        <CompareTabButton
          label="Who it suits"
          active={tab === 'who'}
          onClick={() => setTab('who')}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <CompareCard variant="digital" tab={tab} />
        <CompareCard variant="physical" tab={tab} />
      </div>
    </div>
  );
}

type CompareTabButtonProps = {
  label: string;
  active: boolean;
  onClick: () => void;
};

function CompareTabButton({ label, active, onClick }: CompareTabButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-3 py-1 ${
        active
          ? 'bg-white text-amber-800 shadow-sm'
          : 'text-slate-600 hover:text-amber-700'
      }`}
    >
      {label}
    </button>
  );
}

function CompareCard({
  variant,
  tab,
}: {
  variant: 'digital' | 'physical';
  tab: CompareTab;
}) {
  const isDigital = variant === 'digital';

  const title = isDigital ? 'E-Bullion (digital)' : 'Physical bars & coins';

  const subtitle =
    tab === 'overview'
      ? isDigital
        ? 'Gold and silver you see as numbers in your account. The metal sits safely in Sam’s vaults.'
        : 'Real metal you can touch and store yourself or in a safe place.'
      : tab === 'costs'
      ? isDigital
        ? 'Low entry amounts and clear online fees. No home storage or insurance needed.'
        : 'You pay once for the bar or coin and may also pay for delivery or safe storage.'
      : isDigital
      ? 'Good for people who like simple apps, small regular investments, and easy selling.'
      : 'Good for people who love holding metal in their hand and keeping it for many years.';

  const bullets =
    tab === 'overview'
      ? isDigital
        ? [
            'Easy to buy and sell online',
            'Backed by Sam’s real bullion',
            'Great for starting small',
          ]
        : [
            'You can gift or display it',
            'Feels real and tangible',
            'You decide where to store it',
          ]
      : tab === 'costs'
      ? isDigital
        ? [
            'Start with a small amount',
            'No home storage costs',
            'See all charges clearly in the app',
          ]
        : [
            'One-time purchase price',
            'Possible delivery or vault fees',
            'May need home insurance if stored at home',
          ]
      : isDigital
      ? [
          'New investors',
          'People who like using their phone',
          'Anyone who prefers not to store metal at home',
        ]
      : [
          'Long-term savers',
          'Collectors and gift givers',
          'People who like to hold what they own',
        ];

  return (
    <article className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-4 md:p-5 text-xs">
      <div className="mb-1 h-32 rounded-2xl bg-slate-200/70 p-3 text-[11px] text-slate-500">
        {isDigital
          ? 'Placeholder: screenshot of E-Bullion app screen'
          : 'Placeholder: close-up of gold bars and coins'}
      </div>
      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
        <p className="text-slate-600">{subtitle}</p>
        <ul className="mt-2 space-y-1 text-slate-700">
          {bullets.map((b) => (
            <li key={b}>• {b}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/* ---------------- BUILD YOUR STACK ---------------- */

function BuildYourStack() {
  const [goal, setGoal] = useState<Goal>(null);

  const suggestion =
    goal === 'preserve'
      ? {
          title: 'Keep your savings safe',
          text: 'You might choose more gold bars for stability and some E-Gold and E-Silver for flexibility.',
        }
      : goal === 'kids'
      ? {
          title: 'Save for children or future plans',
          text: 'Add small amounts of E-Bullion each month and sometimes turn them into bars or coins for special moments.',
        }
      : goal === 'gifts'
      ? {
          title: 'Gifts and special occasions',
          text: 'Focus on beautiful coins and bars, and keep a small E-Bullion balance for easy top-ups.',
        }
      : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-700">
            Your Mix
          </p>
          <h2 className="text-lg font-semibold">
            Build a gold &amp; silver plan that fits you.
          </h2>
        </div>
        <p className="text-xs text-slate-600">
          This section is like a friendly helper: choose your goal on the left
          and see a simple idea on the right.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-[1.2fr,1.8fr]">
        {/* Inputs */}
        <div className="rounded-3xl border border-slate-200 bg-white p-5 text-xs">
          <p className="font-semibold text-slate-800">
            What are you mainly thinking about?
          </p>
          <div className="mt-3 space-y-3">
            <div className="space-y-1">
              <div className="grid gap-2">
                <GoalChip
                  label="Protect my savings"
                  active={goal === 'preserve'}
                  onClick={() => setGoal('preserve')}
                />
                <GoalChip
                  label="Save for kids / future"
                  active={goal === 'kids'}
                  onClick={() => setGoal('kids')}
                />
                <GoalChip
                  label="Gifts and special pieces"
                  active={goal === 'gifts'}
                  onClick={() => setGoal('gifts')}
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="block font-medium text-slate-700">
                How long are you thinking to keep it?
              </label>
              <select className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800 focus:border-amber-500 focus:outline-none">
                <option>1–3 years</option>
                <option>3–5 years</option>
                <option>More than 5 years</option>
              </select>
            </div>
          </div>
        </div>

        {/* Suggestion placeholder */}
        <div className="rounded-3xl border border-amber-200 bg-amber-50 p-5 text-xs">
          <p className="font-semibold text-slate-900">
            Example starting mix (illustration)
          </p>
          {suggestion ? (
            <div className="mt-3 space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-700">
                {suggestion.title}
              </p>
              <p className="text-slate-700">{suggestion.text}</p>
              <div className="mt-3 grid gap-3 md:grid-cols-3">
                <div className="rounded-xl bg-white p-3 text-[11px] text-slate-700">
                  <p className="font-semibold">E-Bullion</p>
                  <p className="text-slate-500">
                    For small, regular amounts that are easy to manage online.
                  </p>
                </div>
                <div className="rounded-xl bg-white p-3 text-[11px] text-slate-700">
                  <p className="font-semibold">Gold bars</p>
                  <p className="text-slate-500">
                    A solid base in a few bar sizes you are comfortable with.
                  </p>
                </div>
                <div className="rounded-xl bg-white p-3 text-[11px] text-slate-700">
                  <p className="font-semibold">Silver</p>
                  <p className="text-slate-500">
                    Optional extra for those who like owning more pieces for the
                    same amount of money.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <p className="mt-3 text-slate-700">
              Choose a goal on the left to see a simple example mix. It’s just
              an idea, not advice.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

type GoalChipProps = {
  label: string;
  active: boolean;
  onClick: () => void;
};

function GoalChip({ label, active, onClick }: GoalChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3 py-1 text-left text-[11px] ${
        active
          ? 'border-amber-500 bg-amber-50 text-amber-800'
          : 'border-slate-300 bg-white text-slate-700 hover:border-amber-300'
      }`}
    >
      {label}
    </button>
  );
}

/* ---------------- PRODUCTS OVERVIEW ---------------- */

function ProductHighlight() {
  return (
    <div id="products" className="space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-700">
            All Ways to Buy
          </p>
          <h2 className="text-lg font-semibold">
            See all digital and physical products in one view.
          </h2>
        </div>
        <p className="max-w-sm text-xs text-slate-600">
          This is a clean overview: first the digital options, then every
          physical category. Very easy to turn into cards in Figma.
        </p>
      </div>

      {/* Digital metals row */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-900">
          Digital metals (E-Bullion)
        </h3>
        <div className="grid gap-4 md:grid-cols-2">
          <DigitalMetalCard
            name="E-Gold"
            description="Digital gold balance in grams, backed by real gold at the refinery."
          />
          <DigitalMetalCard
            name="E-Silver"
            description="Digital silver balance in grams, backed by real silver holdings."
          />
        </div>
      </div>

      {/* Physical categories grid */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-900">
          Physical products (bars &amp; coins)
        </h3>
        <div className="grid gap-4 md:grid-cols-3">
          <PhysicalCategoryCard
            title="Gold minted bars"
            subtitle="Refined bars with a clean, polished finish."
            placeholder="Gold minted bar image"
          />
          <PhysicalCategoryCard
            title="Silver minted bars"
            subtitle="Shiny silver bars in popular weights."
            placeholder="Silver minted bar image"
          />
          <PhysicalCategoryCard
            title="Gold cast bars"
            subtitle="Traditional cast bars with a classic look."
            placeholder="Gold cast bar image"
          />
          <PhysicalCategoryCard
            title="Silver cast bars"
            subtitle="Solid silver bars with a strong, industrial feel."
            placeholder="Silver cast bar image"
          />
          <PhysicalCategoryCard
            title="Gold coins"
            subtitle="Gold coins for saving, gifting, or collecting."
            placeholder="Gold coins image"
          />
          <PhysicalCategoryCard
            title="Silver coins"
            subtitle="Silver coins in different designs and sizes."
            placeholder="Silver coins image"
          />
        </div>
      </div>
    </div>
  );
}

function DigitalMetalCard({
  name,
  description,
}: {
  name: string;
  description: string;
}) {
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
      <div className="mb-2 h-20 rounded-lg bg-slate-200/70 p-2 text-[10px] text-slate-500">
        Placeholder: {name} wallet tile / balance visual
      </div>
      <h4 className="text-sm font-semibold text-slate-900">{name}</h4>
      <p className="mt-1 text-slate-600">{description}</p>
      <p className="mt-2 text-[11px] text-slate-500">
        You can sell or convert this balance whenever the platform allows.
      </p>
      <button className="mt-3 self-start rounded-full border border-slate-300 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-800 hover:border-amber-500 hover:text-amber-700">
        View {name} details
      </button>
    </article>
  );
}

function PhysicalCategoryCard({
  title,
  subtitle,
  placeholder,
}: {
  title: string;
  subtitle: string;
  placeholder: string;
}) {
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
      <div className="mb-2 h-24 rounded-xl bg-slate-200/70 p-2 text-[10px] text-slate-500">
        {placeholder}
      </div>
      <h4 className="text-sm font-semibold text-slate-900">{title}</h4>
      <p className="mt-1 text-slate-600">{subtitle}</p>
      <ul className="mt-2 space-y-1 text-[11px] text-slate-600">
        <li>• High-purity metal</li>
        <li>• Different weights and designs</li>
        <li>• Suitable for saving and gifting</li>
      </ul>
      <button className="mt-3 self-start rounded-full border border-slate-300 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-800 hover:border-amber-500 hover:text-amber-700">
        View {title.toLowerCase()}
      </button>
    </article>
  );
}

/* ---------------- VISUAL GALLERY ---------------- */

function VisualGallery() {
  const items = [
    'Refinery / production shot',
    'Pouring molten gold',
    'Stacked gold bars',
    'Silver bars & coins',
    'Gold bar close-up',
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-700">
            Visual Story
          </p>
          <h2 className="text-lg font-semibold">
            A quick look inside Sam Precious Metals.
          </h2>
        </div>
        <p className="text-xs text-slate-600">
          In Figma, this becomes a smooth horizontal strip of real photos from
          the refinery and showroom.
        </p>
      </div>

      <div className="-mx-4 overflow-x-auto pb-2">
        <div className="flex gap-4 px-4">
          {items.map((label) => (
            <div
              key={label}
              className="flex h-40 w-40 flex-col justify-between rounded-3xl bg-white p-3 text-[10px] text-slate-500 md:h-48 md:w-48"
            >
              <div className="h-full rounded-2xl bg-slate-200/70 p-2">
                Image placeholder
              </div>
              <span className="mt-2 text-[10px] text-slate-600">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- VISIT / APPOINTMENT ---------------- */

function VisitAppointment() {
  return (
    <div
      id="visit"
      className="grid gap-6 rounded-3xl bg-slate-50 p-6 md:grid-cols-[1.1fr,1.4fr] md:p-8"
    >
      <div className="space-y-3 text-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-700">
          Visit &amp; Chat
        </p>
        <h2 className="text-lg font-semibold">
          Visit our showroom or speak to a friendly expert.
        </h2>
        <p className="text-sm text-slate-600">
          Ask any question about E-Bullion, gold bars, silver coins or how to
          get started. Our team will guide you step by step.
        </p>
        <ul className="space-y-1 text-xs text-slate-600">
          <li>• Dubai-based refinery and showroom</li>
          <li>• One-to-one conversations, no pressure</li>
          <li>• Help for both individuals and businesses</li>
        </ul>

        <div className="mt-3 h-32 rounded-2xl border border-slate-200 bg-white p-3 text-[11px] text-slate-500">
          Map / location visual placeholder
        </div>
      </div>

      {/* Form */}
      <form className="rounded-2xl border border-slate-200 bg-white p-5 text-xs">
        <div className="grid gap-3 md:grid-cols-2">
          <div className="space-y-1">
            <label className="block font-medium text-slate-700">
              Full name
            </label>
            <input
              type="text"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 focus:border-amber-500 focus:outline-none"
            />
          </div>
          <div className="space-y-1">
            <label className="block font-medium text-slate-700">Email</label>
            <input
              type="email"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 focus:border-amber-500 focus:outline-none"
            />
          </div>
          <div className="space-y-1">
            <label className="block font-medium text-slate-700">Phone</label>
            <input
              type="tel"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 focus:border-amber-500 focus:outline-none"
            />
          </div>
          <div className="space-y-1">
            <label className="block font-medium text-slate-700">I prefer</label>
            <select className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800 focus:border-amber-500 focus:outline-none">
              <option>Visit showroom</option>
              <option>Video call</option>
              <option>Phone call</option>
            </select>
          </div>
        </div>

        <div className="mt-3 space-y-1">
          <label className="block font-medium text-slate-700">
            What would you like to talk about?
          </label>
          <textarea
            rows={3}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 focus:border-amber-500 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="mt-4 w-full rounded-full bg-amber-700 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-amber-800"
        >
          Request a time
        </button>
      </form>
    </div>
  );
}

/* ---------------- EDUCATION STRIP ---------------- */

function EducationStrip() {
  const items = [
    {
      title: 'New to E-Bullion?',
      text: 'A simple guide that explains digital gold and silver in everyday language.',
    },
    {
      title: 'Delivery & storage',
      text: 'How delivery works, and how your metals are stored and kept safe.',
    },
    {
      title: 'About the refinery',
      text: 'Who Sam Precious Metals is and why many partners trust this refinery.',
    },
  ];

  return (
    <div
      id="learn"
      className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-5 text-xs md:grid-cols-3"
    >
      {items.map((item) => (
        <div key={item.title} className="space-y-2">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-700">
            {item.title}
          </h3>
          <p className="text-slate-600">{item.text}</p>
          <button className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-800 hover:text-amber-700">
            Read more →
          </button>
        </div>
      ))}
    </div>
  );
}

/* ---------------- NEWSLETTER ---------------- */

function Newsletter() {
  return (
    <div className="grid gap-6 rounded-3xl bg-amber-50 p-6 text-xs md:grid-cols-[1.5fr,1.2fr] md:p-8">
      <div className="space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-amber-700">
          Market Tips
        </p>
        <h2 className="text-lg font-semibold text-slate-900">
          Gentle updates, no heavy jargon.
        </h2>
        <p className="text-slate-700">
          Get occasional emails with clear explanations of what is happening in
          gold and silver, plus new products from Sam.
        </p>

        <form className="mt-3 space-y-3">
          <div className="flex flex-col gap-3 md:flex-row">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 rounded-lg border border-amber-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-amber-500 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-amber-700 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-amber-800"
            >
              Get updates
            </button>
          </div>
          <div className="flex flex-wrap gap-3 text-[11px] text-slate-700">
            <label className="inline-flex items-center gap-1">
              <input type="checkbox" className="h-3 w-3" /> E-Bullion tips
            </label>
            <label className="inline-flex items-center gap-1">
              <input type="checkbox" className="h-3 w-3" /> Physical products
            </label>
          </div>
        </form>
      </div>

      <div className="rounded-2xl border border-amber-200 bg-white p-4 text-[11px] text-slate-500">
        <p className="mb-2 font-semibold text-slate-800">
          Placeholder: simple gold price line chart
        </p>
        <div className="h-32 rounded-lg bg-amber-50" />
        <p className="mt-2 text-[10px] text-slate-500">
          In Figma, you can draw a soft, smooth line showing how gold and silver
          can move over time.
        </p>
      </div>
    </div>
  );
}
