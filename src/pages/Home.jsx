import { useState } from 'react';
import { Link } from 'react-router-dom';

const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=team.error.hoodly';

const APP_SCREENS = [
  {
    id: 'member-dashboard',
    title: 'Member Dashboard',
    subtitle: 'Post needs, access Tatkal help & browse society services.',
    image: '/screenshots/member-dashboard.jpg',
    tag: 'For Residents',
  },
  {
    id: 'tatkal-services',
    title: 'Tatkal Services',
    subtitle: 'Find available verified workers nearby with instant call & WhatsApp.',
    image: '/screenshots/tatkal-services.jpg',
    tag: 'Instant Help',
  },
  {
    id: 'post-need',
    title: 'Post Your Need',
    subtitle: 'Select category, pin GPS location & describe your requirement.',
    image: '/screenshots/post-need.jpg',
    tag: 'GPS Enabled',
  },
  {
    id: 'provider-dashboard',
    title: 'Provider Dashboard',
    subtitle: 'Toggle Tatkal availability & manage time slots in one tap.',
    image: '/screenshots/provider-dashboard.jpg',
    tag: 'For Providers',
  },
  {
    id: 'provider-jobs',
    title: 'Live Nearby Jobs',
    subtitle: 'View nearby resident requests with distance & direct contact.',
    image: '/screenshots/provider-jobs.jpg',
    tag: 'Real-Time Leads',
  },
  {
    id: 'upload-template',
    title: 'Work Templates',
    subtitle: 'Showcase your past work photos to build trust with residents.',
    image: '/screenshots/upload-template.jpg',
    tag: 'Portfolio',
  },
  {
    id: 'language',
    title: 'Bilingual Experience',
    subtitle: 'Use HOODLY comfortably in English or हिन्दी (Hindi).',
    image: '/screenshots/language.jpg',
    tag: 'English & हिन्दी',
  },
  {
    id: 'access-type',
    title: 'Dual Access Role',
    subtitle: 'Join as a Society Member or a Service Provider effortlessly.',
    image: '/screenshots/access-type.jpg',
    tag: 'Simple Onboarding',
  },
  {
    id: 'create-account',
    title: 'Quick Registration',
    subtitle: 'Set up your profile with mobile, address & society details.',
    image: '/screenshots/create-account.jpg',
    tag: 'Fast Setup',
  },
];

