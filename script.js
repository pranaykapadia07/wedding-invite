/**
 * ============================================================================
 * SINGLE EDITABLE CONFIGURATION OBJECT
 * Edit any names, dates, venues, phone numbers, or asset paths right here.
 * Every text element on the page is rendered from WEDDING_CONFIG.
 * ============================================================================
 */
const WEDDING_CONFIG = {
  pageTitle: "Agam weds Pragati — Wedding Invitation",

  couple: {
    groom: "Agam",
    bride: "Pragati",
  },

  hero: {
    connector: "weds",
    scrollHint: "scroll",
  },

  family: {
    // Optional: add grandparents' names to display directly under blessings
    grandparents: "",
    groomParents: "Mukesh Gupta and Anshu Gupta",
    brideParents: "Yogesh Kapadia and Nandini Kapadia",
  },

  invite: {
    blessingsPrefix: "With the heavenly blessings of",
    headline: "INVITE",
    subtext: "You to join us in the wedding celebrations of",
    ampersand: "&",
    brideParentsPrefix: "Daughter of",
    eventsLead: "On the following events",
  },

  events: [
    {
      name: "Haldi",
      date: "Tuesday, 9 February 2027",
      time: "12:30 PM",
      venue: "Mangal Milap Parisar, Burhanpur",
      mapUrl:
        "https://www.google.com/maps/search/?api=1&query=Mangal+Milap+Parisar+Burhanpur",
      routeLabel: "See the route",
      image: "assets/event-haldi.png",
    },
    {
      name: "Engagement",
      date: "Tuesday, 9 February 2027",
      time: "7:00 PM",
      venue: "Mangal Milap Parisar, Burhanpur",
      mapUrl:
        "https://www.google.com/maps/search/?api=1&query=Mangal+Milap+Parisar+Burhanpur",
      routeLabel: "See the route",
      image: "assets/event-engagement.png",
    },
    {
      name: "Varmala",
      date: "Wednesday, 10 February 2027",
      time: "11:00 AM",
      venue: "Mangal Milap Parisar, Burhanpur",
      mapUrl:
        "https://www.google.com/maps/search/?api=1&query=Mangal+Milap+Parisar+Burhanpur",
      routeLabel: "See the route",
      image: "assets/event-varmala.png",
    },
    {
      name: "Reception",
      date: "Wednesday, 10 February 2027",
      time: "7:00 PM",
      venue: "Mangal Milap Parisar, Burhanpur",
      mapUrl:
        "https://www.google.com/maps/search/?api=1&query=Mangal+Milap+Parisar+Burhanpur",
      routeLabel: "See the route",
      image: "assets/event-reception.png",
    },
  ],

  weddingDate: "2027-02-10T11:00:00",

  countdown: {
    subtitle: "Until the Varmala ceremony begins",
    completedText: "The celebrations have begun!",
    labels: {
      days: "Days",
      hours: "Hours",
      minutes: "Mins",
      seconds: "Secs",
    },
  },

  footer: {
    message: "We can't wait to celebrate with you",
  },

  rsvp: {
    // 10-digit Indian mobile number (without +91)
    phone: "7999910345",
    whatsappMessage: "We will attend the wedding",
    buttonText: "RSVP on WhatsApp",
  },

  music: {
    file: "assets/wedding-music.mp3",
    playLabel: "Music",
    pauseLabel: "Pause",
  },
};

/* ============================================================================
   1. CONTENT RENDERING FROM CONFIG
   ============================================================================ */
function getByPath(obj, path) {
  return path.split(".").reduce((acc, key) => (acc ? acc[key] : ""), obj);
}

function renderStaticContent() {
  document.title = WEDDING_CONFIG.pageTitle;

  // Bind all data-bind elements automatically
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const value = getByPath(WEDDING_CONFIG, el.dataset.bind);
    el.textContent = value ?? "";
  });

  // Wire WhatsApp RSVP URL
  const rsvpBtn = document.getElementById("rsvp-button");
  if (rsvpBtn) {
    const cleanPhone = WEDDING_CONFIG.rsvp.phone.replace(/\D/g, "");
    const encodedMsg = encodeURIComponent(WEDDING_CONFIG.rsvp.whatsappMessage);
    rsvpBtn.href = `https://wa.me/91${cleanPhone}?text=${encodedMsg}`;
  }

  // Wire background music source
  const audio = document.getElementById("bg-music");
  if (audio && WEDDING_CONFIG.music.file) {
    audio.src = WEDDING_CONFIG.music.file;
  }
}

