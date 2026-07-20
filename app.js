const { motion } = Motion;
const reveal = (delay) => ({
  initial: { filter: "blur(10px)", opacity: 0, y: 20 },
  animate: { filter: "blur(0px)", opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: "easeOut" }
});

const Navbar = () => (
  <nav aria-label="Main navigation" className="fixed left-0 right-0 top-4 z-50 flex items-center justify-between px-8 lg:px-16">
    <a href="#home" aria-label="Astra home" className="liquid-glass glass-interactive flex h-12 w-12 items-center justify-center rounded-full font-heading text-3xl italic text-white">a</a>
    <div className="liquid-glass hidden items-center rounded-full px-1.5 py-1.5 md:flex">
      {["Home", "Voyages", "Worlds", "Innovation", "Plan Launch"].map((label) =>
        <a key={label} href={label === "Innovation" ? "#capabilities" : "#home"} className="relative z-10 px-3 py-2 font-body text-sm font-medium text-white/90 hover:text-white">{label}</a>
      )}
      <a href="#capabilities" className="relative z-10 ml-1 flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-4 py-2 font-body text-sm font-medium text-black">Claim a Spot <ArrowUpRight className="h-4 w-4" /></a>
    </div>
    <div aria-hidden="true" className="h-12 w-12" />
  </nav>
);
window.Navbar = Navbar;

const StatCard = ({ icon, value, label }) => (
  <div className="hero-card liquid-glass flex w-[220px] flex-col rounded-[1.25rem] p-5 text-left">
    {icon}
    <div className="mt-5 font-heading text-4xl italic leading-none tracking-[-1px] text-white">{value}</div>
    <div className="mt-2 font-body text-xs font-light text-white">{label}</div>
  </div>
);
window.StatCard = StatCard;

const Hero = () => (
  <section id="home" className="relative flex min-h-screen overflow-hidden bg-black md:h-screen">
    <FadingVideo src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4"
      className="absolute left-1/2 top-0 z-0 -translate-x-1/2 object-cover object-top" style={{ width: "120%", height: "120%" }} />
    <Navbar />
    <div className="relative z-10 flex min-h-screen w-full flex-col">
      <main className="flex flex-1 flex-col items-center justify-center px-4 pt-24 text-center">
        <motion.div {...reveal(0.4)} className="liquid-glass flex max-w-[92vw] items-center gap-2 rounded-full py-1 pl-1">
          <span className="rounded-full bg-white px-3 py-1 font-body text-xs font-semibold text-black">New</span>
          <span className="pr-3 font-body text-xs text-white/90 sm:text-sm">Maiden Crewed Voyage to Mars Arrives 2026</span>
        </motion.div>
        <BlurText text="Venture Past Our Sky Across the Universe" className="hero-headline mt-6 max-w-2xl justify-center font-heading text-5xl italic leading-[0.8] tracking-[-3px] text-white md:text-7xl md:tracking-[-4px] lg:text-[5.5rem]" />
        <motion.p {...reveal(0.8)} className="mt-4 max-w-2xl font-body text-sm font-light leading-tight text-white md:text-base">
          Discover the universe in ways once unimaginable. Our pioneering vessels and breakthrough engineering bring deep-space exploration within reach—secure and extraordinary.
        </motion.p>
        <motion.div {...reveal(1.1)} className="mt-6 flex items-center gap-6">
          <a href="#capabilities" className="liquid-glass-strong glass-interactive relative z-10 flex items-center gap-2 rounded-full px-5 py-2.5 font-body text-sm font-medium text-white">Start Your Voyage <ArrowUpRight className="h-5 w-5" /></a>
          <a href="#capabilities" className="flex items-center gap-2 font-body text-sm font-medium text-white">View Liftoff <Play className="h-4 w-4" /></a>
        </motion.div>
        <motion.div {...reveal(1.3)} className="hero-stats mt-8 flex items-stretch gap-4">
          <StatCard icon={<ClockIcon />} value="34.5 Min" label="Average Videos Watch Time" />
          <StatCard icon={<GlobeIcon />} value="2.8B+" label="Users Across the Globe" />
        </motion.div>
      </main>
      <motion.div {...reveal(1.4)} className="partners flex flex-col items-center gap-4 px-4 pb-8">
        <div className="liquid-glass rounded-full px-3.5 py-1 text-center font-body text-xs font-medium text-white">Collaborating with top aerospace pioneers globally</div>
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-1 font-heading text-2xl italic tracking-tight text-white md:gap-16 md:text-3xl">
          {["Aeon", "Vela", "Apex", "Orbit", "Zeno"].map((name) => <span key={name}>{name}</span>)}
        </div>
      </motion.div>
    </div>
  </section>
);
window.Hero = Hero;

