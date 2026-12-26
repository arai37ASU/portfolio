// All scroll and arrival animation lives here. It runs after the page is already complete,
// so if it never loads, or the visitor prefers reduced motion, the page simply stays still.
let started = false;

export async function startMotion() {
  // A second run would treat already-hidden elements as their final state and leave them hidden.
  // React's development mode runs effects twice, so this guard is what prevents that.
  if (started) return;
  started = true;

  const root = document.documentElement;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
  gsap.registerPlugin(ScrollTrigger);

  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (finePointer) await startSmoothWheel(gsap, ScrollTrigger);

  if ("arrive" in root.dataset) playArrival(gsap);

  litWords(gsap);
  riseHeadings(gsap);
  revealBlocks(gsap);
  openPlates(gsap);
  drawClosingRules(gsap);
  drawSketches(gsap);
  drawUnderlines(gsap);
  if (finePointer) followCursor(gsap);
}

type Gsap = typeof import("gsap").gsap;
type Trigger = typeof import("gsap/ScrollTrigger").ScrollTrigger;

async function startSmoothWheel(gsap: Gsap, trigger: Trigger) {
  const { default: Lenis } = await import("lenis");
  const lenis = new Lenis({ lerp: 0.14 });
  lenis.on("scroll", trigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  document.querySelectorAll<HTMLAnchorElement>('a[href*="#"]').forEach((link) => {
    const url = new URL(link.href);
    if (url.pathname !== location.pathname || !url.hash) return;
    link.addEventListener("click", (event) => {
      const target = document.querySelector<HTMLElement>(url.hash);
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target, { offset: -60, duration: 1.1 });
    });
  });
}

function playArrival(gsap: Gsap) {
  const opening = gsap.timeline({ defaults: { ease: "power3.out" } });
  opening
    .from(".cover .fillet i:nth-child(odd)", { scaleX: 0, transformOrigin: "left", duration: 1.1, ease: "power2.inOut" }, 0)
    .from(".cover .fillet i:nth-child(even)", { scaleY: 0, transformOrigin: "top", duration: 1.1, ease: "power2.inOut" }, 0)
    .from(".name .letter", { yPercent: 112, duration: 0.9, stagger: 0.028 }, 0.12)
    .fromTo(".hero-portrait", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", clearProps: "clipPath", duration: 1.2, ease: "power3.inOut" }, 0.2)
    .from(".hero-portrait img", { scale: 1.1, duration: 1.6 }, 0.2)
    .from(".hero-fade", { autoAlpha: 0, y: 14, duration: 0.7, stagger: 0.12 }, 0.7);

  // The first frame of the timeline is set, so the cover can be released without a flash.
  delete document.documentElement.dataset.arrive;
  // Timers keep running when animation frames are held back, so a slow device never sits on a blank cover.
  setTimeout(() => opening.progress(1), 2500);
}

// The statement stays legible throughout. Scrolling only brings each word up to full brightness.
function litWords(gsap: Gsap) {
  const statement = document.querySelector<HTMLElement>("[data-lit]");
  if (!statement) return;

  const nodes = Array.from(statement.childNodes);
  statement.textContent = "";
  nodes.forEach((node) => {
    if (node.nodeType !== Node.TEXT_NODE) {
      (node as HTMLElement).classList.add("lit");
      statement.append(node);
      return;
    }
    (node.textContent ?? "").split(/(\s+)/).forEach((word) => {
      if (!word) return;
      if (/^\s+$/.test(word)) return statement.append(word);
      const span = document.createElement("span");
      span.className = "lit";
      span.textContent = word;
      statement.append(span);
    });
  });

  gsap.fromTo(
    statement.querySelectorAll(".lit"),
    { opacity: 0.5 },
    {
      opacity: 1,
      stagger: 0.05,
      ease: "none",
      scrollTrigger: { trigger: statement, start: "top 78%", end: "bottom 52%", scrub: 0.5 },
    },
  );
}

function riseHeadings(gsap: Gsap) {
  gsap.utils.toArray<HTMLElement>(".rise > span").forEach((line) => {
    gsap.from(line, {
      yPercent: 104,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: line.parentElement, start: "top 90%", once: true },
    });
  });
}

