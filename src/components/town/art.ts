import { avenues, places, streets, type Place } from "./places";

// All scenery is painted once at the same pixel scale as the car.
export const origin = { x: 870, y: 540 };
const ink = "#263348",
  grass = "#96d45c",
  cream = "#fff1bb";
type Context = CanvasRenderingContext2D;
export function drawTown() {
  const map = document.createElement("canvas");
  map.width = 1740;
  map.height = 1130;
  const c = map.getContext("2d")!;
  c.translate(origin.x, origin.y);
  let seed = 97854;
  function rand(n: number) {
    seed = (seed * 16807) % 2147483647;
    return Math.floor((n * seed) / 2147483647);
  }
  function box(x: number, y: number, w: number, h: number, color: string) {
    c.fillStyle = color;
    c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }
  function oval(x: number, y: number, w: number, h: number, color: string) {
    for (let i = -h; i <= h; i++) {
      const r = Math.round(w * Math.sqrt(1 - (i * i) / (h * h)));
      box(x - r, y + i, 2 * r + 1, 1, color);
    }
  }
  function frame(x: number, y: number, w: number, h: number, color: string, outline = ink) {
    box(x, y, w, h, outline);
    box(x + 1, y + 1, w - 2, h - 2, color);
  }
  function tuft(x: number, y: number) {
    box(x, y, 4, 1, "#71b54b");
    box(x - 1, y - 2, 1, 2, "#71b54b");
    box(x + 1, y - 3, 1, 3, "#71b54b");
    box(x + 4, y - 2, 1, 2, "#71b54b");
  }
  function flowers(x: number, y: number, n: number) {
    for (let i = 0; i < n; i++) {
      const a = x + rand(16),
        b = y + rand(8);
      box(a, b, 2, 3, "#468841");
      box(a - 1, b - 1, 4, 2, ["#fff6ca", "#ff9456", "#fff6ca", "#f97d81"][rand(4)]);
      box(a, b - 2, 2, 2, "#ffdf53");
    }
  }
  function tree(x: number, y: number, pine = false) {
    const h = 20 + rand(9);
    oval(x + 5, y, 15, 5, "#559744");
    frame(x - 3, y - h, 7, h + 2, "#805036", "#433733");
    box(x - 1, y - 11, 2, 10, "#b67742");
    if (pine) {
      for (let k = 0; k < 3; k++) {
        const base = y - 6 - k * 10;
        for (let i = 0; i < 17; i++) {
          const r = Math.floor((17 - i) * (0.81 - 0.09 * k));
          box(x - r - 1, base - i, r * 2 + 3, 2, "#234d40");
          box(x - r, base - i - 1, r * 2 + 1, 2, "#26714c");
          box(x - r, base - i - 1, r, 2, k === 2 ? "#76bc4e" : "#45964a");
          if (i % 5 === 0) box(x - r, base - i - 1, 3, 1, "#92ce58");
        }
      }
      return;
    }
    const palette =
      rand(3) === 0
        ? ["#245b45", "#38864b", "#65ae42", "#98cc4b", "#c5e959"]
        : ["#1d5944", "#29794a", "#479e46", "#75c343", "#a8dd52"];
    const cy = y - h;
    const lobes = [
      [-8, 3, 8],
      [7, 3, 9],
      [-2, 6, 10],
      [0, -3, 13],
      [-8, -4, 7],
      [7, -5, 7],
      [0, -10, 8],
    ];
    for (const [dx, dy, r] of lobes) oval(x + dx, cy + dy, r + 1, r + 1, palette[0]);
    for (const [dx, dy, r] of lobes) {
      oval(x + dx, cy + dy, r, r, palette[1]);
      oval(x + dx - 1, cy + dy - 2, r - 1, r - 2, palette[2]);
      oval(x + dx - 2, cy + dy - 4, r - 3, r - 4, palette[3]);
      for (let j = 0; j < 5; j++)
        box(x + dx + rand(10) - 8, cy + dy + rand(6) - 7, 3, 2, palette[3 + rand(2)]);
    }
  }
  function bush(x: number, y: number) {
    oval(x, y, 9, 3, "#538d3b");
    for (let k = -6; k <= 6; k += 6) {
      oval(x + k, y - 3, 5, 5, "#367b40");
      oval(x + k, y - 5, 5, 4, "#61a839");
      oval(x + k - 1, y - 7, 3, 2, "#a9d94f");
    }
  }
  function fence(x: number, y: number, w: number) {
    box(x, y, w, 3, "#70b449");
    for (const dy of [-4, -8]) {
      box(x, y + dy, w, 3, "#8d5833");
      box(x, y + dy, w, 1, "#ffda8e");
    }
    for (let i = 0; i < w; i += 9) {
      frame(x + i, y - 11, 5, 12, "#d79550", "#774930");
      box(x + i + 1, y - 11, 3, 2, "#ffe4a4");
      box(x + i + 1, y - 8, 1, 7, "#f5b96d");
    }
  }
  box(-870, -540, 1740, 1130, grass);
  for (let k = 0; k < 7800; k++) {
    const x = rand(1740) - 870,
      y = rand(1130) - 540;
    oval(x, y, 4 + rand(18), 2 + rand(8), ["#a2da61", "#8ccd54", "#9cd659"][rand(3)]);
  }
  for (let i = 0; i < 26000; i++) {
    const x = rand(1740) - 870,
      y = rand(1130) - 540;
    if (!rand(5)) tuft(x, y);
    else box(x, y, rand(4) + 1, 2, rand(2) ? "#b6e96a" : "#81c34e");
    if (!rand(80)) flowers(x, y, 4);
  }
  // The banks have a blocky, irregular shoreline.
  function water(x: number) {
    return 94 + Math.round(6 * Math.sin(x / 49) + 4 * Math.cos(x / 20));
  }
  for (let x = -870; x < 870; x += 3) {
    const y = water(x);
    box(x, y - 6, 3, 53, "#539643");
    box(x, y - 4, 3, 48, "#b97844");
    box(x, y, 3, 44, "#7ee4cb");
    box(x, y + 3, 3, 37, "#3cc5c8");
    box(x, y + 7, 3, 29, "#32afcd");
    if (!rand(3)) box(x, y - 3, 3, 2, "#f8c975");
    if (!rand(2)) box(x, y + 1, 3, 1, "#ddfbe2");
    for (let j = 0; j < 2; j++) box(x, y + rand(36) + 3, rand(7) + 2, 1, rand(3) ? "#6bdedc" : "#d6fadd");
    if (!rand(9)) {
      oval(x, y + 36, 4, 2, "#227b80");
      oval(x, y + 35, 4, 2, "#7aba3f");
      box(x, y + 33, 2, 2, "#fff3af");
    }
  }
  for (let k = 0; k < 4; k++) {
    for (const a of avenues) {
      box(-531, a - 28 + k * 2, 1063, 57 - 4 * k, ["#7fb64b", "#b3a488", "#f3dfac", "#77777b"][k]);
    }
    for (const x of streets)
      box(x - 25 + 2 * k, -240, 51 - 4 * k, 505, ["#7fb64b", "#b3a488", "#f3dfac", "#77777b"][k]);
  }
  const road = "#666979";
  for (const x of streets) box(x - 18, -240, 37, 505, road);
  for (const a of avenues) box(-529, a - 21, 1059, 43, road);
  for (const a of avenues) {
    for (let x = -520; x < 522; x += 20) {
      if (streets.every((s) => Math.abs(x + 5 - s) > 29)) box(x, a - 1, 11, 2, "#fce5a1");
    }
    for (let x = -520; x < 529; x += 9) {
      if (streets.some((s) => Math.abs(x - s) < 25)) continue;
      for (const sign of [-1, 1]) {
        box(x, a + sign * 23, 1, 4, "#c2ab87");
        box(x, a + sign * 18, 9, 1, "#dcd9c5");
      }
    }
    for (let k = 0; k < 460; k++)
      box(rand(1050) - 525, a + rand(34) - 17, rand(3) + 1, 1, rand(2) ? "#737786" : "#595e70");
    for (const s of streets) {
      for (const edge of [-1, 1])
        for (let i = -15; i < 16; i += 5) box(s + edge * 28 - 3, a + i, 7, 3, "#ece8d6");
    }
  }
  for (const x of streets) {
    for (let y = -210; y < 235; y += 10) {
      if (Math.abs(y) < 29) continue;
      for (const edge of [-1, 1]) box(x + edge * 16, y, 1, 10, "#dcd9c5");
      if (y % 20 === 0) box(x - 1, y, 2, 10, "#fce5a1");
    }
    for (const sign of [-1, 1]) {
      const bx = x + sign * 23;
      box(bx - 2, 78, 5, 74, "#584c49");
      box(bx - 1, 78, 2, 74, "#eebd80");
      for (let i = 0; i <= 72; i += 12) frame(bx - 3, 76 + i, 7, 6, "#ffe0a9", "#664b39");
    }
  }
  function windowPane(x: number, y: number, w: number, h: number) {
    frame(x - 1, y - 1, w + 2, h + 2, "#e2c093", "#9a735a");
    frame(x, y, w, h, "#50839b");
    box(x + 1, y + 2, w - 2, 3, "#8dcbd3");
    box(x + 2, y + 5, 2, h - 6, "#609eb3");
    box(x + Math.floor(w / 2), y, 1, h, "#f9e6c6");
    box(x, y + 6, w, 1, "#f9e6c6");
    box(x - 2, y + h, w + 4, 2, "#fff3d0");
  }
  function door(x: number, y: number) {
    frame(x - 10, y - 22, 21, 23, "#a97244");
    frame(x - 8, y - 20, 17, 21, "#854a36");
    frame(x - 6, y - 18, 13, 9, "#83c9cf");
    box(x, y - 18, 1, 9, cream);
    box(x + 4, y - 7, 2, 2, "#ffda54");
    box(x - 12, y, 25, 3, "#998679");
    box(x - 12, y, 25, 1, "#fff4cd");
  }
  function roof(x: number, y: number, w: number, h: number, red: boolean) {
    const colors = red
      ? ["#64313a", "#ae4141", "#df6141", "#ff8551", "#ffb06a"]
      : ["#28384f", "#384c77", "#506b9c", "#6a8db6", "#9bbbc9"];
    for (let k = 0; k < h; k++) {
      const inset = Math.floor((h - k) * 0.64);
      box(x + inset, y + k, w - inset * 2, 1, colors[k % 5 === 4 ? 1 : 2]);
      if (k % 5 === 0) box(x + inset, y + k, w - inset * 2, 1, colors[3]);
      for (let j = inset + 2; j < w - inset - 1; j += 7) box(x + j, y + k, 1, 1, colors[k % 5 === 0 ? 4 : 1]);
      box(x + inset - 2, y + k, 3, 1, colors[0]);
      box(x + w - inset - 1, y + k, 3, 1, colors[0]);
      box(x + inset + 1, y + k, 2, 1, colors[4]);
    }
    box(x - 2, y + h, w + 4, 3, colors[0]);
    box(x, y + h, w, 1, colors[3]);
    box(x + h * 0.64 - 1, y - 2, w - h * 1.28 + 2, 3, colors[0]);
    box(x + h * 0.64, y - 1, w - h * 1.28, 2, colors[3]);
  }
  function shop(x: number, y: number, style: "post" | "bookshop" | "workshop" | "garage") {
    const garage = style === "garage" || style === "workshop";
    const trim = { post: "#de5442", bookshop: "#4c9380", workshop: "#efa036", garage: "#3b7398" }[style];
    frame(x - 52, y - 53, 105, 54, garage ? "#adc4ca" : "#ffda96");
    for (let i = 0; i < 6; i++) box(x - 51, y - 49 + i * 8, 103, 2, garage ? "#899cae" : "#eeb273");
    roof(x - 55, y - 66, 111, 16, style === "post" || style === "workshop");
    if (garage) {
      for (const side of [-1, 1]) {
        const start = x + side * 31 - 16;
        frame(start, y - 32, 33, 33, "#454d63");
        for (let i = 0; i < 5; i++) {
          box(start + 2, y - 30 + 5 * i, 29, 4, "#8091a4");
          box(start + 2, y - 30 + 5 * i, 29, 1, "#b4c9d4");
        }
        for (let i = 0; i < 3; i++) frame(start + 3 + 9 * i, y - 24, 9, 7, "#9edddd");
        frame(start + 10, y - 7, 13, 3, cream);
      }
    } else {
      for (const side of [-1, 1]) {
        const start = x + side * 31 - 15;
        frame(start, y - 30, 31, 24, "#386277");
        for (let i = 0; i < 7; i++) {
          const h = 6 + rand(8);
          box(start + 2 + i * 4, y - 8 - h, 3, h, ["#ffe29a", "#e8714e", "#85c987"][rand(3)]);
        }
        box(start + 14, y - 30, 2, 24, cream);
        box(start - 2, y - 7, 35, 3, "#aa6443");
      }
    }
    door(x, y);
    frame(x - 55, y - 45, 111, 12, ink);
    for (let i = 0; i < 13; i++) {
      const a = x - 52 + i * 8;
      box(a, y - 44, 8, 10, i % 2 ? cream : trim);
      box(a + 1, y - 34, 6, 3, i % 2 ? "#dfb67a" : trim);
    }
    frame(x - 19, y - 71, 39, 24, cream);
    frame(x - 17, y - 69, 35, 20, trim);
    if (style === "post") {
      frame(x - 12, y - 66, 25, 15, cream);
      for (let i = 0; i <= 10; i++) {
        const dy = Math.floor(i * 0.75);
        for (const k of [-1, 1]) box(x + (10 - i) * k, y - 65 + dy, 2, 2, ink);
      }
    } else if (style === "bookshop") {
      for (let i = -2; i < 3; i++) {
        frame(x + 5 * i - 2, y - 65 + Math.abs(i), 6, 13 - Math.abs(i), i % 2 ? "#ffc25e" : cream);
        box(x + 5 * i - 1, y - 56, 4, 1, ink);
      }
    } else if (style === "garage") {
      for (let i = -5; i <= 5; i++)
        for (const k of [-1, 1]) box(x + k * (12 - Math.abs(i)), y - 59 + i, 3, 2, cream);
      for (let i = -6; i <= 6; i++) box(x - Math.round(i * 0.45), y - 59 + i, 3, 2, cream);
    } else {
      for (let i = -5; i <= 5; i++) box(x + i, y - 59 - i, 4, 4, ink);
      oval(x + 6, y - 63, 5, 5, ink);
      box(x + 5, y - 68, 5, 5, trim);
      oval(x - 5, y - 54, 3, 3, ink);
      box(x - 6, y - 55, 2, 2, cream);
    }
  }
  function institute(x: number, y: number, style: "university" | "campus" | "gallery" | "lab") {
    const dome = style === "university" || style === "lab";
    const wall = style === "campus" ? "#df885b" : style === "gallery" ? "#ffcd72" : "#ffebb9";
    const trim = style === "university" ? "#bf5442" : style === "lab" ? "#4999b8" : "#43587c";
    for (const side of [-1, 1]) {
      const start = x + side * 38 - 23;
      frame(start, y - 53, 47, 54, wall);
      frame(start - 2, y - 58, 51, 8, trim);
      box(start, y - 57, 47, 2, cream);
      for (let j = 0; j < 2; j++) {
        for (let k = 0; k < 3; k++) windowPane(start + 4 + 14 * k, y - 46 + j * 22, 10, 15);
        box(start + 1, y - 27 + j * 22, 45, 3, "#b4764f");
      }
    }
    if (dome) {
      oval(x, y - 60, 26, 29, ink);
      oval(x, y - 60, 24, 28, trim);
      oval(x - 6, y - 66, 15, 19, style === "lab" ? "#79d5df" : "#ea8654");
      box(x - 2, y - 95, 4, 9, ink);
      oval(x, y - 94, 3, 3, "#ffc744");
      frame(x - 28, y - 68, 57, 9, cream);
    } else {
      for (let i = 0; i < 20; i++) {
        box(x - 2 * i, y - 83 + i, 4 * i + 1, 2, ink);
        if (i > 3) box(x - 2 * i + 6, y - 83 + i, 4 * i - 11, 1, wall);
      }
      oval(x, y - 70, 5, 5, ink);
      oval(x, y - 70, 4, 4, "#fbaa38");
    }
    frame(x - 29, y - 62, 59, 62, wall);
    frame(x - 31, y - 63, 63, 6, trim);
    frame(x - 24, y - 55, 49, 51, "#654744");
    for (let i = -1; i <= 1; i++) windowPane(x + 15 * i - 5, y - 50, 11, 16);
    frame(x - 28, y - 30, 57, 6, trim);
    for (const pos of [-25, -15, 15, 25]) {
      frame(x + pos - 3, y - 54, 7, 54, cream);
      box(x + pos - 1, y - 52, 2, 49, "#e7bc87");
      for (const h of [-56, -5]) frame(x + pos - 4, y + h, 9, 5, cream);
    }
    door(x, y);
    for (let j = 0; j < 3; j++) frame(x - 31 - j * 2, y + j * 3, 63 + j * 4, 4, "#ffe4ae");
  }
  function facade(p: Place) {
    const x = p.x,
      y = p.y - 46,
      house = p.style === "cottage",
      office = p.style === "office";
    const w = house ? 94 : office ? 106 : 116;
    const left = x - w / 2;
    box(x - 14, y, 29, 19, "#d7b579");
    for (let j = 0; j < 18; j += 6) for (let k = -13; k < 14; k += 9) box(x + k, y + j, 8, 5, "#f4deaa");
    oval(x + 4, y + 1, w / 2 + 6, 5, "#639c42");
    if (p.style === "post" || p.style === "bookshop" || p.style === "workshop" || p.style === "garage")
      shop(x, y, p.style);
    else if (p.style === "university" || p.style === "campus" || p.style === "gallery" || p.style === "lab")
      institute(x, y, p.style);
    else if (office) {
      for (let i = -1; i <= 1; i++) {
        const height = i === 0 ? 80 : i < 0 ? 48 : 57;
        const x0 = x + i * 34 - 18,
          top = y - height;
        frame(x0, top, 37, height, "#9aacc0");
        frame(x0 + 2, top + 1, 32, 8, "#e2e5d7");
        box(x0 + 3, top + 3, 30, 4, "#7b8b99");
        for (let r = top + 11; r < y - 10; r += 12) {
          frame(x0 + 3, r, 31, 10, "#306077");
          for (let v = 0; v < 4; v++) {
            box(x0 + 4 + v * 7, r + 1, 6, 7, v === 3 ? "#418ba1" : "#61bac5");
            box(x0 + 4 + v * 7, r + 1, 6, 2, "#b1eae1");
          }
          box(x0 + 2, r + 10, 33, 1, cream);
        }
        box(x0 + 1, y - 4, 35, 4, "#4a5466");
      }
      box(x + 9, y - 93, 2, 15, ink);
      box(x + 8, y - 94, 4, 3, "#f96c44");
      frame(x - 13, y - 84, 18, 9, "#d8e4dc");
      box(x - 11, y - 81, 14, 3, "#737f87");
      frame(x - 17, y - 21, 35, 22, "#f1ddad");
      door(x, y);
      frame(x - 20, y - 24, 41, 6, "#e79742");
      box(x - 18, y - 23, 37, 2, cream);
    } else {
      const tall = !house;
      const h = tall ? 48 : 34;
      frame(left, y - h, w, h, tall ? "#f3c389" : "#ffe5ae");
      for (let r = y - h + 2; r < y - 2; r += 5) {
        box(left + 2, r, w - 4, 1, tall ? "#e4a36b" : "#e8bb85");
        if (tall) for (let k = 0; k < 7; k++) box(left + rand(w - 6) + 2, r - 2, 4, 2, "#d99467");
      }
      box(left + 1, y - h + 1, w - 2, 6, "#bc7958");
      box(left + 1, y - 5, w - 2, 5, "#935643");
      box(left + 3, y - h, 4, h - 4, cream);
      box(left + w - 7, y - h, 4, h - 4, cream);
      for (const sign of [-1, 1]) {
        if (house) {
          windowPane(x + sign * 29 - 8, y - 23, 16, 14);
          box(x + sign * 29 - 10, y - 9, 20, 4, "#ad523c");
          flowers(x + sign * 29 - 8, y - 16, 7);
        } else
          for (let j = 0; j < 2; j++)
            for (const row of [0, 1]) windowPane(x + sign * (24 + j * 17) - 5, y - 39 + row * 19, 10, 12);
      }
      frame(x + 26, y - h - 34, 11, 22, "#ad5942");
      frame(x + 24, y - h - 36, 15, 5, "#d6794e");
      roof(left - 4, y - h - 23, w + 8, 26, house || p.style === "college");
      frame(x - 15, y - h - 5, 31, h + 5, house ? "#ffeabd" : "#feebbc");
      door(x, y);
      if (tall) {
        frame(x - 15, y - 72, 31, 48, "#ffe6b5");
        roof(x - 18, y - 84, 36, 13, p.style === "college");
        oval(x, y - 57, 10, 10, ink);
        oval(x, y - 57, 8, 8, "#fff7cf");
        box(x, y - 63, 2, 7, ink);
        box(x - 4, y - 57, 6, 2, ink);
        box(x, y - 98, 2, 15, ink);
        box(x + 2, y - 97, 10, 6, "#f05642");
        box(x + 9, y - 95, 6, 5, "#cd4239");
        frame(x - 18, y - 26, 37, 5, "#e7a34b");
        box(x - 16, y - 25, 33, 2, cream);
      } else {
        for (let k = 0; k < 23; k++) {
          box(x - k, y - 52 + k, 1 + k * 2, 2, ink);
          if (k > 3) box(x - k + 4, y - 51 + k, k * 2 - 7, 1, "#ffdfab");
        }
        oval(x, y - 37, 5, 5, ink);
        oval(x, y - 37, 4, 4, "#7ac4cc");
        box(x, y - 41, 1, 9, cream);
        for (const sign of [-1, 1]) {
          frame(x + sign * 14 - 2, y - 29, 5, 28, cream, "#8c5031");
        }
      }
    }
    for (const sign of [-1, 1]) {
      const edge = x + sign * 60;
      bush(edge, y - 2);
      bush(edge - sign * 10, y + 2);
      flowers(edge - 10, y - 6, 6);
      fence(sign < 0 ? x - 65 : x + 29, y + 12, 38);
    }
    frame(x + 21, y + 3, 3, 11, "#955b39");
    frame(x + 16, y, 12, 7, "#ec5b40");
    box(x + 18, y + 1, 8, 1, cream);
  }
  for (let i = -2; i <= 2; i++) {
    for (const row of avenues) {
      const cx = i * 210;
      for (let k = 0; k < (row === 264 ? 0 : 3); k++)
        for (let j = -3; j <= 3; j++) {
          tree(cx + j * 20 + rand(7) - 3, row - 186 + k * 21 + rand(8), !rand(3));
        }
      for (const sign of [-1, 1])
        for (let k = row === 264 ? 2 : 0; k < 4; k++) {
          tree(cx + sign * (61 + rand(10)), row - 126 + k * 21 + rand(6), k % 2 === 0);
        }
    }
  }
  for (const p of places) facade(p);
  for (let i = -2; i <= 2; i++) {
    const x = i * 210;
    for (const sign of [-1, 1]) {
      flowers(x + sign * 27, 39, 9);
      bush(x + sign * 44, 54);
      tree(x + sign * 62, 70, sign === 1);
      tree(x + sign * 47, 80);
      flowers(x + sign * 61, 78, 7);
    }
    if (i % 2 === 0) {
      fence(x - 26, 76, 54);
      for (const side of [-1, 1]) {
        frame(x + side * 13 - 1, 55, 3, 12, "#734333");
      }
      for (let j = 0; j < 3; j++) frame(x - 17, 51 + j * 5, 35, 5, "#d98a44", "#734333");
    } else {
      box(x - 13, 70, 26, 42, "#79543a");
      for (let j = 0; j < 8; j++) box(x - 13, 70 + j * 5, 26, 4, "#e2a764");
      for (const a of [-12, 10]) for (const b of [72, 105]) frame(x + a, b, 5, 6, "#ffdb91", "#78523e");
    }
    for (const row of avenues)
      for (const sign of [-1, 1]) {
        const a = x + sign * 74,
          b = row - 28;
        box(a - 3, b - 3, 7, 4, ink);
        box(a - 1, b - 22, 3, 20, ink);
        frame(a - 4, b - 28, 9, 10, "#ffdc75");
        box(a - 2, b - 26, 4, 5, "#fff5c2");
        box(a - 3, b - 30, 7, 2, ink);
      }
  }
  for (let i = 0; i < 3800; i++) {
    const x = rand(1720) - 860,
      y = rand(1090) - 510;
    if (Math.abs(x) > 555 || y > 325 || y < -427) tree(x, y, !rand(2));
  }
  return map;
}