function renderEventCards() {
  const grid = document.getElementById("events-grid");
  if (!grid) return;

  grid.innerHTML = "";

  WEDDING_CONFIG.events.forEach((evt) => {
    const filename = evt.image.split("/").pop();
    const card = document.createElement("article");
    card.className = "event-card";

    card.innerHTML = `
      <div class="card-moon paper-cut" aria-hidden="true">
        <img src="assets/moon.png" alt="" loading="lazy" data-placeholder="moon.png" />
      </div>
      <div class="event-illustration paper-cut">
        <img
          src="${evt.image}"
          alt="${evt.name} illustration"
          loading="lazy"
          data-placeholder="${filename}"
        />
      </div>
      <h3 class="event-name gold-foil">${evt.name}</h3>
      <p class="event-date">${evt.date}</p>
      <p class="event-time">${evt.time}</p>
      <p class="event-venue">${evt.venue}</p>
      <a
        class="event-route"
        href="${evt.mapUrl}"
        target="_blank"
        rel="noopener noreferrer"
      >${evt.routeLabel}</a>
    `;

    grid.appendChild(card);
  });
}

/* ============================================================================
   2. SKY ORNAMENTS (Twinkling 8-point stars & gold puzzle-piece sparkles)
   ============================================================================ */
function createEightPointStarSVG() {
  return `
    <svg viewBox="0 0 32 32" width="100%" height="100%" fill="#C9A24B" aria-hidden="true">
      <path d="M16 0 L19 11 L28 4 L21 13 L32 16 L21 19 L28 28 L19 21 L16 32 L13 21 L4 28 L11 19 L0 16 L11 13 L4 4 L13 11 Z"/>
    </svg>
  `;
}

function createPuzzleSparkleSVG() {
  return `
    <svg viewBox="0 0 32 32" width="100%" height="100%" fill="#EBD28F" aria-hidden="true">
      <path d="M9 7h4.2a2.8 2.8 0 1 1 5.6 0H23v4.2a2.8 2.8 0 1 1 0 5.6V21h-4.2a2.8 2.8 0 1 0-5.6 0H9v-4.2a2.8 2.8 0 1 0 0-5.6V7z"/>
    </svg>
  `;
}

function populateSkyOrnaments(containerId, count) {
  const container = document.getElementById(containerId);
  if (!container) return;

  for (let i = 0; i < count; i++) {
    const isPuzzle = i % 4 === 0;
    const useStarAsset = i % 5 === 1;
    const item = document.createElement("span");
    item.className = isPuzzle ? "sky-puzzle" : "sky-star";

    const size = isPuzzle ? 12 + (i % 3) * 4 : 14 + (i % 4) * 5;
    const left = ((i * 37) % 92) + 4;
    const top = ((i * 29) % 86) + 5;
    const duration = (2.6 + (i % 5) * 0.65).toFixed(2);
    const delay = ((i % 7) * 0.4).toFixed(2);

    item.style.width = `${size}px`;
    item.style.height = `${size}px`;
    item.style.left = `${left}%`;
    item.style.top = `${top}%`;
    item.style.setProperty("--twinkle-duration", `${duration}s`);
    item.style.setProperty("--twinkle-delay", `${delay}s`);

    if (isPuzzle) {
      item.innerHTML = createPuzzleSparkleSVG();
    } else if (useStarAsset) {
      item.innerHTML = `<img src="assets/star.png" alt="" loading="lazy" data-placeholder="star.png" />`;
    } else {
      item.innerHTML = createEightPointStarSVG();
    }

    container.appendChild(item);
  }
}

/* ============================================================================
   3. MISSING IMAGE FALLBACK — Gold-outlined placeholder boxes
   ============================================================================ */
function replaceWithPlaceholder(img) {
  if (!img || img.dataset.placeholderApplied === "true") return;
  img.dataset.placeholderApplied = "true";

  const box = document.createElement("div");
  box.className = "asset-placeholder";
  box.textContent = img.dataset.placeholder || "image.png";
  box.setAttribute("role", "img");
  box.setAttribute("aria-label", img.alt || box.textContent);

  img.replaceWith(box);
}

function initImageFallbacks() {
  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => replaceWithPlaceholder(img));

    // Handle images that already failed before listeners attached
    if (img.complete && img.naturalWidth === 0) {
      replaceWithPlaceholder(img);
    }
  });
}

/* ============================================================================
   4. LIVE COUNTDOWN TIMER
   ============================================================================ */
function initCountdown() {
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minutesEl = document.getElementById("cd-minutes");
  const secondsEl = document.getElementById("cd-seconds");
  const noteEl = document.getElementById("countdown-note");

  const targetTime = new Date(WEDDING_CONFIG.weddingDate).getTime();

  function pad(num) {
    return String(Math.max(0, num)).padStart(2, "0");
  }

  function update() {
    const diff = targetTime - Date.now();

    if (diff <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      if (noteEl) noteEl.textContent = WEDDING_CONFIG.countdown.completedText;
      return false;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);
    return true;
  }

  if (update()) {
    const timer = setInterval(() => {
      if (!update()) clearInterval(timer);
    }, 1000);
  }
}

/* ============================================================================
   5. BACKGROUND MUSIC TOGGLE (User-initiated only)
   ============================================================================ */
