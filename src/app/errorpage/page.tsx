"use client";

import { useRef, type CSSProperties } from "react";

type Face = "nose" | "tail" | "side" | "far" | "top" | "bottom";
const FACES: Face[] = ["nose", "tail", "side", "far", "top", "bottom"];

const BODY = "#6366F1";
const GLASS = "#090F1D";
const LAV = "#A5B4FC";
const DARK = "#151D2E";
const LINE = "#293449";

const BODY_SIDE =
  `linear-gradient(180deg,transparent 0 58%,rgba(9,15,29,.28) 58% 63%,transparent 63% 100%),` +
  `linear-gradient(90deg,transparent 0 33%,rgba(9,15,29,.55) 33% 34%,transparent 34% 66%,rgba(9,15,29,.55) 66% 67%,transparent 67% 100%),` +
  BODY;

const CABIN_SIDE =
  `linear-gradient(180deg,${BODY} 0 14%,transparent 14% 90%,${BODY} 90% 100%),` +
  `linear-gradient(90deg,${BODY} 0 7%,${GLASS} 7% 47%,${BODY} 47% 53%,${GLASS} 53% 93%,${BODY} 93% 100%)`;

const CABIN_END =
  `linear-gradient(180deg,${BODY} 0 12%,transparent 12% 88%,${BODY} 88% 100%),` +
  `linear-gradient(90deg,${BODY} 0 7%,${GLASS} 7% 93%,${BODY} 93% 100%)`;

type BoxProps = {
  w: number;
  h: number;
  d: number;
  x?: number;
  y?: number;
  z?: number;
  color: string;
  faces?: Partial<Record<Face, string>>;
  className?: string;
};

function Box({ w, h, d, x = 0, y = 0, z = 0, color, faces, className = "" }: BoxProps) {
  const style = {
    "--w": `${w}px`,
    "--h": `${h}px`,
    "--d": `${d}px`,
    "--x": `${x}px`,
    "--y": `${y}px`,
    "--z": `${z}px`,
  } as CSSProperties;

  return (
    <div className={`bc-box ${className}`} style={style}>
      {FACES.map((f) => (
        <i key={f} className={`bc-face bc-${f}`} style={{ background: faces?.[f] ?? color }} />
      ))}
    </div>
  );
}

const PUFFS = [
  { d: "-0.2s", dx: "90px" },
  { d: "-0.9s", dx: "120px" },
  { d: "-1.6s", dx: "75px" },
  { d: "-2.3s", dx: "110px" },
  { d: "-2.9s", dx: "95px" },
];

const SPARKS = [
  { d: "0s", dx: "24px", dy: "-18px", dz: "18px" },
  { d: "-0.3s", dx: "32px", dy: "8px", dz: "-6px" },
  { d: "-0.6s", dx: "-20px", dy: "14px", dz: "22px" },
  { d: "-0.9s", dx: "10px", dy: "-24px", dz: "10px" },
];

const WHEELS = [
  { x: -72, z: 52 },
  { x: -72, z: -52 },
  { x: 72, z: -52 },
];

