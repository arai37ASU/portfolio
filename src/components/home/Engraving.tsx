"use client";

import { useEffect, useRef } from "react";
import { engraving } from "@content/engraving";

// A ribbon of fine lines, like the engraving on a banknote, runs through the open space on the
// cover and slowly flows. One point on its edge is marked at a time, like a reading on a chart,
// with a word beside it: a new one every few seconds, or wherever the pointer goes.
// Decorative: the same skills are listed as text further down the page.
type Point = { x: number; y: number };
type Box = { left: number; top: number; right: number; bottom: number };
type Mark = { at: number; side: 1 | -1; room: number; x: number; y: number; half: number; open: number; word: number; changing: boolean };

const GOLD = "214, 191, 166"; // --champagne
const IVORY = "245, 237, 227"; // --ivory
const TALL = 17; // half the height of a label
const TONES = 6;
const CELL = 4;
const FLOW = 0.26; // how fast the ribbon moves, in radians a second
const PAUSE = 4600; // how long each word stays when nobody is pointing

const gapTo = (b: Box, x: number, y: number) =>
  Math.hypot(Math.max(b.left - x, 0, x - b.right), Math.max(b.top - y, 0, y - b.bottom));

const smooth = (t: number) => {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
};

function bezier(p: Point[], t: number) {
  const u = 1 - t;
  const at = (k: "x" | "y") => u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k];
  const slope = (k: "x" | "y") => 3 * u * u * (p[1][k] - p[0][k]) + 6 * u * t * (p[2][k] - p[1][k]) + 3 * t * t * (p[3][k] - p[2][k]);
  const [dx, dy] = [slope("x"), slope("y")];
  const length = Math.hypot(dx, dy) || 1;
  return { x: at("x"), y: at("y"), nx: -dy / length, ny: dx / length };
}

