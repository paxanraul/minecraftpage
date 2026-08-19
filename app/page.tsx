"use client";

import Link from "next/link";
import { useState } from "react";
import { FloatingHearts, MinecraftAnimal, PixelButton, PixelFlower } from "./components/PixelWorld";

export default function Home() {
  const [pigTaps, setPigTaps] = useState(0);
  const [flowerHearts, setFlowerHearts] = useState(0);
  const pigMessageVisible = pigTaps >= 3;

  return (
    <main className="landing-page">
      <div className="sky-glow" />
      <div className="pixel-sun" aria-hidden="true"><span>♥</span></div>
      <div className="cloud cloud-one" /><div className="cloud cloud-two" /><div className="cloud cloud-three" />
      <FloatingHearts count={9} />
      <div className="stars" aria-hidden="true">✦　·　✧　　·　✦　·　✧</div>
      <section className="hero" aria-labelledby="hero-title">
        <p className="eyebrow"><span /> МИР, СОЗДАННЫЙ С ЛЮБОВЬЮ <span /></p>
        <h1 id="hero-title">Для самой прекрасной девушки <em>❤</em></h1>
        <p className="intro">Я построил для тебя маленький мир.<br />Здесь нет криперов, только любовь :)</p>
        <Link href="/letter" className="button-link"><PixelButton>Войти в наш мир <b>💗</b></PixelButton></Link>
        <p className="tiny-hint">↓ здесь живут очень милые существа ↓</p>
      </section>
      <div className="landscape" aria-hidden="true">
        <div className="distant-hill hill-left" /><div className="distant-hill hill-right" />
        <div className="cherry-tree tree-left"><i /><i /><i /><i /><b /></div>
        <div className="cherry-tree tree-right"><i /><i /><i /><i /><b /></div>
        <div className="grass-edge" /><div className="dirt" />
      </div>
      <div className="animal animal-bee"><MinecraftAnimal type="bee" /></div>
      <button className="animal animal-pig interactive-animal" onClick={() => setPigTaps((n) => n + 1)} aria-label="Погладить поросёнка"><MinecraftAnimal type="pig" /></button>
      <div className="animal animal-sheep"><MinecraftAnimal type="sheep" /></div>
      <div className="animal animal-axolotl"><MinecraftAnimal type="axolotl" /></div>
      <div className="animal animal-chicken"><MinecraftAnimal type="chicken" /></div>
      <div className={`pig-message ${pigMessageVisible ? "visible" : ""}`} role="status">Хрю-хрю. Она самая красивая 💕</div>
      {!pigMessageVisible && pigTaps > 0 && <div className="tap-count">{pigTaps}/3 ♥</div>}
      <button className="flower-easter" onClick={() => setFlowerHearts((n) => n + 1)} aria-label="Потрогать волшебный цветок"><PixelFlower /></button>
      <div className="flower-burst" key={flowerHearts} aria-hidden="true">{flowerHearts > 0 && [0,1,2,3,4].map((n) => <span key={n} style={{ "--burst": n } as React.CSSProperties}>♥</span>)}</div>
    </main>
  );
}