function Home() {
  const [activeScreen, setActiveScreen] = useState(APP_SCREENS[0]);

  return (
    <div className="bg-slate-50 text-slate-900 overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-br from-slate-950 via-indigo-950 to-violet-950 text-white overflow-hidden">
        {/* Decorative Glows */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-600/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] bg-violet-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm text-xs font-semibold text-indigo-200">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Available on Google Play • English &amp; हिन्दी
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
                Your Smart{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-cyan-300 to-emerald-300">
                  Society &amp; Local Services
                </span>{' '}
                Companion
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                HOODLY connects gated communities and neighborhoods with verified
                local service providers, instant Tatkal help, My Society community
                updates, and one-tap SOS emergency alerts.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white font-bold text-sm shadow-xl shadow-indigo-500/30 transition-all hover:-translate-y-0.5"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.303 2.303-8.635-8.635z" />
                  </svg>
                  Download HOODLY App
                </a>

                <Link
                  to="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm backdrop-blur-sm transition-all"
                >
                  Contact Support
                </Link>
              </div>

              {/* Trust Metrics */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-lg mx-auto lg:mx-0">
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-white">50+</p>
                  <p className="text-xs text-slate-400 mt-0.5">Service Categories</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400">24/7</p>
                  <p className="text-xs text-slate-400 mt-0.5">Tatkal &amp; SOS Alert</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-cyan-300">2 Roles</p>
                  <p className="text-xs text-slate-400 mt-0.5">Member &amp; Provider</p>
                </div>
              </div>
            </div>

            {/* Right Phone Showcase */}
            <div className="lg:col-span-6 flex justify-center items-center">
              <div className="relative flex items-center justify-center gap-4">
                {/* Left tilted screen */}
                <div className="hidden sm:block w-44 md:w-48 rounded-[2rem] border-4 border-slate-800 bg-slate-900 shadow-2xl overflow-hidden -rotate-6 translate-y-6 opacity-90">
                  <img
                    src="/screenshots/tatkal-services.jpg"
                    alt="Tatkal Services"
                    className="w-full h-auto object-cover"
                  />
                </div>

                {/* Center main screen */}
                <div className="relative z-10 w-56 sm:w-64 rounded-[2.4rem] border-[6px] border-slate-800 bg-slate-900 shadow-[0_25px_70px_-15px_rgba(99,102,241,0.55)] overflow-hidden">
                  <img
                    src="/screenshots/member-dashboard.jpg"
                    alt="HOODLY Member Dashboard"
                    className="w-full h-auto object-cover"
                  />
                </div>

                {/* Right tilted screen */}
                <div className="hidden sm:block w-44 md:w-48 rounded-[2rem] border-4 border-slate-800 bg-slate-900 shadow-2xl overflow-hidden rotate-6 translate-y-6 opacity-90">
                  <img
                    src="/screenshots/provider-dashboard.jpg"
                    alt="Service Provider Dashboard"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DUAL EXPERIENCE: MEMBERS & PROVIDERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
            Built for Everyone in Your Society
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            Two Powerful Experiences, One Seamless App
          </h2>
          <p className="text-slate-600 mt-3 text-sm sm:text-base">
            Whether you are a resident looking for trusted help or a skilled
            professional offering services, HOODLY is designed for you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Society Members Card */}
          <div className="rounded-3xl bg-white border border-slate-200 p-8 shadow-sm hover:shadow-xl transition-shadow">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold mb-5">
              For Society Members
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 mb-3">
              Everything Your Home &amp; Society Needs
            </h3>
            <p className="text-slate-600 text-sm mb-6 leading-relaxed">
              Find electricians, plumbers, doctors, tutors, daily helpers, and
              local shops right around your pincode and colony.
            </p>
            <ul className="space-y-3.5 text-sm text-slate-700">
              {[
                'Get Tatkal Services for urgent, same-day doorstep help',
                'Post Your Need with GPS location & category selection',
                'My Society Community Hub for notices, Lost & Found, Carpool & more',
                'One-Tap SOS Emergency Alert to notify everyone in your Society Code',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs shrink-0">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Providers Card */}
          <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-indigo-950 text-white p-8 shadow-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold mb-5">
              For Service Providers
            </div>
            <h3 className="text-2xl font-extrabold mb-3">
              Grow Your Local Work &amp; Get Direct Leads
            </h3>
            <p className="text-slate-300 text-sm mb-6 leading-relaxed">
              Connect directly with nearby residents looking for your skills — no
              middlemen, instant notifications, and full schedule control.
            </p>
            <ul className="space-y-3.5 text-sm text-slate-200">
              {[
                'Toggle Tatkal Service on/off anytime to accept instant work',
                'View nearby job requests with exact distance, call & WhatsApp',
                'Set your availability time slots & colony preferences',
                'Upload work templates to showcase your experience & quality',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs shrink-0">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* INTERACTIVE APP PREVIEW GALLERY */}
      <section id="app-preview" className="bg-white border-y border-slate-200 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Inside The App
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              Explore Every Screen of HOODLY
            </h2>
            <p className="text-slate-600 mt-3 text-sm sm:text-base">
              Click any feature below to preview the real mobile experience.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Screen Selector List */}
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
              {APP_SCREENS.map((screen) => {
                const selected = activeScreen.id === screen.id;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    onClick={() => setActiveScreen(screen)}
                    className={`text-left p-4 rounded-2xl border transition-all ${
                      selected
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-500/25'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-bold text-sm">{screen.title}</span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          selected
                            ? 'bg-white/20 text-white'
                            : 'bg-indigo-100 text-indigo-700'
                        }`}
                      >
                        {screen.tag}
                      </span>
                    </div>
                    <p
                      className={`text-xs leading-relaxed ${
                        selected ? 'text-indigo-100' : 'text-slate-500'
                      }`}
                    >
                      {screen.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Phone Frame */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="w-64 sm:w-72 rounded-[2.5rem] border-[7px] border-slate-900 bg-slate-900 shadow-2xl overflow-hidden">
                <img
                  src={activeScreen.image}
                  alt={activeScreen.title}
                  className="w-full h-auto object-cover"
                />
              </div>
              <p className="mt-4 text-sm font-bold text-slate-900">
                {activeScreen.title}
              </p>
              <p className="text-xs text-slate-500 text-center max-w-xs mt-1">
                {activeScreen.subtitle}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CORE FEATURES GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
            Why Choose HOODLY
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            Designed for Speed, Safety &amp; Simplicity
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: 'SOS Emergency Alert',
              desc: 'Send an instant loud emergency SOS alert with your name, address, and phone number to everyone in your society.',
              badge: 'Safety First',
              color: 'bg-red-50 text-red-600',
            },
            {
              title: 'Tatkal Instant Help',
              desc: 'Need an electrician, plumber, or mechanic urgently? Find providers marked Available right now in your area.',
              badge: 'Fast Response',
              color: 'bg-emerald-50 text-emerald-600',
            },
            {
              title: 'My Society Community',
              desc: 'Stay connected with RWA Notice Board, Lost & Found, Carpool, Events, and Blood Donation posts.',
              badge: 'Community',
              color: 'bg-indigo-50 text-indigo-600',
            },
            {
              title: 'GPS & Pincode Discovery',
              desc: 'Smart location matching ensures you see relevant service providers and nearby jobs in your colony.',
              badge: 'Hyperlocal',
              color: 'bg-cyan-50 text-cyan-600',
            },
            {
              title: 'English & हिन्दी Support',
              desc: 'Switch seamlessly between English and Hindi so every family member and worker can use the app easily.',
              badge: 'Bilingual',
              color: 'bg-amber-50 text-amber-600',
            },
            {
              title: 'Direct Call & WhatsApp',
              desc: 'No complex middleman delays — call or message verified service providers directly from the app.',
              badge: 'Direct Connect',
              color: 'bg-violet-50 text-violet-600',
            },
          ].map((feat) => (
            <div
              key={feat.title}
              className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <span
                className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 ${feat.color}`}
              >
                {feat.badge}
              </span>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {feat.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL DOWNLOAD CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-700 text-white p-8 sm:p-12 md:p-16 text-center shadow-2xl shadow-indigo-500/25">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
            Ready to Make Your Society Smarter &amp; Safer?
          </h2>
          <p className="text-indigo-100 max-w-2xl mx-auto text-sm sm:text-base mb-8">
            Download HOODLY today from Google Play Store and connect with your
            society members and trusted local service providers in seconds.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-white text-indigo-700 font-extrabold text-sm shadow-lg hover:bg-slate-50 transition-all"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.303 2.303-8.635-8.635z" />
              </svg>
              Get HOODLY on Google Play
            </a>
            <a
              href="mailto:sociolinkhub@gmail.com"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white/15 hover:bg-white/20 border border-white/30 text-white font-bold text-sm transition-all"
            >
              Email: sociolinkhub@gmail.com
            </a>
            <a
              href="tel:+918953404055"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-emerald-500/25 hover:bg-emerald-500/35 border border-emerald-300/40 text-white font-bold text-sm transition-all"
            >
              Call / WhatsApp: +91 8953404055
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
