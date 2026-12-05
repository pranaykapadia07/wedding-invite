/* ===== EDIT EVERYTHING HERE ===== */
const C = {
  groom: "Agam",
  bride: "Pragati",
  blessing: "With the blessings of God and elders",
  hosts: "Yogesh Kapadia & Nandini Kapadia",
  groomParents: "Mukesh Gupta & Anshu Gupta",
  headline: "INVITE",
  sub: "You to join us in the wedding celebrations of",
  lead: "On the following events",
  venue: "Mangal Milap Parisar, Burhanpur",
  map: "https://www.google.com/maps/search/?api=1&query=Mangal+Milap+Parisar+Burhanpur",
  events: [
    ["Haldi", "Tuesday, 9 February 2027", "12:30 PM", "event-haldi"],
    ["Engagement", "Tuesday, 9 February 2027", "7:00 PM", "event-engagement"],
    ["Varmala", "Wednesday, 10 February 2027", "11:00 AM", "event-varmala"],
    ["Reception", "Wednesday, 10 February 2027", "7:00 PM", "event-reception"],
  ],
  date: "2027-02-10T11:00:00",
  cdNote: "Until the Varmala ceremony begins",
  done: "The celebrations have begun!",
  msg: "We can't wait to celebrate with you",
  await: "Awaiting your gracious presence",
  family: "Kapadia Family",
  phone: "7999910345", // <-- put the real 10-digit WhatsApp number here
  wa: "We will attend the wedding",
  rsvp: "RSVP on WhatsApp",
  music: "assets/wedding-music.mp3",
};

/* ===== Fill text ===== */
document.title = `${C.groom} weds ${C.bride} — Wedding Invitation`;
document.querySelectorAll("[data-k]").forEach((el) => (el.textContent = C[el.dataset.k] ?? ""));
document.getElementById("rsvp").href =
  `https://wa.me/91${C.phone.replace(/\D/g, "")}?text=${encodeURIComponent(C.wa)}`;

/* ===== Event cards ===== */
document.getElementById("grid").innerHTML = C.events
  .map(
    ([n, d, t, img]) => `
  <article class="ev">
    <img class="sparkle" src="assets/star.png" alt="" />
    <img class="pic pc" src="assets/${img}.png" alt="${n}" loading="lazy" />
    <h3>${n}</h3><p class="d">${d}</p><p class="t">${t}</p>
    <p class="v">${C.venue}</p>
    <a href="${C.map}" target="_blank" rel="noopener noreferrer">See the route</a>
  </article>`
  )
  .join("");

/* ===== Glowing balls rising upward ===== */
const glow = document.getElementById("glow");
for (let i = 0; i < 24; i++) {
  const o = document.createElement("span");
  const s = 8 + Math.random() * 28;
  o.className = "orb";
  o.style.cssText = `width:${s}px;height:${s}px;left:${Math.random() * 100}%;` +
    `animation-duration:${9 + Math.random() * 12}s;animation-delay:${-Math.random() * 20}s;` +
    `--dx:${(Math.random() - 0.5) * 80}px`;
  glow.appendChild(o);
}

/* ===== Countdown ===== */
(function () {
  const target = new Date(C.date).getTime();
  const p = (n) => String(Math.max(0, n)).padStart(2, "0");
  const set = (id, v) => (document.getElementById(id).textContent = p(v));
  function tick() {
    const d = target - Date.now();
    if (d <= 0) {
      ["d", "h", "m", "s"].forEach((x) => set("cd-" + x, 0));
      document.getElementById("cd-note").textContent = C.done;
      return false;
    }
    set("cd-d", Math.floor(d / 864e5));
    set("cd-h", Math.floor((d / 36e5) % 24));
    set("cd-m", Math.floor((d / 6e4) % 60));
    set("cd-s", Math.floor((d / 1e3) % 60));
    return true;
  }
  if (tick()) { const t = setInterval(() => !tick() && clearInterval(t), 1000); }
})();

/* ===== Music + opening screen =====
   Browsers never allow sound without a tap, so the opening screen's
   single tap starts the music. If the browser does allow it, we skip the screen. */
(function () {
  const a = document.getElementById("bg-music");
  const splash = document.getElementById("splash");
  a.src = C.music;
  a.volume = 0.7;
  const close = () => splash.classList.add("hide");
  document.getElementById("open-btn").addEventListener("click", () => {
    a.play().catch(() => {});
    close();
  });
  a.play().then(close, () => {});
})();

/* ===== Animations ===== */
window.addEventListener("load", () => {
  if (typeof gsap === "undefined" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.timeline({ defaults: { ease: "power3.out" } })
    .from(".hero-namah", { opacity: 0, y: 20, duration: 0.9 })
    .from(".hero-shreenath", { opacity: 0, scale: 0.92, duration: 0.9 }, "-=0.4")
    .from(".hero-groom", { opacity: 0, y: 24, duration: 0.8 }, "-=0.3")
    .from(".weds", { opacity: 0, duration: 0.6 }, "-=0.3")
    .from(".hero-bride", { opacity: 0, y: 24, duration: 0.8 }, "-=0.3");

  gsap.to(".hero-balloon", { y: -18, x: -8, duration: 4.8, repeat: -1, yoyo: true, ease: "sine.inOut" });
  gsap.to(".hero-peacock", { y: -8, duration: 3.6, repeat: -1, yoyo: true, ease: "sine.inOut" });

  // balloon drifts across the merged invite section as you scroll
  gsap.to(".balloon", {
    x: () => innerWidth * 1.15, y: -140, rotation: 6, ease: "none",
    scrollTrigger: { trigger: "#invite", start: "top bottom", end: "bottom top", scrub: 1 },
  });
  gsap.from(".scene", { y: 60, opacity: 0, duration: 1, scrollTrigger: { trigger: "#invite", start: "top 80%", once: true } });
  gsap.from(".floral-l", { x: -80, opacity: 0, duration: 1, scrollTrigger: { trigger: "#invite", start: "top 75%", once: true } });
  gsap.from(".floral-r", { x: 80, opacity: 0, duration: 1, scrollTrigger: { trigger: "#invite", start: "top 75%", once: true } });
  gsap.from(".card > *", { opacity: 0, y: 22, stagger: 0.08, duration: 0.8, scrollTrigger: { trigger: ".card", start: "top 80%", once: true } });

  gsap.utils.toArray(".ev").forEach((c, i) =>
    gsap.from(c, { opacity: 0, y: 50, rotation: i % 2 ? 4 : -4, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: c, start: "top 88%", once: true } })
  );
  gsap.from(".fcard", { opacity: 0, y: 36, duration: 0.9, scrollTrigger: { trigger: ".foot", start: "top 85%", once: true } });
});
