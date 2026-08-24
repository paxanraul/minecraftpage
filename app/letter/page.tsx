"use client";

import { useEffect, useRef, useState } from "react";
import { GameAchievement, GameButton, GameHud } from "../components/GameUI";
import { loveLetter } from "../loveLetter";

export const dynamic = "force-static";

type RoomView = "room" | "inventory" | "book";
type AchievementKind = "treasure" | "love" | null;

export default function LetterPage() {
  const [view, setView] = useState<RoomView>("room");
  const [chestOpening, setChestOpening] = useState(false);
  const [achievement, setAchievement] = useState<AchievementKind>(null);
  const [page, setPage] = useState(0);
  const [celebrating, setCelebrating] = useState(false);
  const chestSound = useRef<HTMLAudioElement>(null);
  const achievementSound = useRef<HTMLAudioElement>(null);
  const pageText = page === 0 ? loveLetter.slice(0, 2) : loveLetter.slice(2);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (view === "book") {
        setView("inventory");
      } else if (view === "inventory") {
        setView("room");
        setChestOpening(false);
      } else {
        window.location.assign("../");
      }
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [view]);

  function openChest() {
    if (chestOpening) return;
    setChestOpening(true);

    const audio = chestSound.current;
    if (audio) {
      audio.currentTime = 0;
      audio.volume = 0.55;
      audio.playbackRate = 0.96;
      void audio.play().catch(() => undefined);
    }

    window.setTimeout(() => setAchievement("treasure"), 430);
    window.setTimeout(() => setView("inventory"), 980);
    window.setTimeout(() => setAchievement(current => current === "treasure" ? null : current), 5200);
  }

  function openLetter() {
    const audio = achievementSound.current;
    if (audio) {
      audio.currentTime = 0;
      audio.volume = 0.62;
      audio.playbackRate = 1;
      void audio.play().catch(() => undefined);
    }

    setPage(0);
    setView("book");
    setAchievement("love");
    window.setTimeout(() => setAchievement(current => current === "love" ? null : current), 5200);
  }

  function closeChest() {
    setView("room");
    setChestOpening(false);
  }

  function celebrate() {
    setCelebrating(true);
    window.setTimeout(() => setCelebrating(false), 5200);
  }

  return <main className={`minecraft-game-screen chest-room-screen view-${view}`}>
    {/* Both files are non-speech game sound effects. */}
    {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
    <audio ref={chestSound} src="/sounds/minecraft-chest-open.ogg" preload="auto" aria-hidden="true" />
    {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
    <audio ref={achievementSound} src="/sounds/minecraft-achievement.ogg" preload="auto" aria-hidden="true" />
    <div className="cabin-room chest-cabin" aria-hidden="true">
      <div className="plank-wall" />
      <div className="beam beam-left" />
      <div className="beam beam-right" />
      <div className="oak-floor" />
      <div className="ceiling-beam beam-top" />
      <div className="cabin-window window-left"><i className="window-sky" /><b /></div>
      <div className="torch torch-left"><i /></div>
      <div className="torch torch-right"><i /></div>
      <div className="crafting-table"><i /><b /></div>
      <div className="furnace"><i /><b /></div>
      <div className="room-sign">ДЛЯ ТЕБЯ<br /><span>♥</span></div>
      <div className="player-hand" />
    </div>

    {view === "room" && <>
      <GameHud selected={4} />
      {!chestOpening && <div className="tutorial-toast" role="status">
        <i>?</i>
        <div><strong>Новое задание!</strong><span>Открой сундук</span></div>
      </div>}
      <button className={`center-chest ${chestOpening ? "opening" : ""}`} onClick={openChest} aria-label="Открыть сундук">
        <i className="center-chest-lid"><b className="center-chest-latch" /></i>
        <i className="center-chest-interior" />
        <i className="center-chest-base" />
      </button>
      {!chestOpening && <div className="chest-interaction-hint"><span>ЛКМ</span> Нажми на сундук, чтобы открыть</div>}
    </>}

    <a href="../" className="escape-hint">Esc · главное меню</a>

    {view === "inventory" && <div className="inventory-overlay">
      <section className="chest-inventory-gui" aria-labelledby="chest-title">
        <h1 id="chest-title">Сундук</h1>
        <div className="chest-slot-grid">
          {Array.from({ length: 27 }, (_, index) => <button
            key={index}
            className={`gui-slot ${index === 13 ? "letter-slot" : ""}`}
            onClick={index === 13 ? openLetter : undefined}
            aria-label={index === 13 ? "Открыть письмо для тебя" : `Пустая ячейка ${index + 1}`}
          >
            {index === 13 && <><i className="gui-book-item" /><span className="item-tooltip"><strong>Письмо для тебя</strong><em>Очень редкое сокровище</em></span></>}
          </button>)}
        </div>
        <h2>Инвентарь</h2>
        <div className="player-slot-grid">
          {Array.from({ length: 36 }, (_, index) => <span className="gui-slot" key={index} />)}
        </div>
        <p className="inventory-tip">Нажми на книгу</p>
        <button className="inventory-escape" onClick={closeChest}>Esc · Закрыть</button>
      </section>
    </div>}

    {view === "book" && <div className="book-overlay">
      <section className="book-and-quill" aria-labelledby="book-title">
        <div className="book-page">
          <div className="page-number">Страница {page + 1} из 2</div>
          {page === 0 && <h1 id="book-title">Небольшое письмо<br />для тебя ♥</h1>}
          <div className="book-text">{pageText.map((paragraph, index) => <p key={paragraph} className={page === 1 && index === pageText.length - 1 ? "rare-loot" : ""}>{paragraph}</p>)}</div>
          {page === 1 && <button className="book-heart-button" onClick={celebrate}>Нажми сюда ♥</button>}
          {page > 0 && <button className="book-arrow previous" onClick={() => setPage(0)} aria-label="Предыдущая страница">◀</button>}
          {page < 1 && <button className="book-arrow next" onClick={() => setPage(1)} aria-label="Следующая страница">▶</button>}
        </div>
        <div className="book-controls"><GameButton compact onClick={() => setView("inventory")}>Готово</GameButton></div>
      </section>
    </div>}

    {celebrating && <div className="minecraft-title-message" role="status"><strong>Я тебя люблю!</strong><span>Ты самая любимая!</span></div>}
    {celebrating && <div className="game-particles" aria-hidden="true">{Array.from({ length: 24 }, (_, index) => <i key={index} style={{ "--particle": index } as React.CSSProperties}>♥</i>)}</div>}
    <GameAchievement
      visible={achievement !== null}
      title="Достижение получено!"
      subtitle={achievement === "love" ? "Настоящая любовь!" : "Сокровище найдено!"}
      icon={achievement === "love" ? "♥" : "▣"}
    />
  </main>;
}
