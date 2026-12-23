"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  CornerDownLeft,
  Map,
  Maximize,
  Minimize,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { avenues, findPlace, places, streets, type Place, type Stop } from "./places";
import { startEngine } from "./engine";
import { Details } from "./Details";

const directions: Record<string, string> = {
  arrowup: "up",
  arrowdown: "down",
  arrowleft: "left",
  arrowright: "right",
  w: "up",
  s: "down",
  a: "left",
  d: "right",
};
const portrait = [
  ".....#######....",
  "...##########...",
  "..##HHHHH#####..",
  "..#HH#########..",
  ".####SSSSSS###..",
  ".###SSSSSSSS##..",
  ".##S##SSSS##S#..",
  ".#S####SS####S#.",
  ".#S#WM####WM#S#.",
  ".SS####SS####SS.",
  "..#SSSSssSSSS#..",
  "...#SSS##SSS#...",
  "....##ssss##....",
  "...#BB####BB#...",
  "..#BBBWssWBBB#..",
  ".#BB#BBWWBB#BB#.",
];
const pixels: Record<string, string> = {
  "#": "#242236",
  H: "#443449",
  S: "#eba46d",
  s: "#c9754c",
  W: "#fff8d9",
  B: "#3975a3",
  M: "#444157",
};
function Portrait() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" shapeRendering="crispEdges">
      {portrait.map((line, y) =>
        Array.from(line).map((char, x) =>
          char === "." ? null : <rect key={x} x={x} y={y} width="1" height="1" fill={pixels[char]} />,
        ),
      )}
    </svg>
  );
}