export function Engraving() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const cover = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !cover || !ctx) return;

    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = () => matchMedia("(max-width: 53.75rem)").matches;

    let width = 0;
    let height = 0;
    let boxes: Box[] = [];
    let clear = new Float32Array(0); // how visible the lines are at each spot, worked out once
    let columns = 0;
    let spine: ReturnType<typeof bezier>[] = [];
    let marks: Mark[] = [];
    let fonts = { term: "", where: "" };
    let size = { lines: 0, reach: 0, near: 0, lead: 0, drop: 0 };
    let active = -1;
    let next = 0;
    let pointer: Point | null = null;
    let held = false; // a mark is under the pointer
    let twist = 0;
    let twistTo = 0;
    let flow = 0;
    let drawn = calm ? 1 : 0;
    let begun = calm;
    let frame = 0;
    let last = 0;
    let visible = true;
    let settle = 0;
    let turn = 0;
    let rest = 0;

    function widthOf(word: number) {
      const { term, where } = engraving[word];
      ctx!.font = fonts.term;
      const a = ctx!.measureText(term).width;
      ctx!.font = fonts.where;
      return Math.max(a, ctx!.measureText(where).width) / 2;
    }

    // The next word on the list that fits the space and isn't already showing in another.
    function deal(mark: Mark) {
      for (let i = 0; i < engraving.length; i++) {
        const word = (next + i) % engraving.length;
        if (widthOf(word) > mark.room || marks.some((o) => o !== mark && o.open > 0.05 && o.word === word)) continue;
        mark.word = word;
        mark.half = widthOf(word);
        Object.assign(mark, place(mark.at, mark.side, mark.half));
        next = (word + 1) % engraving.length;
        return;
      }
    }

    // How far the ribbon can ever reach from its spine at a given point.
    const swell = (i: number) => size.reach * (0.8 + 0.35 * Math.sin((i / (spine.length - 1)) * 5 + 1));

    // Where a label of this width sits: just outside the ribbon, clear of its widest swing.
    function place(at: number, side: number, half: number): Point {
      const p = spine[at];
      const away = side * (swell(at) + size.lead + Math.abs(p.nx) * half + Math.abs(p.ny) * TALL);
      return { x: p.x + p.nx * away, y: p.y + p.ny * away };
    }

    // The outermost line of the ribbon on one side, at this moment.
    function edge(at: number, side: number): Point {
      const p = spine[at];
      let most = -Infinity;
      for (let line = 0; line < size.lines; line++) most = Math.max(most, side * offsetOf(line, at));
      return { x: p.x + p.nx * most * side, y: p.y + p.ny * most * side };
    }

    function offsetOf(line: number, i: number) {
      const phase = (line / size.lines) * Math.PI * 1.15;
      return swell(i) * Math.cos(phase + (i / (spine.length - 1)) * 7.5 + twist - flow);
    }

    function build() {
      if (!canvas || !cover || !ctx) return;
      const origin = canvas.getBoundingClientRect();
      width = origin.width;
      height = origin.height;
      if (!width || !height) return;
      const stacked = small();
      const ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      const local = (r: DOMRect): Box => ({
        left: r.left - origin.left,
        right: r.right - origin.left,
        top: r.top - origin.top,
        bottom: r.bottom - origin.top,
      });
      const box = (selector: string) => local(cover.querySelector(selector)!.getBoundingClientRect());
      const [head, body, niche] = [box(".hero-head"), box(".hero-body"), box(".niche")];
      boxes = Array.from(cover.querySelectorAll(".hero-head .word"), (el) => local(el.getBoundingClientRect()));
      cover.querySelectorAll(".hero-fade").forEach((el) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        boxes.push(...Array.from(range.getClientRects(), local));
      });

      const display = getComputedStyle(cover.querySelector(".name i") ?? cover).fontFamily;
      fonts = {
        term: `italic 400 ${width < 480 ? 15 : stacked ? 17 : 21}px ${display}`,
        where: `400 ${stacked ? 10 : 11}px ${getComputedStyle(canvas).fontFamily}`,
      };

      let path: Point[];
      if (stacked) {
        const drop = body.top - head.bottom;
        const mid = head.bottom + drop / 2;
        path = [
          { x: -30, y: mid + drop * 0.34 },
          { x: niche.left * 0.5, y: mid + drop * 0.42 },
          { x: niche.left * 0.7, y: mid + drop * 0.02 },
          { x: width + 30, y: mid - drop * 0.1 },
        ];
        size = { lines: 20, reach: Math.min(48, drop * 0.18), near: 170, lead: 20, drop: 15 };
        boxes.push({ left: 0, right: width, top: body.top, bottom: height });
      } else {
        path = [
          { x: -40, y: height * 0.97 },
          { x: width * 0.72, y: height * 1.06 },
          { x: width * 0.44, y: height * 0.02 },
          { x: width + 40, y: height * 0.1 },
        ];
        size = { lines: 30, reach: Math.min(130, width * 0.09), near: 170, lead: 34, drop: 18 };
      }

      const samples = Math.ceil((stacked ? 2 : 1.5) * width * 0.16) + 60;
      spine = Array.from({ length: samples + 1 }, (_, i) => bezier(path, i / samples));

      // The lines fade out around the text and below the navigation.
      columns = Math.ceil(width / CELL);
      clear = new Float32Array(columns * Math.ceil(height / CELL));
      clear.forEach((_, i) => {
        const x = ((i % columns) + 0.5) * CELL;
        const y = (Math.floor(i / columns) + 0.5) * CELL;
        let gap = Infinity;
        for (const b of boxes) gap = Math.min(gap, gapTo(b, x, y));
        clear[i] = smooth((gap - 8) / 46) * smooth((y - 34) / 30);
      });

      // Labels go wherever there is open space beside the ribbon.
      const walls = [...boxes, niche];
      const spacing = stacked ? 70 : 150;
      const margin = stacked ? 8 : 24;
      const rise = stacked ? 10 : 36;
      const fits = ({ x, y }: Point, half: number) => {
        const label = { left: x - half, right: x + half, top: y - TALL, bottom: y + TALL };
        return (
          label.left > 12 && label.right < width - 12 && label.top > (stacked ? 20 : 62) && label.bottom < height - 18 &&
          walls.every((w) => w.right < label.left - margin || w.left > label.right + margin || w.bottom < label.top - rise || w.top > label.bottom + rise) &&
          spine.every((p, i) => i % 4 > 0 || gapTo(label, p.x, p.y) > swell(i) + 8)
        );
      };
      const found: Mark[] = [];
      for (let at = 0; at < spine.length; at += 3) {
        for (const side of [1, -1] as const) {
          const p = spine[at];
          const shore = { x: p.x + p.nx * side * swell(at) * 0.7, y: p.y + p.ny * side * swell(at) * 0.7 };
          // The marked point has to be on a part of the ribbon that can be seen.
          if (shore.x < 10 || shore.x > width - 10 || walls.some((w) => gapTo(w, shore.x, shore.y) < (stacked ? 4 : 30))) continue;
          let room = 0;
          for (let half = 34; half <= 130 && fits(place(at, side, half), half); half += 4) room = half;
          if (room) found.push({ at, side, room, ...place(at, side, room), half: room, open: 0, word: 0, changing: false });
        }
      }
      // The roomiest spots first, then back in order along the ribbon.
      marks = [];
      found
        .sort((a, b) => b.room - a.room)
        .forEach((o) => {
          if (marks.every((other) => Math.hypot(o.x - other.x, o.y - other.y) >= spacing)) marks.push(o);
        });
      marks.sort((a, b) => a.x - b.x);
      active = -1;
      if (calm) {
        // Nothing moves, so a few well-spaced labels are simply left showing.
        marks = marks.filter((_, i) => i % (stacked ? 3 : 2) === 0);
        marks.forEach((o) => {
          deal(o);
          o.open = 1;
        });
      }
      draw();
      wake();
    }

    function draw() {
      if (!ctx || !spine.length) return;
      ctx.clearRect(0, 0, width, height);
      const tones = Array.from({ length: TONES }, () => new Path2D());
      const end = (spine.length - 1) * drawn;
      for (let line = 0; line < size.lines; line++) {
        let from: Point | null = null;
        for (let i = 0; i <= end; i++) {
          const p = spine[i];
          const offset = offsetOf(line, i);
          const to = { x: p.x + p.nx * offset, y: p.y + p.ny * offset };
          if (from) {
            const tip = drawn < 1 ? smooth((end - i) / 40) : 1;
            const inside = to.x >= 0 && to.x < width && to.y >= 0 && to.y < height;
            const seen = inside ? clear[Math.floor(to.y / CELL) * columns + Math.floor(to.x / CELL)] : 0;
            const tone = Math.round(seen * tip * TONES) - 1;
            if (tone >= 0) {
              tones[tone].moveTo(from.x, from.y);
              tones[tone].lineTo(to.x, to.y);
            }
          }
          from = to;
        }
      }
      ctx.lineWidth = 0.8;
      tones.forEach((path, i) => {
        ctx.strokeStyle = `rgba(${GOLD}, ${(0.34 * (i + 1)) / TONES})`;
        ctx.stroke(path);
      });

      ctx.textBaseline = "alphabetic";
      for (const o of marks) {
        if (o.open < 0.01) continue;
        // A dot on the moving edge, then a fine line out to the label, then the words.
        const dot = edge(o.at, o.side);
        const near = {
          x: Math.min(o.x + o.half + 9, Math.max(o.x - o.half - 9, dot.x)),
          y: Math.min(o.y + TALL + 5, Math.max(o.y - TALL - 3, dot.y)),
        };
        const reach = smooth((o.open - 0.12) / 0.5);
        ctx.strokeStyle = `rgba(${GOLD}, 0.75)`;
        ctx.beginPath();
        ctx.moveTo(dot.x, dot.y);
        ctx.lineTo(dot.x + (near.x - dot.x) * reach, dot.y + (near.y - dot.y) * reach);
        ctx.stroke();
        ctx.fillStyle = `rgb(${GOLD})`;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, 2.6 * smooth(o.open / 0.3), 0, Math.PI * 2);
        ctx.fill();

        const alpha = smooth((o.open - 0.5) / 0.45);
        if (!alpha) continue;
        const { term, where } = engraving[o.word];
        const right = o.x < spine[o.at].x; // labels on the left of the ribbon line up toward it
        const x = right ? o.x + o.half : o.x - o.half;
        ctx.textAlign = right ? "right" : "left";
        ctx.font = fonts.term;
        ctx.fillStyle = `rgba(${IVORY}, ${alpha})`;
        ctx.fillText(term, x, o.y);
        ctx.font = fonts.where;
        ctx.fillStyle = `rgba(${GOLD}, ${alpha * 0.9})`;
        ctx.fillText(where, x, o.y + size.drop);
      }
    }

    // From the pointer to a mark: either its label or its point on the ribbon.
    function farFrom(o: Mark) {
      if (!pointer) return Infinity;
      const p = spine[o.at];
      return Math.min(Math.hypot(o.x - pointer.x, o.y - pointer.y), Math.hypot(p.x - pointer.x, p.y - pointer.y));
    }

    function choose() {
      if (!pointer) return;
      let best = -1;
      let closest = size.near;
      marks.forEach((o, i) => {
        // The one showing holds on a little longer, so words don't flicker.
        const d = farFrom(o) - (i === active ? 24 : 0);
        if (d < closest) [closest, best] = [d, i];
      });
      held = best >= 0;
      if (held) show(best);
    }

    function show(index: number) {
      if (index === active) return;
      active = index;
      const o = marks[index];
      if (o && o.open < 0.3) deal(o);
      wake();
    }

    function tick(now: number) {
      frame = 0;
      const dt = Math.min(50, now - last) / 16.7;
      last = now;
      flow += (FLOW * dt) / 60;
      marks.forEach((o, i) => {
        // To change its word, a label fades, swaps, and comes back.
        if (o.changing && o.open < 0.46) {
          o.changing = false;
          deal(o);
        }
        const goal = i !== active ? 0 : o.changing ? 0.4 : 1;
        o.open += (goal - o.open) * (1 - Math.pow(goal ? 0.91 : 0.88, dt));
        if (Math.abs(goal - o.open) < 0.004) o.open = goal;
      });
      twist += (twistTo - twist) * (1 - Math.pow(0.95, dt));
      if (begun && drawn < 1) drawn = Math.min(1, drawn + dt * (0.004 + (1 - drawn) * 0.02));
      draw();
      wake(); // stops by itself when the cover scrolls out of view
    }

    function wake() {
      if (frame || !visible || calm) return;
      frame = requestAnimationFrame(tick);
    }

    function move(event: PointerEvent) {
      const box = canvas!.getBoundingClientRect();
      pointer = { x: event.clientX - box.left, y: event.clientY - box.top };
      clearTimeout(rest);
      begun = true;
      twistTo = (pointer.x / width - 0.5) * 0.9;
      if (event.type === "pointerdown" && active >= 0) {
        // A tap or click near a label asks for another word.
        const o = marks[active];
        if (farFrom(o) < size.near) o.changing = true;
      }
      choose();
      // A finger doesn't hover, so after a tap the ribbon goes back to choosing for itself.
      if (event.pointerType !== "mouse") rest = window.setTimeout(() => (held = false), PAUSE);
    }

    // With nobody pointing, a different point takes its turn.
    function wander() {
      if (held || !visible || drawn < 0.9 || !marks.length) return;
      const index = (active + 1 + (turn++ % 2)) % marks.length;
      if (index === active) marks[index].changing = true;
      show(index);
    }

    function leave(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      held = false;
    }

    const resize = new ResizeObserver(build);
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });

    let gone = false;
    let turns = 0;
    document.fonts.ready.then(() => {
      if (gone) return;
      resize.observe(canvas);
      view.observe(canvas);
      if (calm) return;
      cover.addEventListener("pointermove", move, { passive: true });
      cover.addEventListener("pointerdown", move, { passive: true });
      cover.addEventListener("pointerleave", leave);
      settle = window.setTimeout(() => {
        build(); // by now the opening has moved everything into place
        begun = true;
      }, 1500);
      turns = window.setInterval(wander, PAUSE);
    });

    return () => {
      gone = true;
      resize.disconnect();
      view.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(settle);
      clearTimeout(rest);
      clearInterval(turns);
      cover.removeEventListener("pointermove", move);
      cover.removeEventListener("pointerdown", move);
      cover.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={ref} className="engraving" aria-hidden="true" />;
}