const CAPABILITIES = [
  { title: "AI Scenery", body: "AI analyzes your product to create indistinguishable natural environments — from Icelandic cliffs to misty forests.", tags: ["Natural Context", "Photo Realism", "Infinite Settings", "Eco-Vibe"], path: "M5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21H5Zm1-4h12l-3.75-5-3 4L9 13l-3 4Z" },
  { title: "Batch Production", body: "Style your entire product line in minutes. Create a unified visual identity for catalogues and social media without weeks of retouching.", tags: ["Scale Fast", "Visual Consistency", "Time Saver", "Ready to Post"], path: "M4 6.47 5.76 10H20v8H4V6.47M22 4h-4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.89-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4Z" },
  { title: "Smart Lighting", body: "Automatic lighting and material adjustment. Achieve flawless integration with realistic shadows and sunlight.", tags: ["Ray Tracing", "Physical Shadows", "Studio Quality", "Sunlight Sync"], path: "M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1Zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7Z" }
];

const CapabilityCard = ({ item, index }) => (
  <motion.article {...reveal(0.2 + index * 0.15)} className="liquid-glass flex min-h-[360px] flex-col rounded-[1.25rem] p-6">
    <div className="flex items-start justify-between gap-4">
      <div className="liquid-glass flex h-11 w-11 shrink-0 items-center justify-center rounded-[0.75rem]"><MaterialIcon path={item.path} /></div>
      <div className="flex max-w-[70%] flex-wrap justify-end gap-1.5">
        {item.tags.map((tag) => <span key={tag} className="liquid-glass whitespace-nowrap rounded-full px-3 py-1 font-body text-[11px] text-white/90">{tag}</span>)}
      </div>
    </div>
    <div className="flex-1" />
    <div className="mt-6">
      <h3 className="font-heading text-3xl italic leading-none tracking-[-1px] text-white md:text-4xl">{item.title}</h3>
      <p className="mt-3 max-w-[32ch] font-body text-sm font-light leading-snug text-white/90">{item.body}</p>
    </div>
  </motion.article>
);
window.CapabilityCard = CapabilityCard;

const Capabilities = () => (
  <section id="capabilities" className="relative min-h-screen overflow-hidden bg-black">
    <FadingVideo src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_094631_d30ab262-45ee-4b7d-99f3-5d5848c8ef13.mp4"
      className="absolute inset-0 z-0 h-full w-full object-cover" />
    <div className="relative z-10 flex min-h-screen flex-col px-8 pb-10 pt-24 md:px-16 lg:px-20">
      <motion.header {...reveal(0.1)} className="mb-auto">
        <p className="mb-6 font-body text-sm text-white/80">// Capabilities</p>
        <h2 className="font-heading text-6xl italic leading-[0.9] tracking-[-3px] text-white md:text-7xl lg:text-[6rem]">Production<br />evolved</h2>
      </motion.header>
      <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
        {CAPABILITIES.map((item, index) => <CapabilityCard key={item.title} item={item} index={index} />)}
      </div>
    </div>
  </section>
);
window.Capabilities = Capabilities;

const App = () => <><Hero /><Capabilities /></>;
window.App = App;
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
