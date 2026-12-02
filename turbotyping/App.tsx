import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const TW = 640; // ширина трассы
const LANE_H = 80; // высота одной полосы
const CAR_W = 64;
const BEST_KEY = 'turbotyping_best';

// Параметры баланса
const LETTER_GAIN = 0.005; // продвижение за правильную букву
const WORD_BONUS = 0.014; // бонус за целое слово
const MISTAKE_PENALTY = 0.006; // откат за ошибку

const WORDS = [
  'turbo', 'engine', 'nitro', 'drift', 'piston', 'brake', 'wheel', 'track', 'speed', 'clutch',
  'gear', 'racer', 'garage', 'pedal', 'fuel', 'lap', 'finish', 'boost', 'tire', 'throttle',
  'rally', 'sprint', 'motor', 'chassis', 'corner', 'highway', 'driver', 'podium', 'start', 'accelerate',
];

type Phase = 'menu' | 'countdown' | 'race' | 'finish';

function randomWord(prev?: string) {
  let w = WORDS[Math.floor(Math.random() * WORDS.length)];
  while (w === prev) w = WORDS[Math.floor(Math.random() * WORDS.length)];
  return w;
}

function Car({ progress, color, label, flash }: { progress: number; color: string; label: string; flash?: boolean }) {
  const left = Math.max(0, Math.min(1, progress)) * (TW - CAR_W - 14);
  return (
    <View style={[styles.carWrap, { left }]}>
      <Text style={styles.carLabel}>{label}</Text>
      <View style={[styles.carBody, { backgroundColor: flash ? '#ff3b3b' : color }]}>
        <View style={styles.carCabin} />
        <View style={styles.headlight} />
      </View>
      <View style={[styles.wheel, { left: 8 }]} />
      <View style={[styles.wheel, { left: CAR_W - 22 }]} />
    </View>
  );
}