export function car(c: Context, x: number, y: number, angle: number) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  const r = (x: number, y: number, w: number, h: number, color: string) => {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  };
  r(-18, -6, 38, 16, "#454257");
  r(-16, -10, 32, 20, ink);
  for (const a of [-13, 7]) for (const b of [-11, 7]) r(a, b, 7, 5, "#1d2332");
  r(-20, -6, 40, 13, ink);
  r(-18, -8, 35, 16, "#b63330");
  r(-19, -5, 38, 10, "#f75932");
  r(-16, -7, 32, 9, "#ff7542");
  r(-16, -7, 30, 2, "#ffa154");
  r(-12, -7, 21, 14, ink);
  r(-11, -6, 19, 11, "#427184");
  r(-10, -5, 17, 2, "#85c2cd");
  r(-7, -6, 10, 12, "#eb452a");
  r(-6, -6, 9, 9, "#ff6939");
  r(-6, -6, 9, 2, "#ffb261");
  r(7, -5, 2, 10, ink);
  r(16, -6, 2, 4, cream);
  r(16, 3, 2, 3, cream);
  r(-18, -6, 2, 4, "#ffce69");
  r(-18, 3, 2, 3, "#ffce69");
  r(-17, -7, 2, 14, "#642c39");
  r(-14, 7, 28, 1, "#ff7442");
  r(2, -10, 3, 3, "#ff6939");
  r(2, 7, 3, 3, "#ff6939");
  c.restore();
}
