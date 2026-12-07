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
    musicFile: "assets/wedding-instrumental.wav",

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
      // The wedding date is intentionally concealed beneath the scratch card.
      dateTime = start || "";
      setText("weddingHiddenDate", date || "వివాహ తేదీ త్వరలో");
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

  renderEvent("wedding", data.wedding || {}, "వివాహ వేదిక వివరాలు చేర్చాలి");
  renderEvent("reception", data.reception || {}, "రిసెప్షన్ వేదిక వివరాలు చేర్చాలి");

  // Scratch-off wedding date reveal. Works with mouse, touch, pen, and keyboard.
  const scratchPad = byId("weddingScratchPad");
  const scratchCanvas = byId("weddingScratchCanvas");
  const scratchBlock = byId("weddingScratch");

  if (scratchPad && scratchCanvas && scratchBlock) {
    const scratchContext = scratchCanvas.getContext("2d", { willReadFrequently: true });
    let scratching = false;
    let lastPoint = null;
    let scratchRevealed = false;

    function paintScratchCover() {
      if (!scratchContext || scratchRevealed) return;
      const rect = scratchPad.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      scratchCanvas.width = Math.round(rect.width * ratio);
      scratchCanvas.height = Math.round(rect.height * ratio);
      scratchContext.setTransform(ratio, 0, 0, ratio, 0, 0);
      const width = rect.width;
      const height = rect.height;
      const gradient = scratchContext.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, "#d8c49d");
      gradient.addColorStop(0.48, "#f2e7ce");
      gradient.addColorStop(1, "#c7ad7d");
      scratchContext.globalCompositeOperation = "source-over";
      scratchContext.fillStyle = gradient;
      scratchContext.fillRect(0, 0, width, height);

      // Fine engraved lines and a traditional central ornament.
      scratchContext.strokeStyle = "rgba(117, 87, 45, .22)";
      scratchContext.lineWidth = 1;
      for (let x = -height; x < width + height; x += 13) {
        scratchContext.beginPath();
        scratchContext.moveTo(x, 0);
        scratchContext.lineTo(x + height, height);
        scratchContext.stroke();
      }
      scratchContext.fillStyle = "rgba(110, 82, 43, .60)";
      scratchContext.textAlign = "center";
      scratchContext.textBaseline = "middle";
      scratchContext.font = "22px Georgia, serif";
      scratchContext.fillText("✥", width / 2, 23);
      scratchContext.font = "600 13px sans-serif";
      scratchContext.letterSpacing = "0px";
      scratchContext.fillText("Scratch to Reveal", width / 2, 55);
      scratchContext.font = "12px sans-serif";
      scratchContext.fillText("✧ Marriage Date ✧", width / 2, 75);
      scratchContext.globalCompositeOperation = "destination-over";
    }

    function revealWeddingDate() {
      if (scratchRevealed) return;
      scratchRevealed = true;
      scratchPad.classList.add("is-revealed");
      scratchBlock.classList.add("is-revealed");
      scratchCanvas.setAttribute("aria-label", "వివాహ తేదీ వెల్లడైంది");
    }

    function scratchPoint(event) {
      const rect = scratchCanvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    }

    function eraseTo(point) {
      if (!scratchContext || !lastPoint) return;
      scratchContext.globalCompositeOperation = "destination-out";
      scratchContext.lineCap = "round";
      scratchContext.lineJoin = "round";
      scratchContext.lineWidth = 38;
      scratchContext.beginPath();
      scratchContext.moveTo(lastPoint.x, lastPoint.y);
      scratchContext.lineTo(point.x, point.y);
      scratchContext.stroke();
      scratchContext.beginPath();
      scratchContext.arc(point.x, point.y, 19, 0, Math.PI * 2);
      scratchContext.fill();
      lastPoint = point;
    }

    function scratchedEnough() {
      if (!scratchContext || !scratchCanvas.width || !scratchCanvas.height) return false;
      const pixels = scratchContext.getImageData(0, 0, scratchCanvas.width, scratchCanvas.height).data;
      const stepX = Math.max(8, Math.floor(scratchCanvas.width / 45));
      const stepY = Math.max(8, Math.floor(scratchCanvas.height / 12));
      let checked = 0;
      let cleared = 0;
      for (let y = Math.floor(stepY / 2); y < scratchCanvas.height; y += stepY) {
        for (let x = Math.floor(stepX / 2); x < scratchCanvas.width; x += stepX) {
          checked += 1;
          if (pixels[(y * scratchCanvas.width + x) * 4 + 3] < 40) cleared += 1;
        }
      }
      return checked > 0 && cleared / checked >= 0.30;
    }

    scratchCanvas.addEventListener("pointerdown", (event) => {
      if (scratchRevealed || !scratchContext) return;
      scratching = true;
      lastPoint = scratchPoint(event);
      if (scratchCanvas.setPointerCapture) scratchCanvas.setPointerCapture(event.pointerId);
      eraseTo(lastPoint);
      event.preventDefault();
    });
    scratchCanvas.addEventListener("pointermove", (event) => {
      if (!scratching || scratchRevealed) return;
      eraseTo(scratchPoint(event));
      event.preventDefault();
    });
    function finishScratching() {
      if (!scratching) return;
      scratching = false;
      lastPoint = null;
      if (scratchedEnough()) revealWeddingDate();
    }
    scratchCanvas.addEventListener("pointerup", finishScratching);
    scratchCanvas.addEventListener("pointercancel", finishScratching);
    scratchCanvas.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        revealWeddingDate();
      }
    });
    paintScratchCover();
    window.addEventListener("resize", () => {
      if (!scratchRevealed) paintScratchCover();
    }, { passive: true });
  }

  // Door-opening interaction. Music starts only after the guest's click.
  const entry = byId("entryScreen");
  const openButton = byId("openInvitation");
  const audio = byId("weddingMusic");
  const musicToggle = byId("musicToggle");
  const musicLabel = byId("musicLabel");
  if (audio) {
    const musicSource = audio.querySelector("source");
    const configuredMusic = safe(data.musicFile);
    if (musicSource && configuredMusic) {
      musicSource.src = configuredMusic;
      audio.load();
    }
  }
  let opened = false;

  function updateMusicButton(playing) {
    if (!musicToggle) return;
    musicToggle.classList.toggle("is-playing", playing);
    musicToggle.setAttribute("aria-pressed", String(playing));
    musicToggle.setAttribute("aria-label", playing ? "Turn wedding music off" : "Turn wedding music on");
    if (musicLabel) musicLabel.textContent = playing ? "Music off" : "Music";
  }

  async function startMusic() {
    if (!audio) return;
    try {
      audio.volume = 0.42;
      await audio.play();
      updateMusicButton(true);
    } catch (error) {
      updateMusicButton(false);
      if (musicLabel) musicLabel.textContent = "Music unavailable";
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
      window.setTimeout(() => {
        entry.classList.add("is-gone");
        window.setTimeout(() => entry.remove(), 700);
        const heading = byId("top");
        if (heading) heading.setAttribute("tabindex", "-1");
      }, 3000);
    });
  }

  if (musicToggle && audio) {
    musicToggle.addEventListener("click", async () => {
      if (audio.paused) await startMusic();
      else {
        audio.pause();
        updateMusicButton(false);
      }
    });
    audio.addEventListener("ended", () => updateMusicButton(false));
    audio.addEventListener("pause", () => updateMusicButton(false));
    audio.addEventListener("play", () => updateMusicButton(true));
  }

  // Two-photo horizontal gallery: keep only gallery images 1 and 2.
  const galleryTrack = byId("photoGalleryTrack");

  if (galleryTrack) {
    const allSlides = Array.from(
      galleryTrack.querySelectorAll(".gallery-frame")
    );

    // Keep only the first two images
    allSlides.slice(2).forEach((slide) => slide.remove());

    const slides = Array.from(
      galleryTrack.querySelectorAll(".gallery-frame")
    );

    const dots = Array.from(
      document.querySelectorAll(".gallery-dot")
    );

    // Centre the gap between the two images
    const centreGalleryGap = () => {
      if (slides.length < 2) return;

      const firstRect = slides[0].getBoundingClientRect();
      const secondRect = slides[1].getBoundingClientRect();
      const trackRect = galleryTrack.getBoundingClientRect();

      const gapCentre = (firstRect.right + secondRect.left) / 2;
      const screenCentre = trackRect.left + galleryTrack.clientWidth / 2;

      galleryTrack.scrollLeft += gapCentre - screenCentre;
    };

    // Centre the selected image when using arrows or dots
    const scrollToSlide = (index) => {
      const slide = slides[index];
      if (!slide) return;

      const trackRect = galleryTrack.getBoundingClientRect();
      const slideRect = slide.getBoundingClientRect();

      const slideCentre = slideRect.left + slideRect.width / 2;
      const trackCentre = trackRect.left + galleryTrack.clientWidth / 2;

      galleryTrack.scrollTo({
        left: galleryTrack.scrollLeft + slideCentre - trackCentre,
        behavior: "smooth"
      });

      dots.forEach((dot, i) => {
        dot.classList.toggle("is-active", i === index);
      });
    };

    // Identify the image closest to the centre
    const currentIndex = () => {
      const trackRect = galleryTrack.getBoundingClientRect();
      const trackCentre = trackRect.left + galleryTrack.clientWidth / 2;

      let best = 0;
      let distance = Infinity;

      slides.forEach((slide, i) => {
        const rect = slide.getBoundingClientRect();
        const slideCentre = rect.left + rect.width / 2;
        const difference = Math.abs(slideCentre - trackCentre);

        if (difference < distance) {
          distance = difference;
          best = i;
        }
      });

      return best;
    };

    // Previous and next buttons
    const prev = document.querySelector(".gallery-prev");
    const next = document.querySelector(".gallery-next");

    if (prev) {
      prev.addEventListener("click", () => {
        scrollToSlide(Math.max(0, currentIndex() - 1));
      });
    }

    if (next) {
      next.addEventListener("click", () => {
        scrollToSlide(Math.min(slides.length - 1, currentIndex() + 1));
      });
    }

    // Image navigation dots
    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => scrollToSlide(i));
    });

    // Update active dot after manual swiping
    let scrollTimer;

    galleryTrack.addEventListener("scroll", () => {
      window.clearTimeout(scrollTimer);

      scrollTimer = window.setTimeout(() => {
        const active = currentIndex();

        dots.forEach((dot, i) => {
          dot.classList.toggle("is-active", i === active);
        });
      }, 100);
    }, { passive: true });

    // Centre the gap when the gallery first loads
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        centreGalleryGap();
      });
    });
  }
})();