const css = `
.bc-stage{--s:1;position:relative;display:grid;place-items:center;width:100%;height:calc(360px * var(--s))}
.bc-fit{position:relative;flex:none;width:640px;height:360px;perspective:1100px;transform:scale(var(--s))}
@media (max-width:700px){.bc-stage{--s:.7}}
@media (max-width:480px){.bc-stage{--s:.52}}

.bc-tilt{position:absolute;left:50%;top:52%;width:0;height:0;transform-style:preserve-3d;
  transform:rotateX(calc(-16deg + var(--tx,0deg))) rotateY(calc(-34deg + var(--ty,0deg)));
  transition:transform .2s ease-out}
.bc-sway{position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d;animation:bc-sway 9s ease-in-out infinite alternate}
@keyframes bc-sway{from{transform:rotateY(-9deg)}to{transform:rotateY(9deg)}}

.bc-plane{position:absolute}
.bc-road{left:-310px;top:-170px;width:620px;height:340px;box-sizing:border-box;background:#151D2E;border:2px solid #293449;border-radius:18px;transform:translate3d(0,46px,0) rotateX(90deg)}
.bc-lane{position:absolute;left:18px;right:18px;top:calc(50% - 3px);height:6px;background:repeating-linear-gradient(90deg,#293449 0 34px,transparent 34px 68px)}
.bc-shadow{left:-150px;top:-70px;width:300px;height:140px;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.6),transparent);transform:translate3d(0,45px,0) rotateX(90deg)}

.bc-car{position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d;animation:bc-shake 1.3s ease-in-out infinite}
@keyframes bc-shake{
  0%,100%{transform:translateY(0) rotateZ(0deg)}
  18%{transform:translateY(-2px) rotateZ(.6deg)}
  32%{transform:translateY(1px) rotateZ(-.5deg)}
  55%{transform:translateY(-1px) rotateZ(.4deg)}
}

.bc-box{position:absolute;left:calc(var(--w) / -2);top:calc(var(--h) / -2);width:var(--w);height:var(--h);transform-style:preserve-3d;
  transform:translate3d(var(--x,0px),var(--y,0px),var(--z,0px))}
.bc-face{position:absolute;display:block;backface-visibility:hidden}
.bc-side{left:0;top:0;width:100%;height:100%;transform:translateZ(calc(var(--d) / 2))}
.bc-far{left:0;top:0;width:100%;height:100%;filter:brightness(.7);transform:rotateY(180deg) translateZ(calc(var(--d) / 2))}
.bc-nose{top:0;left:calc((var(--w) - var(--d)) / 2);width:var(--d);height:100%;filter:brightness(1.05);transform:rotateY(90deg) translateZ(calc(var(--w) / 2))}
.bc-tail{top:0;left:calc((var(--w) - var(--d)) / 2);width:var(--d);height:100%;filter:brightness(.8);transform:rotateY(-90deg) translateZ(calc(var(--w) / 2))}
.bc-top{left:0;top:calc((var(--h) - var(--d)) / 2);width:100%;height:var(--d);filter:brightness(1.12);transform:rotateX(90deg) translateZ(calc(var(--h) / 2))}
.bc-bottom{left:0;top:calc((var(--h) - var(--d)) / 2);width:100%;height:var(--d);filter:brightness(.5);transform:rotateX(-90deg) translateZ(calc(var(--h) / 2))}

.bc-hood{position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d;transform-origin:0 0;
  transform:translate3d(40px,-8px,0) rotateZ(-34deg);animation:bc-hood 3s ease-in-out infinite}
@keyframes bc-hood{
  0%,100%{transform:translate3d(40px,-8px,0) rotateZ(-31deg)}
  50%{transform:translate3d(40px,-8px,0) rotateZ(-37deg)}
}
.bc-engine{position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d;animation:bc-jit .22s linear infinite}
@keyframes bc-jit{
  0%{transform:translate3d(0,0,0)}
  25%{transform:translate3d(1px,-1px,0)}
  50%{transform:translate3d(-1px,0,1px)}
  75%{transform:translate3d(0,1px,-1px)}
  100%{transform:translate3d(0,0,0)}
}
.bc-heat .bc-face{animation:bc-heat 1s ease-in-out infinite alternate}
@keyframes bc-heat{from{background:#293449}to{background:#EF4444}}
.bc-flicker .bc-face{animation:bc-flick 2.2s steps(1) infinite}
@keyframes bc-flick{0%,100%{background:#F59E0B}40%{background:#293449}46%{background:#F59E0B}52%{background:#293449}58%{background:#F59E0B}}
.bc-hazard .bc-face{animation:bc-haz .9s steps(1) infinite}
@keyframes bc-haz{0%,49%{background:#F59E0B}50%,100%{background:#293449}}

.bc-wheel{position:absolute;left:-22px;top:-22px;width:44px;height:44px;border-radius:50%;
  background:radial-gradient(circle,#A5B4FC 0 11%,#151D2E 12% 40%,#090F1D 41% 100%);box-shadow:inset 0 0 0 2px #293449}
.bc-hub{position:absolute;left:-9px;top:-9px;width:18px;height:18px;border-radius:50%;background:#293449;box-shadow:inset 0 0 0 2px #090F1D;transform:translate3d(72px,24px,53px)}
.bc-roll{animation:bc-roll 6s linear infinite;opacity:0}
@keyframes bc-roll{
  0%{opacity:0;transform:translate3d(72px,24px,56px) rotateZ(0deg)}
  6%{opacity:1;transform:translate3d(72px,24px,56px) rotateZ(0deg)}
  70%{opacity:1;transform:translate3d(330px,24px,130px) rotateZ(900deg)}
  80%{opacity:0;transform:translate3d(380px,24px,150px) rotateZ(1000deg)}
  100%{opacity:0;transform:translate3d(380px,24px,150px) rotateZ(1000deg)}
}

.bc-puff{position:absolute;left:-22px;top:-22px;width:44px;height:44px;border-radius:50%;opacity:0;
  background:radial-gradient(closest-side,rgba(148,163,184,.75),rgba(148,163,184,0));animation:bc-smoke 3.2s linear infinite;animation-delay:var(--dl)}
@keyframes bc-smoke{
  0%{opacity:0;transform:translate3d(80px,-30px,10px) rotateY(34deg) rotateX(16deg) scale(.4)}
  15%{opacity:.8}
  100%{opacity:0;transform:translate3d(var(--dx,100px),-170px,10px) rotateY(34deg) rotateX(16deg) scale(2.4)}
}
.bc-spark{position:absolute;left:-2px;top:-2px;width:4px;height:4px;background:#F59E0B;opacity:0;animation:bc-spark 1.1s ease-out infinite;animation-delay:var(--dl)}
@keyframes bc-spark{
  0%{opacity:1;transform:translate3d(72px,28px,58px)}
  100%{opacity:0;transform:translate3d(calc(72px + var(--dx)),calc(28px + var(--dy)),calc(58px + var(--dz)))}
}

.bc-sign{position:absolute;left:-22px;top:-40px;width:44px;height:40px;background:#F59E0B;clip-path:polygon(50% 0,100% 100%,0 100%);
  transform:translate3d(-175px,28px,80px) rotateY(34deg);animation:bc-blink 1s steps(1) infinite}
.bc-sign-in{position:absolute;inset:9px 9px 4px;background:#090F1D;clip-path:polygon(50% 0,100% 100%,0 100%);
  display:grid;place-items:end center;color:#F59E0B;font:700 15px/1 system-ui,sans-serif;padding-bottom:3px}
@keyframes bc-blink{0%,100%{opacity:1}50%{opacity:.3}}

@media (prefers-reduced-motion:reduce){
  .bc-stage *,.bc-stage *::before{animation:none!important}
  .bc-puff,.bc-spark,.bc-roll{display:none}
}
`;

