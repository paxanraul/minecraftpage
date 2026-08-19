"use client";

import type { ReactNode } from "react";

export function PixelButton({ children, onClick, secondary = false }: { children: ReactNode; onClick?: () => void; secondary?: boolean }) {
  return <button className={`pixel-button ${secondary ? "secondary" : ""}`} onClick={onClick}><span>{children}</span></button>;
}

export function FloatingHearts({ count = 8, celebration = false }: { count?: number; celebration?: boolean }) {
  return <div className={celebration ? "celebration-hearts" : "floating-hearts"} aria-hidden="true">{Array.from({ length: count }, (_, index) => <span key={index} style={{ "--i": index } as React.CSSProperties}>♥</span>)}</div>;
}

export function PixelFlower() {
  return <span className="pixel-flower"><i className="petal p1" /><i className="petal p2" /><i className="petal p3" /><i className="petal p4" /><i className="flower-core" /><b /></span>;
}

export function MinecraftAnimal({ type }: { type: "pig" | "bee" | "sheep" | "axolotl" | "chicken" }) {
  return <span className={`pixel-animal ${type}`} aria-hidden="true">
    {type === "bee" && <><i className="wing wing-a" /><i className="wing wing-b" /><i className="bee-body"><b /><em /></i></>}
    {type === "pig" && <><i className="ear ear-a" /><i className="ear ear-b" /><i className="animal-head"><b className="eye eye-a" /><b className="eye eye-b" /><em className="snout"><u /><u /></em></i><i className="animal-body" /><i className="leg leg-a" /><i className="leg leg-b" /></>}
    {type === "sheep" && <><i className="wool wool-1" /><i className="wool wool-2" /><i className="wool wool-3" /><i className="animal-head"><b className="eye eye-a" /><b className="eye eye-b" /><em /></i><i className="leg leg-a" /><i className="leg leg-b" /></>}
    {type === "axolotl" && <><i className="gill gill-a" /><i className="gill gill-b" /><i className="animal-head"><b className="eye eye-a" /><b className="eye eye-b" /><em /></i><i className="animal-body" /><i className="tail" /></>}
    {type === "chicken" && <><i className="comb" /><i className="animal-head"><b className="eye eye-a" /><b className="eye eye-b" /><em className="beak" /></i><i className="animal-body" /><i className="leg leg-a" /><i className="leg leg-b" /></>}
  </span>;
}

export function AchievementToast({ visible }: { visible: boolean }) {
  return <div className={`achievement ${visible ? "show" : ""}`} role="status" aria-live="polite"><div className="achievement-icon">♥</div><div><strong>ДОСТИЖЕНИЕ ПОЛУЧЕНО!</strong><p>Нашёл любовь всей жизни 💗</p></div></div>;
}