export default function App() {
  const [, setTick] = useState(0);
  const [best, setBest] = useState<number | null>(null);

  const phase = useRef<Phase>('menu');
  const word = useRef('turbo');
  const idx = useRef(0);
  const me = useRef(0);
  const bot1 = useRef(0);
  const bot2 = useRef(0);
  const bot1Speed = useRef(0.02);
  const bot2Speed = useRef(0.024);
  const countdown = useRef(3);
  const raceTime = useRef(0);
  const correct = useRef(0);
  const wrong = useRef(0);
  const wordsDone = useRef(0);
  const flashUntil = useRef(0);
  const place = useRef(1);
  const bestRef = useRef<number | null>(null);
  const isNewBest = useRef(false);

  useEffect(() => {
    AsyncStorage.getItem(BEST_KEY).then((v) => {
      if (v) {
        bestRef.current = Number(v);
        setBest(Number(v));
      }
    });
  }, []);

  const startRace = () => {
    me.current = 0;
    bot1.current = 0;
    bot2.current = 0;
    bot1Speed.current = 0.017 + Math.random() * 0.008;
    bot2Speed.current = 0.021 + Math.random() * 0.009;
    word.current = randomWord();
    idx.current = 0;
    correct.current = 0;
    wrong.current = 0;
    wordsDone.current = 0;
    raceTime.current = 0;
    countdown.current = 3;
    isNewBest.current = false;
    phase.current = 'countdown';
  };

  const finishRace = () => {
    phase.current = 'finish';
    place.current = 1 + (bot1.current >= 1 ? 1 : 0) + (bot2.current >= 1 ? 1 : 0);
    const t = Math.round(raceTime.current * 10) / 10;
    if (bestRef.current === null || t < bestRef.current) {
      bestRef.current = t;
      isNewBest.current = true;
      setBest(t);
      AsyncStorage.setItem(BEST_KEY, String(t));
    }
  };

  const handleKey = (key: string) => {
    if (phase.current === 'menu' || phase.current === 'finish') {
      if (key === 'Enter' || key === ' ') startRace();
      return;
    }
    if (phase.current !== 'race' || key.length !== 1) return;

    if (key.toLowerCase() === word.current[idx.current]) {
      idx.current += 1;
      correct.current += 1;
      me.current += LETTER_GAIN;
      if (idx.current >= word.current.length) {
        me.current += WORD_BONUS;
        wordsDone.current += 1;
        word.current = randomWord(word.current);
        idx.current = 0;
      }
      if (me.current >= 1) {
        me.current = 1;
        finishRace();
      }
    } else {
      wrong.current += 1;
      me.current = Math.max(0, me.current - MISTAKE_PENALTY);
      flashUntil.current = Date.now() + 200;
    }
  };

  // клавиатура (веб)
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const down = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === ' ') e.preventDefault();
      handleKey(e.key);
    };
    window.addEventListener('keydown', down);
    return () => window.removeEventListener('keydown', down);
  }, []);

  // игровой цикл
  useEffect(() => {
    let raf = 0;
    let last = Date.now();
    const frame = () => {
      const now = Date.now();
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (phase.current === 'countdown') {
        countdown.current -= dt;
        if (countdown.current <= 0) phase.current = 'race';
      } else if (phase.current === 'race') {
        raceTime.current += dt;
        bot1.current = Math.min(1, bot1.current + bot1Speed.current * dt * (0.85 + Math.random() * 0.3));
        bot2.current = Math.min(1, bot2.current + bot2Speed.current * dt * (0.85 + Math.random() * 0.3));
      }
      setTick((t) => (t + 1) % 1000000);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  const p = phase.current;
  const w = word.current;
  const wpm = raceTime.current > 0 ? Math.round(correct.current / 5 / (raceTime.current / 60)) : 0;
  const total = correct.current + wrong.current;
  const accuracy = total > 0 ? Math.round((correct.current / total) * 100) : 100;
  const placeText = ['', '🥇 1 место!', '🥈 2 место', '🥉 3 место'][place.current];

  return (
    <View style={styles.page}>
      <Text style={styles.title}>TURBO TYPING</Text>

      {/* Трасса */}
      <View style={styles.track}>
        <View style={styles.finishLine} />
        {[0, 1, 2].map((i) => (
          <View key={i} style={[styles.lane, i < 2 && styles.laneBorder]} />
        ))}
        <View style={[styles.carRow, { top: 0 }]}>
          <Car progress={bot1.current} color="#ffb703" label="Бот 1" />
        </View>
        <View style={[styles.carRow, { top: LANE_H }]}>
          <Car progress={bot2.current} color="#8ecae6" label="Бот 2" />
        </View>
        <View style={[styles.carRow, { top: LANE_H * 2 }]}>
          <Car progress={me.current} color="#e63946" label="Вы" flash={Date.now() < flashUntil.current} />
        </View>
      </View>

      {/* Панель слова */}
      <View style={styles.panel}>
        {p === 'menu' && (
          <>
            <Text style={styles.hint}>Печатайте слова на клавиатуре (английская раскладка), чтобы машина ехала быстрее.</Text>
            <Text style={styles.hint}>Ошибка откатывает назад. Лучшее время: {best === null ? '—' : `${best} с`}</Text>
            <Pressable style={styles.btn} onPress={startRace}>
              <Text style={styles.btnText}>Старт (пробел)</Text>
            </Pressable>
          </>
        )}

        {p === 'countdown' && <Text style={styles.countdown}>{Math.ceil(countdown.current)}</Text>}

        {p === 'race' && (
          <>
            <Text style={styles.word}>
              {w.split('').map((ch, i) => (
                <Text
                  key={i}
                  style={i < idx.current ? styles.done : i === idx.current ? styles.current : styles.todo}
                >
                  {ch}
                </Text>
              ))}
            </Text>
            <Text style={styles.stats}>
              Время: {raceTime.current.toFixed(1)} с   •   Слов: {wordsDone.current}   •   Ошибок: {wrong.current}
            </Text>
          </>
        )}

        {p === 'finish' && (
          <>
            <Text style={styles.result}>{placeText}</Text>
            <Text style={styles.stats}>
              Время: {raceTime.current.toFixed(1)} с   •   Скорость: {wpm} WPM   •   Точность: {accuracy}%
            </Text>
            <Text style={styles.hint}>
              {isNewBest.current ? '🏆 Новый рекорд!' : `Лучшее время: ${best} с`}
            </Text>
            <Pressable style={styles.btn} onPress={startRace}>
              <Text style={styles.btnText}>Ещё заезд (пробел)</Text>
            </Pressable>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#0b0f1a', alignItems: 'center', justifyContent: 'center', padding: 12 },
  title: { color: '#ffd166', fontSize: 34, fontWeight: '800', marginBottom: 14, letterSpacing: 2 },
  track: {
    width: TW,
    height: LANE_H * 3,
    backgroundColor: '#2b2d34',
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#444',
  },
  lane: { height: LANE_H },
  laneBorder: { borderBottomWidth: 2, borderBottomColor: '#6b6e78', borderStyle: 'dashed' },
  finishLine: { position: 'absolute', right: 0, top: 0, bottom: 0, width: 10, backgroundColor: '#f1f1f1', zIndex: 1 },
  carRow: { position: 'absolute', left: 0, right: 0, height: LANE_H, justifyContent: 'center' },
  carWrap: { position: 'absolute', width: CAR_W, height: 50, top: 18 },
  carLabel: { position: 'absolute', top: -14, left: 0, color: '#cfd8ff', fontSize: 11 },
  carBody: { position: 'absolute', top: 6, width: CAR_W, height: 26, borderRadius: 8 },
  carCabin: { position: 'absolute', top: -9, left: 16, width: 28, height: 14, borderRadius: 6, backgroundColor: '#cde7ff' },
  headlight: { position: 'absolute', right: 0, top: 8, width: 6, height: 8, backgroundColor: '#fff59d', borderRadius: 3 },
  wheel: { position: 'absolute', top: 26, width: 14, height: 14, borderRadius: 7, backgroundColor: '#111', borderWidth: 2, borderColor: '#999' },
  panel: {
    width: TW,
    minHeight: 190,
    marginTop: 16,
    backgroundColor: '#141a2b',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  word: { fontSize: 54, fontWeight: '800', letterSpacing: 4 },
  done: { color: '#4ade80' },
  current: { color: '#ffffff', textDecorationLine: 'underline' },
  todo: { color: '#5b647c' },
  stats: { color: '#b9c8f5', fontSize: 15, textAlign: 'center' },
  hint: { color: '#b9c8f5', fontSize: 15, textAlign: 'center' },
  countdown: { color: '#ffd166', fontSize: 72, fontWeight: '800' },
  result: { color: '#ffd166', fontSize: 36, fontWeight: '800' },
  btn: { backgroundColor: '#e63946', paddingVertical: 12, paddingHorizontal: 28, borderRadius: 12, marginTop: 6 },
  btnText: { color: '#fff', fontSize: 18, fontWeight: '700' },
});