export function Town({ mailEnabled }: { mailEnabled: boolean }) {
  const overview = useRef<HTMLCanvasElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const labels = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const engine = useRef<ReturnType<typeof startEngine>>();
  const dialog = useRef<HTMLDialogElement>(null);
  const keys = useRef(new Set<string>());
  const [stop, setStop] = useState<Stop | "map" | null>(null);
  const [near, setNear] = useState<Place>();
  const [target, setTarget] = useState<Place>();
  const [supportsFull, setSupportsFull] = useState(false);
  const [full, setFull] = useState(false);
  const [sound, setSound] = useState(false);
  const audio = useRef<AudioContext>();
  const enabled = useRef(false);
  function chime() {
    const ac = audio.current;
    if (!enabled.current || !ac) return;
    [523, 659, 784].forEach((f, i) => {
      const osc = ac.createOscillator(),
        gain = ac.createGain(),
        t = ac.currentTime + i * 0.075;
      osc.type = "triangle";
      osc.frequency.value = f;
      gain.gain.setValueAtTime(0.08, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      osc.connect(gain).connect(ac.destination);
      osc.start(t);
      osc.stop(t + 0.19);
    });
  }
  function open(id: Stop | "map") {
    engine.current?.cancel();
    setTarget(undefined);
    if (location.hash || history.state?.townDialog)
      history.replaceState({ townDialog: !!history.state?.townDialog }, "", "#" + id);
    else history.pushState({ townDialog: true }, "", "#" + id);
    setStop(id);
  }
  function close() {
    if (history.state?.townDialog) history.back();
    else history.replaceState(null, "", location.pathname + location.search);
    setStop(null);
  }
  function travel(id: Stop) {
    const p = findPlace(id);
    if (!p) return;
    if (location.hash)
      history.replaceState(
        { townDialog: !!history.state?.townDialog },
        "",
        location.pathname + location.search,
      );
    setStop(null);
    if (!engine.current) {
      open(id);
      return;
    }
    setTarget(p);
    engine.current.travel(p);
  }
  useEffect(() => {
    setSupportsFull(!!document.fullscreenEnabled);
    const current = startEngine(
      canvas.current!,
      labels.current!,
      dot.current!,
      keys.current,
      (p) => open(p.id),
      setNear,
    );
    engine.current = current;
    function sync() {
      const hash = location.hash.slice(1);
      current.cancel();
      setTarget(undefined);
      setStop(hash === "map" ? "map" : (findPlace(hash)?.id ?? null));
    }
    sync();
    const clear = () => keys.current.clear();
    const fullscreen = () => setFull(!!document.fullscreenElement);
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    window.addEventListener("blur", clear);
    document.addEventListener("fullscreenchange", fullscreen);
    return () => {
      current.dispose();
      engine.current = undefined;
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
      window.removeEventListener("blur", clear);
      document.removeEventListener("fullscreenchange", fullscreen);
      void audio.current?.close();
      audio.current = undefined;
    };
  }, []);
  useEffect(() => {
    const el = dialog.current!;
    if (stop) {
      if (!el.open) el.showModal();
      el.scrollTop = 0;
      if (overview.current) engine.current?.paintOverview(overview.current);
      chime();
    } else el.close();
  }, [stop]);
  useEffect(() => {
    function down(e: KeyboardEvent) {
      if (stop || e.metaKey || e.altKey || e.ctrlKey) return;
      const key = e.key.toLowerCase(),
        dir = directions[key];
      if (dir) {
        e.preventDefault();
        if (document.activeElement instanceof HTMLButtonElement) document.activeElement.blur();
        setTarget(undefined);
        keys.current.add(dir);
      } else if (key === "m") open("map");
      else if (key === "escape") {
        engine.current?.cancel();
        setTarget(undefined);
      } else if ((key === "enter" || key === " ") && near && !(e.target as HTMLElement).closest("button,a")) {
        e.preventDefault();
        open(near.id);
      }
    }
    function up(e: KeyboardEvent) {
      keys.current.delete(directions[e.key.toLowerCase()]);
    }
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [near, stop]);
  const selected = stop ? findPlace(stop) : null;
  const Icon = selected?.icon ?? Map;
  return (
    <div className="town">
      <a className="sr-only focus:not-sr-only skip-town" href="/profile">
        Skip driving and read my portfolio
      </a>
      <canvas
        ref={canvas}
        onClick={(e) => {
          const p = engine.current?.buildingAt(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
          if (p) travel(p.id);
        }}
        onPointerMove={(e) => {
          e.currentTarget.style.cursor = engine.current?.buildingAt(
            e.nativeEvent.offsetX,
            e.nativeEvent.offsetY,
          )
            ? "pointer"
            : "default";
        }}
        aria-label="Drive with the arrow keys or WASD. Press Enter at a building or choose a destination on the map."
      />
      <div className="landmarks" ref={labels}>
        {places.map((p) => (
          <button
            hidden
            key={p.id}
            tabIndex={-1}
            className="sign"
            onClick={() => travel(p.id)}
            aria-label={"Drive to " + p.title}
          >
            <p.icon size={18} strokeWidth={2.6} />
            {p.title}
          </button>
        ))}
      </div>
      <header className="hud">
        <h1>
          <button className="identity bezel" onClick={() => open("home")}>
            <span className="avatar">
              <Portrait />
            </span>
            <span>
              <span>Animesh Basak</span>
              <span className="role">Ph.D. Scholar · IIT Roorkee</span>
            </span>
          </button>
        </h1>
        <nav aria-label="Town controls">
          <button
            className="bezel toggle"
            title={sound ? "Mute sound" : "Enable sound"}
            aria-label={sound ? "Mute sound" : "Enable sound"}
            aria-pressed={sound}
            onClick={() => {
              if (!audio.current) audio.current = new AudioContext();
              void audio.current.resume();
              enabled.current = !sound;
              setSound(!sound);
              chime();
            }}
          >
            {sound ? <Volume2 /> : <VolumeX />}
          </button>
          {supportsFull && (
            <button
              className="bezel toggle expand"
              aria-label={full ? "Exit fullscreen" : "Fullscreen"}
              title={full ? "Exit fullscreen" : "Fullscreen"}
              onClick={() => {
                if (document.fullscreenEnabled)
                  void (
                    full ? document.exitFullscreen() : document.documentElement.requestFullscreen()
                  ).catch(() => {});
              }}
            >
              {full ? <Minimize /> : <Maximize />}
            </button>
          )}
          <button className="bezel map-button" onClick={() => open("map")}>
            <Map /> Map
          </button>
        </nav>
      </header>
      <div className="controls bezel">
        <div className="drive-keys">
          {[ArrowLeft, ArrowUp, ArrowDown, ArrowRight].map((Key, i) => (
            <kbd key={i}>
              <Key size={15} strokeWidth={3} />
            </kbd>
          ))}{" "}
          Drive
        </div>
        <button disabled={!near} onClick={() => near && open(near.id)}>
          <kbd>
            <CornerDownLeft size={16} />
          </kbd>{" "}
          Enter
        </button>
        <button onClick={() => open("map")}>
          <kbd>M</kbd> Map
        </button>
      </div>
      <div className="touch-pad">
        {(
          [
            ["left", ArrowLeft],
            ["up", ArrowUp],
            ["down", ArrowDown],
            ["right", ArrowRight],
          ] as const
        ).map(([key, Arrow]) => (
          <button
            key={key}
            className={"bezel " + key}
            aria-label={"Drive " + key}
            onPointerDown={(e) => {
              e.preventDefault();
              e.currentTarget.setPointerCapture(e.pointerId);
              keys.current.add(key);
              setTarget(undefined);
            }}
            onPointerUp={() => keys.current.delete(key)}
            onLostPointerCapture={() => keys.current.delete(key)}
          >
            <Arrow />
          </button>
        ))}
      </div>
      <button className="minimap bezel" aria-label="Open town map" onClick={() => open("map")}>
        <span className="map-land">
          <span className="water" />
          {streets.map((x) => (
            <span key={x} className="street" style={{ left: (x + 535) / 10.7 + "%" }} />
          ))}
          {avenues.map((y) => (
            <span key={y} className="avenue" style={{ top: (y + 310) / 6.45 + "%" }} />
          ))}
          {places.map((p) => (
            <span
              className="point"
              key={p.id}
              style={{ left: (p.x + 535) / 10.7 + "%", top: (p.y + 235) / 6.45 + "%" }}
            />
          ))}
          <span className="player-dot" ref={dot} />
        </span>
      </button>
      <div className="action" aria-live="polite" aria-atomic="true">
        {target ? (
          <button
            className="bezel"
            onClick={() => {
              engine.current?.cancel();
              setTarget(undefined);
            }}
          >
            Driving to {target.title} <X size={16} />
          </button>
        ) : near ? (
          <button className="bezel" onClick={() => open(near.id)}>
            Enter {near.title} <CornerDownLeft size={18} />
          </button>
        ) : null}
      </div>
      <dialog
        ref={dialog}
        className={"town-dialog" + (stop === "map" ? " atlas" : "")}
        aria-labelledby="section-title"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <section>
          <header>
            <Icon size={26} />
            <h2 id="section-title">{selected?.title ?? "Town map"}</h2>
            <button aria-label="Close" onClick={close}>
              <X />
            </button>
          </header>
          <div className="inside" key={stop}>
            {stop === "map" ? (
              <>
                <p>
                  Choose a stop for an automatic drive. Use the arrows or WASD to steer and Enter to go
                  inside.
                </p>
                <div className="directory">
                  <canvas ref={overview} width={1120} height={766} aria-hidden="true" />
                  {places.map((p) => (
                    <button
                      key={p.id}
                      style={{ left: (p.x + 560) / 11.2 + "%", top: (p.y + 302) / 7.66 + "%" }}
                      onClick={() => travel(p.id)}
                    >
                      <p.icon size={19} />
                      {p.title}
                    </button>
                  ))}
                </div>
                <a className="outlink" href="/profile">
                  <BookOpen size={18} />
                  Read the full portfolio
                </a>
              </>
            ) : selected ? (
              <Details id={selected.id} visit={travel} mailEnabled={mailEnabled} />
            ) : null}
          </div>
          {selected && (
            <footer>
              <button onClick={close}>Resume driving</button>
              <button onClick={() => open("map")}>
                <Map size={17} /> Map
              </button>
            </footer>
          )}
        </section>
      </dialog>
      <noscript>
        <a href="/profile">Read Animesh Basak’s portfolio</a>
      </noscript>
    </div>
  );
}
