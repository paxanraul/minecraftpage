"use client";

import Link from "next/link";
import { useState } from "react";
import { GameAchievement, GameButton, GameHud } from "../components/GameUI";

type Stage = "home" | "mine" | "reward";

const stoneBlocks = Array.from({ length: 6 }, (_, index) => index);

function playGameTone(frequency: number, duration = 0.07) {
  try {
    const context = new AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "square";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.035, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + duration);
    window.setTimeout(() => void context.close(), 180);
  } catch {
    // Audio feedback is optional.
  }
}

export default function AdventurePage() {
  const [stage, setStage] = useState<Stage>("home");
  const [chestOpen, setChestOpen] = useState(false);
  const [hasPickaxe, setHasPickaxe] = useState(false);
  const [hasTorch, setHasTorch] = useState(false);
  const [torchPlaced, setTorchPlaced] = useState(false);
  const [stoneHits, setStoneHits] = useState<number[]>(Array(6).fill(0));
  const [diamondHits, setDiamondHits] = useState(0);
  const [diamondMined, setDiamondMined] = useState(false);
  const [message, setMessage] = useState("Найди кирку и факел");
  const clearedStones = stoneHits.filter((hits) => hits >= 3).length;
  const oreRevealed = clearedStones >= 3;
  const inventory = [hasPickaxe ? "pickaxe" : "empty", hasTorch ? "torch" : "empty", "flower", "cake", "empty", diamondMined ? "diamond" : "empty", "empty", "map", "heart"];

  function openChest() {
    playGameTone(110);
    setChestOpen(true);
    setMessage("В сундуке лежит кирка!");
  }

  function takePickaxe() {
    playGameTone(330, 0.12);
    setHasPickaxe(true);
    setMessage(hasTorch ? "Теперь можно идти в шахту" : "Осталось найти факел");
  }

  function takeTorch() {
    playGameTone(440, 0.12);
    setHasTorch(true);
    setMessage(hasPickaxe ? "Теперь можно идти в шахту" : "Осталось найти кирку");
  }

  function enterMine() {
    if (!hasPickaxe || !hasTorch) {
      playGameTone(75, 0.18);
      setMessage("Сначала нужны кирка и факел");
      return;
    }
    playGameTone(180, 0.16);
    setStage("mine");
    setMessage("Здесь темно — установи факел");
  }

  function placeTorch() {
    playGameTone(520, 0.14);
    setTorchPlaced(true);
    setMessage("Разбей 3 каменных блока");
  }

  function mineStone(index: number) {
    if (!torchPlaced || stoneHits[index] >= 3) return;
    playGameTone(105 + stoneHits[index] * 18);
    navigator.vibrate?.(22);
    const nextHits = [...stoneHits];
    nextHits[index] += 1;
    setStoneHits(nextHits);
    const nextCleared = nextHits.filter((hits) => hits >= 3).length;
    if (nextHits[index] === 3) setMessage(nextCleared >= 3 ? "Смотри! Алмазная руда!" : `Разбито блоков: ${nextCleared}/3`);
  }

  function mineDiamond() {
    if (!oreRevealed || diamondMined) return;
    playGameTone(240 + diamondHits * 35, 0.09);
    navigator.vibrate?.(30);
    const next = diamondHits + 1;
    setDiamondHits(next);
    setMessage(`Добываем алмаз: ${Math.min(next, 6)}/6`);
    if (next >= 6) {
      window.setTimeout(() => {
        playGameTone(760, 0.35);
        setDiamondMined(true);
        setMessage("Алмаз добыт! Забери его");
      }, 180);
    }
  }

  function collectDiamond() {
    playGameTone(880, 0.4);
    setStage("reward");
  }

  return <main className={`adventure-screen stage-${stage} ${torchPlaced ? "torch-is-placed" : ""}`}>
    <GameHud selected={stage === "mine" ? 0 : 1} items={inventory} />
    <Link href="/" className="escape-hint">Esc · главное меню</Link>
    <div className="quest-panel" role="status"><small>ТЕКУЩАЯ ЦЕЛЬ</small><strong>{message}</strong><div className="quest-steps"><i className={hasPickaxe ? "done" : ""}>Кирка</i><i className={hasTorch ? "done" : ""}>Факел</i><i className={diamondMined ? "done" : ""}>Алмаз</i></div></div>

    {stage === "home" && <section className="quest-home" aria-label="Уютный дом">
      <div className="quest-plank-wall" /><div className="quest-floor" /><div className="quest-window"><i /><b>♥</b></div>
      <button className={`quest-chest ${chestOpen ? "open" : ""}`} onClick={openChest} aria-label="Открыть сундук"><i /><b /></button>
      {chestOpen && !hasPickaxe && <button className="collect-pickaxe" onClick={takePickaxe}><i className="large-pickaxe" /><span>Взять кирку</span></button>}
      <button className={`collect-torch ${hasTorch ? "collected" : ""}`} onClick={takeTorch} disabled={hasTorch} aria-label="Взять факел"><i /><span>{hasTorch ? "Факел взят" : "Взять факел"}</span></button>
      <div className="quest-bed"><i /><b>♥</b></div>
      <button className={`mine-door ${hasPickaxe && hasTorch ? "ready" : ""}`} onClick={enterMine}><i /><span>{hasPickaxe && hasTorch ? "В шахту →" : "Заперто"}</span></button>
      <div className="home-sign">Собери всё<br />для похода</div>
    </section>}

    {stage === "mine" && <section className="quest-mine" aria-label="Алмазная шахта">
      <div className="cave-ceiling" /><div className="cave-wall" /><div className="cave-floor" />
      <div className="mine-rails"><i /><i /><i /><i /><i /></div>
      {!torchPlaced && <button className="torch-socket" onClick={placeTorch}><i /><span>Установить факел</span></button>}
      {torchPlaced && <div className="placed-torch"><i /></div>}
      <div className={`mine-darkness ${torchPlaced ? "lit" : ""}`} />
      {torchPlaced && <div className="stone-grid">{stoneBlocks.map((index) => {
        const hits = stoneHits[index];
        return <button key={index} className={`mine-block cracks-${hits} ${hits >= 3 ? "broken" : ""}`} onClick={() => mineStone(index)} disabled={hits >= 3} aria-label={`Каменный блок ${index + 1}`}><i /><b /><span>✦</span></button>;
      })}</div>}
      {oreRevealed && !diamondMined && <button className={`diamond-ore diamond-cracks-${diamondHits}`} onClick={mineDiamond} aria-label="Добыть алмазную руду"><i /><i /><i /><b /><span>{diamondHits}/6</span></button>}
      {diamondMined && <button className="dropped-diamond" onClick={collectDiamond}><i /><span>Забрать алмаз</span></button>}
      {torchPlaced && !oreRevealed && <div className="mining-counter">Камень: {clearedStones}/3</div>}
    </section>}

    {stage === "reward" && <section className="quest-reward">
      <div className="reward-rays" /><div className="giant-diamond"><i /></div>
      <p>Редчайший предмет найден!</p><h1>Алмаз оказался<br />письмом для тебя</h1>
      <Link href="/letter" className="reward-link"><GameButton>Прочитать письмо ♥</GameButton></Link>
      <small>Награда за прохождение приключения</small>
      <div className="reward-hearts">{Array.from({ length: 14 }, (_, index) => <i key={index} style={{ "--reward": index } as React.CSSProperties}>♥</i>)}</div>
    </section>}
    <GameAchievement visible={stage === "reward"} />
  </main>;
}
