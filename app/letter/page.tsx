"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { GameAchievement, GameButton, GameHud } from "../components/GameUI";
import { loveLetter } from "../loveLetter";

export default function LetterPage() {
  const [page, setPage] = useState(0);
  const [bookOpen, setBookOpen] = useState(true);
  const [celebrating, setCelebrating] = useState(false);
  const [achievement, setAchievement] = useState(false);
  const pageText = page === 0 ? loveLetter.slice(0, 2) : loveLetter.slice(2);

  useEffect(() => {
    const show = window.setTimeout(() => setAchievement(true), 950);
    const hide = window.setTimeout(() => setAchievement(false), 6000);
    return () => { window.clearTimeout(show); window.clearTimeout(hide); };
  }, []);

  function celebrate() {
    setCelebrating(true);
    window.setTimeout(() => setCelebrating(false), 5200);
  }

  return <main className="minecraft-game-screen">
    <div className="cabin-room" aria-hidden="true"><div className="plank-wall" /><div className="beam beam-left" /><div className="beam beam-right" /><div className="stone-floor" /><div className="cabin-window"><i className="window-sky" /><i className="window-tree" /><b /></div><div className="torch torch-left"><i /></div><div className="torch torch-right"><i /></div><div className="room-chest"><i /><b /></div><div className="room-sign">НАШ МИР<br /><span>♥ ♥</span></div><div className="pink-bed"><i /><b /></div></div>
    <GameHud selected={4} />
    <Link href="/" className="escape-hint">Esc · главное меню</Link>
    {!bookOpen && <div className="reopen-book"><p>Книга закрыта</p><GameButton onClick={() => setBookOpen(true)}>Открыть письмо</GameButton></div>}
    {bookOpen && <div className="book-overlay"><section className="book-and-quill" aria-labelledby="book-title"><div className="book-page"><div className="page-number">Страница {page + 1} из 2</div>{page === 0 && <h1 id="book-title">Небольшое письмо<br />для тебя ♥</h1>}<div className="book-text">{pageText.map((paragraph, index) => <p key={paragraph} className={page === 1 && index === pageText.length - 1 ? "rare-loot" : ""}>{paragraph}</p>)}</div>{page === 1 && <button className="book-heart-button" onClick={celebrate}>Нажми сюда ♥</button>}{page > 0 && <button className="book-arrow previous" onClick={() => setPage(0)} aria-label="Предыдущая страница">◀</button>}{page < 1 && <button className="book-arrow next" onClick={() => setPage(1)} aria-label="Следующая страница">▶</button>}</div><div className="book-controls"><GameButton compact onClick={() => setBookOpen(false)}>Готово</GameButton></div></section></div>}
    {celebrating && <div className="minecraft-title-message" role="status"><strong>Я тебя люблю!</strong><span>Ты — мой самый редкий лут ♥</span></div>}
    {celebrating && <div className="game-particles" aria-hidden="true">{Array.from({ length: 24 }, (_, index) => <i key={index} style={{ "--particle": index } as React.CSSProperties}>♥</i>)}</div>}
    <GameAchievement visible={achievement} />
  </main>;
}
