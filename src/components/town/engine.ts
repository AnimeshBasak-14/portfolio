import { car, drawTown, origin } from "./art";
import { avenues, places, streets, type Place } from "./places";

type Point = { x: number; y: number };
const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n));
const nearest = (n: number, values: number[]) =>
  values.reduce((a, b) => (Math.abs(a - n) < Math.abs(b - n) ? a : b));
export function startEngine(
  canvas: HTMLCanvasElement,
  labels: HTMLElement,
  marker: HTMLElement,
  keys: Set<string>,
  arrived: (place: Place) => void,
  nearby: (place: Place | undefined) => void,
) {
  const scene = drawTown();
  const ctx = canvas.getContext("2d")!;
  const player = { x: 0, y: 0, angle: 0 };
  const signs = Array.from(labels.children) as HTMLElement[];
  let width = 0,
    height = 0,
    scale = 1,
    focusY = 0,
    left = 0,
    top = 0;
  let dirty = true,
    previousWave = -1;
  let last = 0,
    animation = 0;
  let destination: Place | undefined, active: Place | undefined;
  let route: Point[] = [];
  const reduced = window.matchMedia("(prefers-reduced-motion:reduce)");
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const portrait = width < height * 0.81;
    const clearance = width > 820 ? 161 : 126;
    const ideal = portrait ? width / 262 : width / 629;
    scale = Math.max(width / 1500, height / 650, Math.min(ideal, (height * 0.67 - clearance) / 152));
    if (height < 510) scale = Math.max(width / 1200, height / 395);
    focusY = Math.min(height * 0.7, Math.max(height * (portrait ? 0.535 : 0.625), clearance + 152 * scale));
    dirty = true;
    canvas.width = Math.ceil(width / scale);
    canvas.height = Math.ceil(height / scale);
    ctx.imageSmoothingEnabled = false;
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  // Follow the street network. A vertical street connects every pair of avenues.
  function travel(place: Place) {
    keys.clear();
    const { x, y } = player;
    const column = nearest(x, streets);
    const row = nearest(y, avenues);
    const startOnStreet = Math.abs(x - column) <= 15 && Math.abs(y - row) > 15;
    route = [];
    if (startOnStreet) route.push({ x: column, y }, { x: column, y: place.y });
    else {
      route.push({ x, y: row });
      if (place.y !== row) {
        const via = streets.reduce((best, s) => {
          const cost = (v: number) => Math.abs(v - x) + Math.abs(v - place.x);
          return cost(s) < cost(best) ? s : best;
        });
        route.push({ x: via, y: row }, { x: via, y: place.y });
      }
    }
    route.push({ x: place.x, y: place.y });
    destination = place;
    if (reduced.matches) {
      dirty = true;
      player.x = place.x;
      player.y = place.y;
      route = [];
    }
  }
  function drive(dt: number) {
    const dx = Number(keys.has("right")) - Number(keys.has("left"));
    const dy = Number(keys.has("down")) - Number(keys.has("up"));
    const speed = dt * 126;
    let mx = 0,
      my = 0;
    if (dx || dy) {
      destination = undefined;
      route = [];
      // Remember the latest direction so held turns take effect at the junction.
      const column = nearest(player.x, streets),
        row = nearest(player.y, avenues);
      const vertical = ["up", "down"].includes(Array.from(keys).pop()!);
      const canTurnY = Math.abs(player.x - column) <= Math.max(speed, 6);
      const canTurnX = Math.abs(player.y - row) <= Math.max(speed, 6);
      if (dy && canTurnY && (vertical || !dx || !canTurnX)) {
        player.x = column;
        my = dy * speed;
      } else if (dx && canTurnX) {
        player.y = row;
        mx = dx * speed;
      } else if (
        dy &&
        canTurnX &&
        ((dy < 0 && row !== avenues[0]) || (dy > 0 && row !== avenues[avenues.length - 1]))
      ) {
        // From a front door, take the closest side street to the next block.
        mx = Math.sign(column - player.x) * speed;
      } else if (dx && !canTurnX) {
        my = Math.sign(row - player.y) * speed;
      }
    } else if (destination) {
      const target = route[0];
      if (!target) {
        const stop = destination;
        destination = undefined;
        arrived(stop);
      } else {
        const distance = Math.hypot(target.x - player.x, target.y - player.y);
        const fraction = Math.min(1, (dt * 240) / Math.max(distance, 0.001));
        mx = (target.x - player.x) * fraction;
        my = (target.y - player.y) * fraction;
        if (distance < 0.001 || fraction === 1) route.shift();
      }
    }
    if (mx || my) {
      dirty = true;
      const heading = Math.atan2(my, mx);
      const diff = heading - player.angle;
      player.angle += Math.atan2(Math.sin(diff), Math.cos(diff)) * Math.min(dt * 17, 1);
      player.x = clamp(player.x + mx, -498, 498);
      player.y = clamp(player.y + my, -240, 264);
    }
    const near = places.find((p) => Math.hypot(p.x - player.x, p.y - player.y) < 60);
    if (active !== near) {
      active = near;
      nearby(near);
    }
  }
  function frame(now: number) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    drive(dt);
    animation = requestAnimationFrame(frame);
    const wave = reduced.matches ? 0 : Math.round(Math.sin(now / 330) * 2);
    if (!dirty && previousWave === wave) return;
    previousWave = wave;
    const w = canvas.width,
      h = canvas.height;
    const cameraX = clamp(player.x, -origin.x + w / 2, origin.x - w / 2);
    const cameraY = clamp(
      player.y + h / 2 - (focusY * h) / height,
      -origin.y + h / 2,
      scene.height - origin.y - h / 2,
    );
    left = Math.round(w / 2 - cameraX);
    top = Math.round(h / 2 - cameraY);
    ctx.drawImage(scene, left - origin.x, top - origin.y);
    // Light catches the ripples on the river between bridges.
    ctx.fillStyle = "#e2fffc";
    for (let i = -2; i <= 2; i++) {
      for (let j = 0; j < 4; j++) {
        const a = left + i * 210 + j * 29 - 44 + wave,
          b = top + 110 + ((j * 7) % 17);
        ctx.fillRect(a, b, 5 + wave, 1);
        if (j === 2 && wave > 0) ctx.fillRect(a + 3, b - 2, 1, 5);
      }
    }
    const x = Math.round(player.x) + left,
      y = Math.round(player.y) + top;
    car(ctx, x, y, player.angle);
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = "#2c2631";
      ctx.fillRect(x - 7 + i, y - 32 + i + wave, 15 - 2 * i, 4);
    }
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = "#ffda48";
      ctx.fillRect(x - 6 + i, y - 31 + i + wave, 13 - 2 * i, 2);
    }
    if (!dirty) return;
    dirty = false;
    const carY = (y * height) / h;
    canvas.parentElement!.style.setProperty("--car-y", carY + "px");
    for (let i = 0; i < places.length; i++) {
      const p = places[i],
        el = signs[i];
      const u = ((p.x + left) * width) / w,
        v = ((p.y + top - 152) * height) / h;
      const clearTop = height < 510 ? Math.min(117, height * 0.29) : width > 820 ? 151 : 118;
      const belowControls = v > height - 110 && (u < width * 0.34 || u > width * 0.78);
      const underAction = v > carY + 45 && v < carY + 150 && Math.abs(u - width / 2) < 190;
      const visible =
        u > 55 && u < width - 55 && v >= clearTop && v < height - 125 && !belowControls && !underAction;
      el.hidden = !visible;
      if (visible)
        el.style.transform =
          "translate(" + Math.round(u) + "px," + Math.round(v) + "px) translate(-50%,-100%)";
    }
    marker.style.left = ((player.x + 535) / 1070) * 100 + "%";
    marker.style.top = ((player.y + 310) / 645) * 100 + "%";
  }
  animation = requestAnimationFrame(frame);
  function buildingAt(px: number, py: number) {
    const x = (px * canvas.width) / width - left,
      y = (py * canvas.height) / height - top;
    return places.find((p) => Math.abs(p.x - x) < 62 && y >= p.y - 144 && y <= p.y - 28);
  }
  function paintOverview(overview: HTMLCanvasElement) {
    const context = overview.getContext("2d")!;
    context.drawImage(scene, 560 - origin.x, 454 - origin.y);
    const x = 560 + player.x,
      y = 454 + player.y;
    context.beginPath();
    context.arc(x, y, 24, 0, Math.PI * 2);
    context.fillStyle = "#fff6c7";
    context.fill();
    context.lineWidth = 4;
    context.strokeStyle = "#202638";
    context.stroke();
    car(context, x, y, player.angle);
  }
  return {
    travel,
    buildingAt,
    paintOverview,
    cancel() {
      destination = undefined;
      route = [];
      keys.clear();
    },
    dispose() {
      cancelAnimationFrame(animation);
      observer.disconnect();
    },
  };
}