function revealBlocks(gsap: Gsap) {
  gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((block) => {
    // Starts dim, never invisible, so the text can still be read if the animation doesn't run.
    gsap.from(block, {
      opacity: 0.18,
      y: 22,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: { trigger: block, start: "top 90%", once: true },
    });
  });
}

// Images open from a slight crop and settle from a subtle zoom. Parallax is desktop only.
function openPlates(gsap: Gsap) {
  gsap.utils.toArray<HTMLElement>("[data-plate]").forEach((plate) => {
    gsap.fromTo(
      plate,
      { clipPath: "inset(7% 9% 7% 9%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        ease: "none",
        scrollTrigger: { trigger: plate, start: "top 92%", end: "top 42%", scrub: 0.6 },
      },
    );
    const image = plate.querySelector("img");
    if (!image) return;
    gsap.fromTo(
      image,
      { scale: 1.12 },
      { scale: 1, ease: "none", scrollTrigger: { trigger: plate, start: "top bottom", end: "bottom 30%", scrub: 0.6 } },
    );
  });

  gsap.matchMedia().add("(min-width: 54rem)", () => {
    if (document.querySelector(".niche")) {
      gsap.to(".niche", {
        y: -20,
        ease: "none",
        scrollTrigger: { trigger: ".cover", start: "top top", end: "bottom top", scrub: 0.6 },
      });
    }
  });
}

function drawClosingRules(gsap: Gsap) {
  const trigger = { trigger: ".close", start: "top 72%", once: true };
  if (!document.querySelector(".close .fillet")) return;
  gsap.from(".close .fillet i:nth-child(odd)", { scaleX: 0, transformOrigin: "right", duration: 1.1, ease: "power2.inOut", scrollTrigger: trigger });
  gsap.from(".close .fillet i:nth-child(even)", { scaleY: 0, transformOrigin: "bottom", duration: 1.1, ease: "power2.inOut", scrollTrigger: trigger });
}

// The sketch line draws itself from left to right, once.
function drawSketches(gsap: Gsap) {
  gsap.utils.toArray<SVGGElement>(".sketch-line").forEach((line) => {
    gsap.fromTo(
      line,
      { clipPath: "inset(0% 100% 0% 0%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1.6,
        ease: "power2.inOut",
        scrollTrigger: { trigger: line.closest("svg"), start: "top 85%", once: true },
      },
    );
  });
}

// Gilt underlines under the key phrases draw in one after another, once.
function drawUnderlines(gsap: Gsap) {
  gsap.utils.toArray<HTMLElement>(".interlude-line").forEach((line) => {
    const marks = line.querySelectorAll(".hl");
    if (!marks.length) return;
    gsap.fromTo(
      marks,
      { backgroundSize: "0% 1px" },
      {
        backgroundSize: "100% 1px",
        duration: 1.1,
        ease: "power2.inOut",
        stagger: 0.3,
        delay: 0.35,
        scrollTrigger: { trigger: line, start: "top 85%", once: true },
      },
    );
  });
}

function followCursor(gsap: Gsap) {
  const targets = document.querySelectorAll<HTMLElement>("[data-cursor]");
  if (!targets.length) return;

  const seal = document.createElement("div");
  seal.className = "cursor-seal";
  seal.setAttribute("aria-hidden", "true");
  document.body.append(seal);

  const toX = gsap.quickTo(seal, "x", { duration: 0.3, ease: "power3" });
  const toY = gsap.quickTo(seal, "y", { duration: 0.3, ease: "power3" });
  addEventListener("pointermove", (event) => {
    toX(event.clientX);
    toY(event.clientY);
  }, { passive: true });

  targets.forEach((target) => {
    target.addEventListener("pointerenter", () => {
      seal.textContent = target.dataset.cursor ?? "";
      seal.dataset.on = "";
    });
    target.addEventListener("pointerleave", () => delete seal.dataset.on);
  });
}
