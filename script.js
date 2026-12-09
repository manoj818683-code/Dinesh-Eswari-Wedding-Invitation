(() => {
  "use strict";

  // RESPONSIVE NOTE: Desktop/Windows and mobile layout rules are kept
  // in separate labelled sections in styles.css. JavaScript behavior
  // is shared across both screen sizes.


  // ============================================================
  // INVITATION DATA — edit the details in this section only.
  // Dates: YYYY-MM-DD | Times: 24-hour HH:MM
  // ============================================================
  const data = {
    pageTitle: "కొండా వారి వివాహ ఆహ్వాన పత్రిక",
    headingTelugu: "కొండా వారి వివాహ ఆహ్వాన పత్రిక",
    welcomeTelugu: "మా జీవితంలో ఒక అందమైన కొత్త అధ్యాయానికి మీ ఆశీస్సులు కావాలి.",
    messageTelugu: "మీ కుటుంబ సమేతంగా విచ్చేసి వధూవరులను ఆశీర్వదించవలసిందిగా మనస్ఫూర్తిగా ఆహ్వానిస్తున్నాము.",
    photo: "assets/temple-reference.jpg",
    musicFile: "assets/wedding-music.mp3",

    // వరుడు — Groom
    groom: {
      name: "దినేష్",
      parents: "శ్రీమతి లీల & శ్రీ బుల్లిరాజు"
    },

    // వధువు — Bride
    bride: {
      name: "ఈశ్వరి",
      parents: "శ్రీమతి సూర్య కుమారి & శ్రీ సత్యన్నారాయణ"
    },

    // వివాహ వివరాలు — Wedding
    wedding: {
      date: "2026-12-19",
      startTime: "04:36",
      venue: "Mahalakshmi Subha Vedhika, LS Landmark",
      address: "Malikipuram, Sakinetipalli Mandal, Dr. B.R. Ambedkar Konaseema District",
      venueTe: "మహాలక్ష్మి శుభ వేదిక, ఎల్.ఎస్. ల్యాండ్‌మార్క్",
      addressTe: "మలికిపురం, సఖినేటిపల్లి మండలం, డా. బి.ఆర్. అంబేద్కర్ కోనసీమ జిల్లా",
      mapUrl: "https://maps.app.goo.gl/TEkfcgcDH3VjYBFt9"
    },

    // రిసెప్షన్ వివరాలు — Reception
    reception: {
      date: "2026-12-22",
      startTime: "19:00",
      venue: "Behara Palace",
      address: "Old Adavivaram, Main Road, Simhachalam Junction, Visakhapatnam",
      venueTe: "బెహరా ప్యాలెస్",
      addressTe: "పాత అడవివరం, మెయిన్ రోడ్, సింహాచలం జంక్షన్, విశాఖపట్నం",
      mapUrl: "https://maps.app.goo.gl/h329gfpLdzVDqK2j8"
    },

    footerTelugu: "మీ రాక కోసం ఎదురుచూస్తూ…"
  };
  const byId = (id) => document.getElementById(id);
  const safe = (value, fallback = "") => (typeof value === "string" && value.trim() ? value.trim() : fallback);

  function setText(id, value) {
    const node = byId(id);
    if (node) node.textContent = value;
  }

  function formatDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) return "";
    const date = new Date(`${value}T12:00:00`);
    if (Number.isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat("te-IN", { day: "2-digit", month: "2-digit", year: "numeric" }).format(date);
  }

  function formatTime(value) {
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(value || "")) return "";
    const [hour, minute] = value.split(":").map(Number);
    const date = new Date();
    date.setHours(hour, minute, 0, 0);
    return new Intl.DateTimeFormat("te-IN", { hour: "2-digit", minute: "2-digit", hour12: true }).format(date);
  }

  function buildMapUrl(event) {
    const given = safe(event.mapUrl);
    if (given && /^https:\/\//i.test(given)) return given;
    const query = [safe(event.venue), safe(event.address)].filter(Boolean).join(", ");
    return query ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}` : "";
  }

  function setLink(id, url) {
    const node = byId(id);
    if (!node) return;
    if (url) {
      node.href = url;
      node.classList.remove("is-disabled");
      node.removeAttribute("aria-disabled");
    } else {
      node.href = "#";
      node.classList.add("is-disabled");
      node.setAttribute("aria-disabled", "true");
    }
  }

  function renderEvent(prefix, event, fallbackVenue) {
    const date = formatDate(safe(event.date));
    const start = formatTime(safe(event.startTime));
    const end = formatTime(safe(event.endTime));
    let dateTime = "";

    if (prefix === "wedding") {
  setText("weddingDate", date || "");
  dateTime = start || "";
} else if (date && start && end) {
      dateTime = `${date} · ${start} – ${end}`;
    } else if (date && start) {
      dateTime = `${date} · ${start}`;
    } else if (date) {
      dateTime = date;
    }

    setText(`${prefix}DateTime`, dateTime);
    setText(`${prefix}Venue`, safe(event.venueTe, safe(event.venue, fallbackVenue)));
    setText(`${prefix}Address`, safe(event.addressTe, safe(event.address)));

    // The map search uses the original venue and address supplied in Latin script.
    setLink(`${prefix}Map`, buildMapUrl(event));
  }

  document.documentElement.classList.add("js");

  // Fill all editable invitation copy.
  document.title = safe(data.pageTitle, "కొండా వారి వివాహ ఆహ్వాన పత్రిక");
  setText("entryHeadingTe", safe(data.headingTelugu, "కొండా వారి వివాహ ఆహ్వాన పత్రిక"));
  setText("mainHeadingTe", safe(data.headingTelugu, "కొండా వారి వివాహ ఆహ్వాన పత్రిక"));
  setText("welcomeTelugu", safe(data.welcomeTelugu));
  
  setText("messageTelugu", safe(data.messageTelugu));
  
  setText("groomName", safe(data.groom && data.groom.name, "వరుడి పేరు"));
  setText("groomParents", safe(data.groom && data.groom.parents, "తండ్రి పేరు & తల్లి పేరు"));
  setText("brideName", safe(data.bride && data.bride.name, "వధువు పేరు"));
  setText("brideParents", safe(data.bride && data.bride.parents, "తండ్రి పేరు & తల్లి పేరు"));
  setText("footerTelugu", safe(data.footerTelugu, "మీ రాక కోసం ఎదురుచూస్తూ…"));
  

  const photo = safe(data.photo, "assets/temple-reference.jpg");
  const entryPhoto = byId("entryPhoto");
  if (entryPhoto) entryPhoto.style.backgroundImage = `url("${photo.replace(/["\\]/g, "")}")`;

  const names = `${safe(data.groom && data.groom.name)} & ${safe(data.bride && data.bride.name)}`;
  const weddingDay = formatDate(safe(data.wedding && data.wedding.date));
  setText("groomCaption", safe(data.groom && data.groom.name, "వరుడు"));
  setText("brideCaption", safe(data.bride && data.bride.name, "వధువు"));
  setText("entryNames", names);
  setText("heroNames", names);
  setText("entryDate", weddingDay);
  setText("heroDate", weddingDay);

  renderEvent("wedding", data.wedding || {}, "వివాహ వేదిక వివరాలు చేర్చాలి");
  renderEvent("reception", data.reception || {}, "రిసెప్షన్ వేదిక వివరాలు చేర్చాలి");

  
  // Door-opening interaction. Music starts only after the guest's click.
  const entry = byId("entryScreen");
  const openButton = byId("openInvitation");
  const audio = byId("weddingMusic");
  if (audio) {
    const musicSource = audio.querySelector("source");
    const configuredMusic = safe(data.musicFile);
    if (musicSource && configuredMusic) {
      musicSource.src = configuredMusic;
      audio.load();
    }
  }
  let opened = false;

  let wantsMusic = false;

  async function startMusic() {
    if (!audio) return;
    try {
      audio.volume = 0.42;
      await audio.play();
      wantsMusic = true;
    } catch (error) {
      console.error("Wedding music could not start:", error);
    }
  }

  if (openButton && entry) {
    openButton.addEventListener("click", async () => {
      if (opened) return;
      opened = true;
      // Start music immediately when the guest taps the button.
      startMusic();
      // Start the door-opening animation immediately.
      entry.classList.add("is-opening");
      // Doors part (1.55s). While the artwork is still showing, start melting the
      // overlay into the page, which has the same background, and let content rise in.
      window.setTimeout(() => {
        entry.classList.add("is-gone");
        window.scrollTo({ top: 0, behavior: "instant" });
        startReveal();
        window.setTimeout(() => entry.remove(), 1400);
        const heading = byId("top");
        if (heading) heading.setAttribute("tabindex", "-1");
        revealUi();
        // Cards glide up over the hands first; then the hands dissolve away slowly.
        window.setTimeout(() => document.documentElement.classList.add("hands-gone"), 1500);
        window.setTimeout(() => setAuto(true), 4600);
      }, 1900);
    });
  }

  // Never keep playing in the background: pause when the page is hidden,
  // the tab/browser is closed or the app is switched away; resume on return.
  if (audio) {
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) audio.pause();
      else if (wantsMusic && audio.paused) audio.play().catch(() => {});
    });
    window.addEventListener("pagehide", () => { wantsMusic = false; audio.pause(); });
  }

  // ============================================================
  // Scroll-reveal animation
  // ============================================================
  const revealTargets = document.querySelectorAll(
    ".brand, .hero-copy, .gallery-frame, .couple-section, .couple-person, .message-inner, .events-section, .section-heading, .event-card, .event-detail, .site-footer"
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));
  let revealStarted = false;
  function startReveal() {
    if (revealStarted) return;
    revealStarted = true;
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((items) => {
        items.forEach((item) => {
          if (item.isIntersecting) { item.target.classList.add("in"); io.unobserve(item.target); }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
      revealTargets.forEach((el) => io.observe(el));
    } else {
      revealTargets.forEach((el) => el.classList.add("in"));
    }
  }
  // Without the opening scene (e.g. it failed to load) reveal straight away.
  if (!entry) startReveal();

  // ============================================================
  // Auto-scroll with pause / play
  // Any touch, wheel or key press pauses it; the button resumes it.
  // ============================================================
  const autoBtn = byId("autoScroll");
  const autoIcon = byId("autoIcon");
  const autoLabel = byId("autoLabel");
  const bar = document.querySelector(".scroll-progress i");
  const SPEED = 78; // pixels per second (cruising speed)
  const RAMP = 1.2; // seconds to ease up to full speed
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let autoOn = false, last = 0, pos = 0, ramp = 0, raf = 0;

  function revealUi() { if (autoBtn) autoBtn.classList.remove("is-hidden"); }

  function paintAuto() {
    if (!autoBtn) return;
    autoBtn.setAttribute("aria-pressed", String(autoOn));
    autoBtn.setAttribute("aria-label", autoOn ? "Pause auto-scroll" : "Resume auto-scroll");
    autoBtn.classList.toggle("is-paused", !autoOn);
    if (autoIcon) autoIcon.textContent = autoOn ? "❚❚" : "▶";
    if (autoLabel) autoLabel.textContent = autoOn ? "Pause" : "Auto-scroll";
  }

  function tick(now) {
    if (!autoOn) return;
    const dt = Math.min(0.05, (now - last) / 1000); // clamp so a hiccup never jumps the page
    last = now;
    ramp = Math.min(1, ramp + dt / RAMP);
    const eased = ramp * ramp * (3 - 2 * ramp); // smoothstep ease-in from a standstill
    const max = document.documentElement.scrollHeight - window.innerHeight;
    pos = Math.min(max, pos + SPEED * eased * dt);
    window.scrollTo({ top: pos, behavior: "instant" });
    if (pos >= max - 1) { setAuto(false); return; }
    raf = requestAnimationFrame(tick);
  }

  function setAuto(on) {
    if (on && reduceMotion) on = false;
    if (on === autoOn) { paintAuto(); return; }
    autoOn = on;
    cancelAnimationFrame(raf);
    if (on) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY >= max - 2) window.scrollTo({ top: 0, behavior: "instant" });
      pos = window.scrollY; ramp = 0; last = performance.now();
      raf = requestAnimationFrame(tick);
    }
    paintAuto();
  }

  if (autoBtn) {
    autoBtn.addEventListener("click", () => setAuto(!autoOn));
    ["touchstart", "wheel", "keydown"].forEach((type) =>
      window.addEventListener(type, (e) => {
        if (autoBtn.contains(e.target)) return;
        setAuto(false);
      }, { passive: true })
    );
    document.addEventListener("visibilitychange", () => { if (document.hidden) setAuto(false); });
  }

  window.addEventListener("scroll", () => {
    if (!bar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
  }, { passive: true });
})();
