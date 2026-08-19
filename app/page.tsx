"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CherryPetals, FloatingHearts, MinecraftAnimal, MinecraftHud, PixelButton, PixelFlower } from "./components/PixelWorld";

export default function Home() {
  const [pigTaps, setPigTaps] = useState(0);
  const [flowerHearts, setFlowerHearts] = useState(0);
  const [entering, setEntering] = useState(false);
  const router = useRouter();
  const pigMessageVisible = pigTaps >= 3;

  function enterWorld() {
    if (entering) return;
    setEntering(true);
    window.setTimeout(() => router.push("/letter"), 780);
  }

  return (
    <main className="landing-page">
      <div className="sky-glow" />
      <div className="pixel-sun" aria-hidden="true"><span>♥</span></div>
      <div className="cloud cloud-one" /><div className="cloud cloud-two" /><div className="cloud cloud-three" />
      <FloatingHearts count={9} />
      <CherryPetals />
      <MinecraftHud />
      <div className="stars" aria-hidden="true">✦　·　✧　　·　✦　·　✧</div>
      <section className="hero" aria-labelledby="hero-title">
        <p className="eyebrow"><span /> МИР, СОЗДАННЫЙ С ЛЮБОВЬЮ <span /></p>
        <h1 id="hero-title">Для самой прекрасной девушки <em>❤</em></h1>
        <span className="love-splash">100% любовь!</span>
        <p className="intro">Я построил для тебя маленький мир.<br />Здесь нет криперов, только любовь :)</p>
        <div className="button-link"><PixelButton onClick={enterWorld}>Войти в наш мир <b>💗</b></PixelButton></div>
        <p className="tiny-hint">↓ здесь живут очень милые существа ↓</p>
      </section>
      <div className="landscape" aria-hidden="true">
        <div className="distant-hill hill-left" /><div className="distant-hill hill-right" />
        <div className="cherry-tree tree-left"><i /><i /><i /><i /><b /></div>
        <div className="cherry-tree tree-right"><i /><i /><i /><i /><b /></div>
        <div className="grass-edge" /><div className="dirt" />
      </div>
      <div className="animal animal-bee"><MinecraftAnimal type="bee" /></div>
      <button className="animal animal-pig interactive-animal" onClick={() => setPigTaps((n) => n + 1)} aria-label="Погладить поросёнка"><span className="mob-name">Хрюша ♥</span><MinecraftAnimal type="pig" /></button>
      <div className="animal animal-sheep"><span className="mob-name">Облачко</span><MinecraftAnimal type="sheep" /></div>
      <div className="animal animal-axolotl"><span className="mob-name">Акси</span><MinecraftAnimal type="axolotl" /></div>
      <div className="animal animal-chicken"><span className="mob-name">Пиксель</span><MinecraftAnimal type="chicken" /></div>
      <div className={`pig-message ${pigMessageVisible ? "visible" : ""}`} role="status">Хрю-хрю. Она самая красивая 💕</div>
      {!pigMessageVisible && pigTaps > 0 && <div className="tap-count">{pigTaps}/3 ♥</div>}
      <button className="flower-easter" onClick={() => setFlowerHearts((n) => n + 1)} aria-label="Потрогать волшебный цветок"><PixelFlower /></button>
      <div className="flower-burst" key={flowerHearts} aria-hidden="true">{flowerHearts > 0 && [0,1,2,3,4].map((n) => <span key={n} style={{ "--burst": n } as React.CSSProperties}>♥</span>)}</div>
      <div className={`portal-transition ${entering ? "active" : ""}`} aria-hidden={!entering}>
        <div className="loading-heart">♥</div><strong>Загрузка нашего мира...</strong><div className="loading-blocks"><i /><i /><i /></div><small>создаём уют · убираем криперов</small>
      </div>
    </main>
  );
}