export default function BrokenCar() {
  const tiltRef = useRef<HTMLDivElement>(null);

  function handleMove(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)));
    const ny = Math.max(-1, Math.min(1, (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)));
    tiltRef.current?.style.setProperty("--ty", `${nx * 22}deg`);
    tiltRef.current?.style.setProperty("--tx", `${-ny * 10}deg`);
  }

  function handleLeave() {
    tiltRef.current?.style.setProperty("--ty", "0deg");
    tiltRef.current?.style.setProperty("--tx", "0deg");
  }

  return (
    <div
      className="bc-stage"
      role="img"
      aria-label="Illustration of a broken down car with smoke coming from the engine and a wheel rolling away"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <style>{css}</style>

      <div className="bc-fit">
        <div className="bc-tilt" ref={tiltRef}>
          <div className="bc-sway">
            {/* Road */}
            <div className="bc-plane bc-road">
              <div className="bc-lane" />
            </div>
            <div className="bc-plane bc-shadow" />

            {/* Warning sign */}
            <div className="bc-sign">
              <div className="bc-sign-in">!</div>
            </div>

            <div className="bc-car">
              {/* Body */}
              <Box w={150} h={40} d={100} x={-35} color={BODY} faces={{ side: BODY_SIDE, far: BODY_SIDE }} />
              <Box w={70} h={28} d={100} x={75} y={6} color={BODY} faces={{ top: GLASS, side: BODY_SIDE, far: BODY_SIDE }} />

              {/* Cabin */}
              <Box
                w={100}
                h={36}
                d={88}
                x={-30}
                y={-38}
                color={BODY}
                faces={{ side: CABIN_SIDE, far: CABIN_SIDE, nose: CABIN_END, tail: CABIN_END }}
              />

              {/* Bumpers */}
              <Box w={8} h={8} d={104} x={112} y={20} color={LAV} />
              <Box w={8} h={8} d={104} x={-112} y={20} color={LAV} />

              {/* Grille and lights */}
              <Box w={2} h={10} d={34} x={111} y={8} color={GLASS} />
              <Box w={4} h={8} d={16} x={111} y={0} z={32} color="#F59E0B" className="bc-flicker" />
              <Box w={4} h={8} d={16} x={111} y={0} z={-32} color="#F59E0B" className="bc-flicker" />
              <Box w={3} h={8} d={18} x={-111} y={-6} z={32} color="#F59E0B" className="bc-hazard" />
              <Box w={3} h={8} d={18} x={-111} y={-6} z={-32} color="#F59E0B" className="bc-hazard" />

              {/* Engine, shaking and overheating */}
              <div className="bc-engine">
                <Box w={34} h={14} d={48} x={78} y={-14} color={LINE} className="bc-heat" />
              </div>

              {/* Open hood */}
              <div className="bc-hood">
                <Box w={70} h={6} d={96} x={35} y={-3} color={BODY} faces={{ bottom: DARK }} />
              </div>

              {/* Wheels */}
              {WHEELS.map((w) => (
                <div
                  key={`${w.x}-${w.z}`}
                  className="bc-wheel"
                  style={{ transform: `translate3d(${w.x}px,24px,${w.z}px)` }}
                />
              ))}

              {/* Missing front wheel: bare hub, sparks, and the wheel rolling away */}
              <div className="bc-hub" />
              <div className="bc-wheel bc-roll" />
              {SPARKS.map((s, i) => (
                <div
                  key={i}
                  className="bc-spark"
                  style={{ "--dx": s.dx, "--dy": s.dy, "--dz": s.dz, "--dl": s.d } as CSSProperties}
                />
              ))}

              {/* Smoke */}
              {PUFFS.map((p, i) => (
                <div key={i} className="bc-puff" style={{ "--dx": p.dx, "--dl": p.d } as CSSProperties} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}