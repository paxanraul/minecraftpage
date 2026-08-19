"use client";

import type { ReactNode } from "react";

export function GameButton({ children, onClick, compact = false }: { children: ReactNode; onClick?: () => void; compact?: boolean }) {
  return <button className={`game-button ${compact ? "compact" : ""}`} onClick={onClick}><span>{children}</span></button>;
}

export function PanoramaWorld() {
  return <div className="panorama-world" aria-hidden="true">
    <div className="square-sun" /><div className="block-cloud cloud-a" /><div className="block-cloud cloud-b" />
    <div className="far-mountains"><i /><i /><i /><i /></div>
    <div className="cherry-grove"><div className="voxel-tree tree-a"><b /><i /><i /><i /></div><div className="voxel-tree tree-b"><b /><i /><i /><i /></div><div className="voxel-tree tree-c"><b /><i /><i /><i /></div></div>
    <div className="block-hills"><i /><i /><i /></div><div className="block-meadow" />
    <div className="pink-house"><div className="house-roof" /><div className="house-wall"><i className="house-window" /><i className="house-door" /></div><b className="house-chimney" /></div>
    <div className="panorama-petals">{Array.from({ length: 12 }, (_, index) => <i key={index} style={{ "--p": index } as React.CSSProperties} />)}</div>
  </div>;
}

export function VoxelPig() {
  return <span className="voxel-pig" aria-hidden="true"><i className="pig-body" /><i className="pig-head"><b /><b /><em><u /><u /></em></i><i className="pig-ear ear-left" /><i className="pig-ear ear-right" /><i className="pig-leg leg-one" /><i className="pig-leg leg-two" /></span>;
}

export function LoadingWorld({ visible }: { visible: boolean }) {
  return <div className={`loading-world ${visible ? "visible" : ""}`} role="status" aria-live="polite"><div className="dirt-background" /><strong>Загрузка мира...</strong><div className="minecraft-progress"><i /></div><span>Подготавливаем уютную комнату</span></div>;
}

export function GameHud({ selected = 4, items = ["flower", "berry", "heart", "cake", "book", "diamond", "potion", "map", "star"] }: { selected?: number; items?: string[] }) {
  return <div className="game-hud" aria-hidden="true"><div className="crosshair"><i /><i /></div><div className="hud-center"><div className="hud-bars"><div className="health-row">{Array.from({ length: 10 }, (_, index) => <i key={index}>♥</i>)}</div><div className="hunger-row">{Array.from({ length: 10 }, (_, index) => <i key={index}>♥</i>)}</div></div><div className="experience"><span>∞</span><i /></div><div className="true-hotbar">{items.map((item, index) => <span key={item} className={selected === index ? "selected" : ""}><i className={`inventory-item inventory-${item}`} /></span>)}</div></div></div>;
}

export function GameAchievement({ visible }: { visible: boolean }) {
  return <div className={`game-achievement ${visible ? "visible" : ""}`} role="status" aria-live="polite"><i className="achievement-heart">♥</i><div><strong>Достижение получено!</strong><span>Нашёл любовь всей жизни</span></div></div>;
}
