"use client";

/* Pixel-art item sprites must stay unoptimised and nearest-neighbour scaled. */
/* eslint-disable @next/next/no-img-element */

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
  return <div className={`loading-world ${visible ? "visible" : ""}`} role="status" aria-live="polite" aria-label="Загрузка мира">
    <div className="loading-scene-dim" />
    <strong>Загрузка мира</strong>
    <div className="chunk-status" aria-hidden="true">{Array.from({ length: 81 }, (_, index) => <i key={index} style={{ "--chunk": index } as React.CSSProperties} />)}</div>
    <span className="loading-percentage" aria-hidden="true" />
    <small>Подготавливаем уютную комнату</small>
  </div>;
}

export function GameHud({ selected = 4 }: { selected?: number }) {
  const items = ["pink_petals", "apple", "redstone", "cake", "book", "diamond", "experience_bottle", "filled_map", "nether_star"];
  return <div className="game-hud" aria-hidden="true"><div className="crosshair"><i /><i /></div><div className="hud-center"><div className="hud-bars"><div className="health-row">{Array.from({ length: 10 }, (_, index) => <i key={index} />)}</div><div className="hunger-row">{Array.from({ length: 10 }, (_, index) => <i key={index} />)}</div></div><div className="experience"><span>∞</span><i /></div><div className="true-hotbar">{items.map((item, index) => <span key={item} className={selected === index ? "selected" : ""}><img className="hud-item-texture" src={`/minecraft/items/${item}.png`} alt="" draggable="false" /></span>)}</div></div></div>;
}

export function GameAchievement({ visible, title = "Достижение получено!", subtitle = "Нашёл любовь всей жизни", icon = "♥" }: { visible: boolean; title?: string; subtitle?: string; icon?: string }) {
  return <div className={`game-achievement ${visible ? "visible" : ""} ${icon === "♥" ? "love-achievement" : ""}`} role="status" aria-live="polite"><i className="achievement-heart">{icon}</i><div><strong>{title}</strong><span>{subtitle}</span></div></div>;
}
