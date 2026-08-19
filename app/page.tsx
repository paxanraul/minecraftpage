"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { GameButton, LoadingWorld, PanoramaWorld, VoxelPig } from "./components/GameUI";

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [pigTaps, setPigTaps] = useState(0);
  const [flowerBurst, setFlowerBurst] = useState(0);

  function enterWorld() {
    if (loading) return;
    setLoading(true);
    window.setTimeout(() => router.push("/adventure"), 1250);
  }

  return <main className="minecraft-title-screen">
    <PanoramaWorld />
    <div className="menu-vignette" />
    <section className="minecraft-main-menu" aria-labelledby="world-title">
      <div className="block-logo" id="world-title" aria-label="Наш мир"><span>НАШ</span><span>МИР</span></div>
      <div className="yellow-splash">♥ только для тебя! ♥</div>
      <p className="menu-dedication">Для самой прекрасной девушки ❤</p>
      <div className="menu-buttons">
        <GameButton onClick={enterWorld}>Начать приключение</GameButton>
        <div className="split-buttons">
          <GameButton onClick={() => setPigTaps((value) => value + 1)}>Погладить свинку</GameButton>
          <GameButton onClick={() => setFlowerBurst((value) => value + 1)}>Сорвать цветок</GameButton>
        </div>
      </div>
      <p className={`menu-message ${pigTaps >= 3 ? "visible" : ""}`}>Хрю-хрю. Она самая красивая ♥</p>
      {pigTaps > 0 && pigTaps < 3 && <p className="menu-hint">Ещё {3 - pigTaps}...</p>}
    </section>
    <button className="title-pig" onClick={() => setPigTaps((value) => value + 1)} aria-label="Погладить свинку"><VoxelPig /><span>Хрюша</span></button>
    <div className="title-flower" aria-hidden="true"><i /><i /><b /></div>
    {flowerBurst > 0 && <div className="minecraft-heart-burst" key={flowerBurst}>{Array.from({ length: 7 }, (_, index) => <i key={index} style={{ "--heart": index } as React.CSSProperties}>♥</i>)}</div>}
    <footer className="minecraft-footer"><span>Наш маленький мир 1.0</span><span>Мирный режим · 2 игрока</span></footer>
    <LoadingWorld visible={loading} />
  </main>;
}