function initMusicToggle() {
  const btn = document.getElementById("music-toggle");
  const audio = document.getElementById("bg-music");
  const label = btn?.querySelector(".music-label");
  if (!btn || !audio) return;

  let isPlaying = false;

  function setButtonState(playing) {
    isPlaying = playing;
    btn.classList.toggle("is-playing", playing);
    btn.setAttribute("aria-pressed", String(playing));
    btn.setAttribute(
      "aria-label",
      playing ? "Pause background music" : "Play background music"
    );
    if (label) {
      label.textContent = playing
        ? WEDDING_CONFIG.music.pauseLabel
        : WEDDING_CONFIG.music.playLabel;
    }
  }

  btn.addEventListener("click", async () => {
    if (isPlaying) {
      audio.pause();
      setButtonState(false);
    } else {
      try {
        await audio.play();
        setButtonState(true);
      } catch {
        // Audio file missing or blocked; keep clean paused state
        setButtonState(false);
      }
    }
  });
}

/* ============================================================================
   6. GSAP + SCROLLTRIGGER ANIMATIONS (with prefers-reduced-motion support)
   ============================================================================ */
function initAnimations() {
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReduced || typeof gsap === "undefined") {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // --- Section 1: Hero sequential fade-in + slow floating drift ---
  const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
  heroTl
    .from(".hero-groom", { opacity: 0, y: 28, duration: 1.05 })
    .from(".hero-weds", { opacity: 0, y: 16, duration: 0.75 }, "-=0.35")
    .from(".hero-bride", { opacity: 0, y: 28, duration: 1.05 }, "-=0.3")
    .from(".scroll-hint", { opacity: 0, y: 12, duration: 0.8 }, "-=0.4");

  gsap.to(".hero-moon", {
    y: -14,
    x: 8,
    rotation: 4,
    duration: 4.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  gsap.to(".hero-balloon", {
    y: -22,
    x: -10,
    rotation: -3,
    duration: 5.2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  // --- Section 2: Pinned Scroll Story with multi-speed parallax ---
  gsap.set(".story-palace-group", { yPercent: 55, opacity: 0 });
  gsap.set(".story-balloon", { xPercent: -40, yPercent: 18, opacity: 0 });
  gsap.set(".story-floral-left", { xPercent: -90, opacity: 0 });
  gsap.set(".story-floral-right", { xPercent: 90, opacity: 0 });
  gsap.set(".story-couple", { yPercent: 75, opacity: 0, scale: 0.94 });

  const storyTl = gsap.timeline({
    scrollTrigger: {
      trigger: "#story",
      start: "top top",
      end: "+=220%",
      scrub: 1,
      pin: true,
      anticipatePin: 1,
    },
  });

  // 1) Palace on clouds rises into view (slow background layer)
  storyTl.to(
    ".story-palace-group",
    { yPercent: 0, opacity: 1, duration: 1.2, ease: "power2.out" },
    0
  );

  // Subtle differential parallax between clouds and palace
  storyTl.to(".story-clouds", { yPercent: -10, duration: 2.8, ease: "none" }, 0.3);

  // 2) Golden juti balloon floats across the sky (midground speed)
  storyTl.to(
    ".story-balloon",
    {
      x: () => window.innerWidth * 0.92,
      yPercent: -26,
      rotation: 6,
      opacity: 1,
      duration: 2.2,
      ease: "sine.inOut",
    },
    0.55
  );

  // 3) Floral borders glide in from both sides + couple rises at bottom (foreground)
  storyTl.to(
    ".story-floral-left",
    { xPercent: 0, opacity: 1, duration: 1.1, ease: "power2.out" },
    1.55
  );
  storyTl.to(
    ".story-floral-right",
    { xPercent: 0, opacity: 1, duration: 1.1, ease: "power2.out" },
    1.55
  );
  storyTl.to(
    ".story-couple",
    { yPercent: 0, opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" },
    1.7
  );

  // --- Section 3: Invite Frame gentle reveal ---
  gsap.from(".invite-frame > *", {
    opacity: 0,
    y: 22,
    stagger: 0.08,
    duration: 0.8,
    ease: "power2.out",
    scrollTrigger: {
      trigger: "#invite",
      start: "top 78%",
      once: true,
    },
  });

  // --- Section 4: Arch Event Cards fade up & tilt in on scroll ---
  gsap.utils.toArray(".event-card").forEach((card, index) => {
    const startTilt = index % 2 === 0 ? -4 : 4;
    gsap.from(card, {
      opacity: 0,
      y: 55,
      rotation: startTilt,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: card,
        start: "top 85%",
        once: true,
      },
    });
  });

  // --- Section 5: Footer reveal ---
  gsap.from(".footer-card", {
    opacity: 0,
    y: 36,
    duration: 0.9,
    ease: "power2.out",
    scrollTrigger: {
      trigger: "#footer",
      start: "top 85%",
      once: true,
    },
  });
}

/* ============================================================================
   BOOT
   ============================================================================ */
document.addEventListener("DOMContentLoaded", () => {
  renderStaticContent();
  renderEventCards();
  populateSkyOrnaments("hero-sky-ornaments", 18);
  populateSkyOrnaments("story-sky-ornaments", 14);
  populateSkyOrnaments("footer-sky-ornaments", 12);
  initImageFallbacks();
  initCountdown();
  initMusicToggle();
  initAnimations();
});