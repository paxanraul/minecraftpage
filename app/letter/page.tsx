"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AchievementToast, CherryPetals, FloatingHearts, MinecraftHud, PixelButton, PixelFlower } from "../components/PixelWorld";
import { loveLetter } from "../loveLetter";

export default function LetterPage() {
  const [celebrating, setCelebrating] = useState(false);
  const [chestOpen, setChestOpen] = useState(false);
  const [achievement, setAchievement] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setAchievement(true), 900);
    const hide = window.setTimeout(() => setAchievement(false), 6200);
    return () => { window.clearTimeout(timer); window.clearTimeout(hide); };
  }, []);

  function celebrate() {
    setCelebrating(false);
    window.requestAnimationFrame(() => setCelebrating(true));
    window.setTimeout(() => setCelebrating(false), 5200);
  }

  return <main className={`letter-page ${celebrating ? "is-celebrating" : ""}`}>
    <div className="room-wall" aria-hidden="true" /><div className="ceiling-beam" aria-hidden="true" />
    <CherryPetals count={7} /><MinecraftHud selected="book" />
    <div className="window-scene" aria-hidden="true"><i /><b>♥</b><span /></div>
    <div className="lantern lantern-left" aria-hidden="true"><i /></div><div className="lantern lantern-right" aria-hidden="true"><i /></div>
    <div className="flower-pot" aria-hidden="true"><PixelFlower /></div>
    <div className="wall-hearts" aria-hidden="true"><span>♥</span><span>♥</span><span>♥</span></div>
    <div className="pixel-rug" aria-hidden="true"><i>♥</i></div>
    <div className="love-crafting" aria-hidden="true"><small>РЕЦЕПТ СЧАСТЬЯ</small><div><i>♥</i><b>+</b><i>♥</i><b>→</b><strong>МЫ</strong></div></div>
    <header className="room-header"><Link href="/" className="back-link">← Вернуться в мир</Link><div className="wood-sign">Наш мир <span>♥</span></div></header>
    <section className="love-letter" aria-labelledby="letter-title">
      <div className="paper-corner corner-one" /><div className="paper-corner corner-two" />
      <p className="letter-kicker">♡ ТОЛЬКО ДЛЯ ТЕБЯ ♡</p>
      <h1 id="letter-title">Небольшое письмо<br />для тебя <em>💌</em></h1>
      <div className="pixel-divider"><span>♥</span></div>
      <div className="letter-copy">{loveLetter.map((paragraph, index) => <p key={paragraph} className={index === loveLetter.length - 1 ? "final-line" : ""}>{paragraph}</p>)}</div>
      <PixelButton onClick={celebrate}>Нажми сюда <b>❤️</b></PixelButton>
    </section>
    <button className={`treasure-chest ${chestOpen ? "open" : ""}`} onClick={() => setChestOpen(!chestOpen)} aria-label="Открыть сундук с сокровищами"><span className="chest-label">Мои сокровища</span><i className="chest-lid" /><i className="chest-base" /><b>♥</b><em className="chest-message">самое ценное — ты</em></button>
    {celebrating && <><FloatingHearts count={20} celebration /><div className="love-reveal" role="status"><small>ЭТОТ МИР — ДЛЯ ТЕБЯ</small><strong>Я тебя люблю ❤️</strong><span>навсегда и ещё один день</span></div></>}
    <AchievementToast visible={achievement} />
  </main>;
}
