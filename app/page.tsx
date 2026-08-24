"use client";

import { useRef, useState, type MouseEvent } from "react";
import { GameButton, LoadingWorld } from "./components/GameUI";
import { MinecraftPanorama } from "./components/MinecraftPanorama";
import { TitleAnimals } from "./components/TitleAnimals";

export const dynamic = "force-static";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [quitOpen, setQuitOpen] = useState(false);
  const [panoramaEnabled, setPanoramaEnabled] = useState(true);
  const menuClickSound = useRef<HTMLAudioElement>(null);

  function playMenuClick(event: MouseEvent<HTMLElement>) {
    if (!(event.target instanceof Element) || !event.target.closest("button")) return;

    const backgroundMusic = document.querySelector<HTMLAudioElement>("[data-background-music]");
    if (backgroundMusic?.paused) {
      void backgroundMusic.play().catch(() => undefined);
    }

    const audio = menuClickSound.current;
    if (!audio) return;
    audio.currentTime = 0;
    audio.volume = 0.48;
    audio.playbackRate = 1;
    void audio.play().catch(() => undefined);
  }

  function enterWorld() {
    if (loading) return;
    setLoading(true);
    window.setTimeout(() => window.location.assign("letter/"), 1250);
  }

  function showNotice(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2800);
  }

  return <main className={`minecraft-title-screen java-edition-menu ${panoramaEnabled ? "" : "panorama-paused"}`} onClickCapture={playMenuClick}>
    {/* Menu clicks are non-speech UI feedback, so captions do not apply. */}
    {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
    <audio ref={menuClickSound} src="/sounds/minecraft-menu-click.ogg" preload="auto" aria-hidden="true" />
    <MinecraftPanorama paused={!panoramaEnabled} />
    <div className="java-panorama-shade" />
    <TitleAnimals />

    <header className="java-logo-area">
      <h1 className="java-logo" data-text="LOVECRAFT" aria-label="LOVECRAFT">
        <span className="java-logo-text">LOVECRAFT</span>
        <i className="java-logo-creeper" aria-hidden="true"><b /><b /><em /></i>
      </h1>
      <div className="java-edition-ribbon">LOVE EDITION</div>
      <div className="java-splash">Для самой красивой!</div>
    </header>

    <section className="java-menu-buttons" aria-label="Главное меню">
      <GameButton onClick={enterWorld}>Одиночная игра</GameButton>
      <GameButton onClick={() => showNotice("Сервер создан только для нас двоих ♥")}>Сетевая игра</GameButton>
      <GameButton onClick={() => showNotice("Наш маленький Realm всегда открыт ♥")}>Minecraft Realms</GameButton>
      <div className="java-bottom-row">
        <button className="java-square-button language-button" onClick={() => showNotice("Язык: Русский")} aria-label="Выбрать язык"><i>◎</i></button>
        <GameButton onClick={() => setSettingsOpen(true)}>Настройки...</GameButton>
        <GameButton onClick={() => setQuitOpen(true)}>Выйти из игры</GameButton>
        <button className="java-square-button accessibility-button" onClick={() => showNotice("Управление доступно мышью и касанием")} aria-label="Специальные возможности"><i>♿</i></button>
      </div>
    </section>

    <div className={`java-toast ${notice ? "visible" : ""}`} role="status">{notice}</div>

    <footer className="java-footer">
      <span>LOVECRAFT 1.21.8 / Наш мир</span>
      <span>Copyright Mojang AB. Не распространять! · Сделано с любовью ♥</span>
    </footer>

    {settingsOpen && <div className="java-dialog-backdrop">
      <section className="java-dialog" role="dialog" aria-modal="true" aria-labelledby="settings-title">
        <h2 id="settings-title">Настройки</h2>
        <p>Настройки нашего маленького мира</p>
        <GameButton onClick={() => setPanoramaEnabled((value) => !value)}>Панорама: {panoramaEnabled ? "Вкл." : "Выкл."}</GameButton>
        <GameButton onClick={() => showNotice("Сложность: мирная ♥")}>Сложность: Мирная</GameButton>
        <GameButton onClick={() => setSettingsOpen(false)}>Готово</GameButton>
      </section>
    </div>}

    {quitOpen && <div className="java-dialog-backdrop">
      <section className="java-dialog quit-dialog" role="dialog" aria-modal="true" aria-labelledby="quit-title">
        <h2 id="quit-title">Покинуть наш мир?</h2>
        <p>Точно хочешь выйти? Здесь тебя очень любят.</p>
        <div className="dialog-actions"><GameButton onClick={() => setQuitOpen(false)}>Вернуться</GameButton><GameButton onClick={() => { setQuitOpen(false); showNotice("Не отпускаю. Ты слишком ценный игрок ♥"); }}>Выйти</GameButton></div>
      </section>
    </div>}

    <LoadingWorld visible={loading} />
  </main>;
}
