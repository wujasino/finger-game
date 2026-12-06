import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";
import CategoriesScreen from "../screens/CategoriesScreen";
import DrawResultScreen from "../screens/DrawResultScreen";
import FeedbackScreen from "../screens/FeedbackScreen";
import FingerDrawScreen from "../screens/FingerDrawScreen";
import HelpDrawScreen from "../screens/HelpDrawScreen";
import HelpRulesScreen from "../screens/HelpRulesScreen";
import LoadingScreen from "../screens/LoadingScreen";
import MainMenuScreen from "../screens/MainMenuScreen";
import QuestionScreen from "../screens/QuestionScreen";
import SettingsScreen, { type SettingsPreferences } from "../screens/SettingsScreen";

type Screen =
  | "loading"
  | "home"
  | "categories"
  | "settings"
  | "feedback"
  | "draw"
  | "result"
  | "question"
  | "helpRules"
  | "helpDraw";

type SavedSettings = {
  preferences: SettingsPreferences;
  playerCount: number;
};

type BeforeInstallPrompt = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

const CATEGORY_NAMES = [
  "Świąteczny miks",
  "Przy rodzinnym stole",
  "Śmiechu warte",
  "Zimowe wspomnienia",
];

const QUESTION_BANK: Record<string, string[]> = {
  "Świąteczny miks": [
    "Gdyby Twoje święta były filmem, jaki miałyby tytuł i dlaczego?",
    "Jaki świąteczny zapach od razu przywołuje dobre wspomnienia?",
    "Który prezent sprawił Ci najwięcej radości?",
    "Gdybyś mógł dodać jedną nową tradycję, co by to było?",
  ],
  "Przy rodzinnym stole": [
    "Jakie wspólne wspomnienie zawsze poprawia Ci humor?",
    "Czego nauczyła Cię osoba siedząca po Twojej prawej stronie?",
    "Za co jesteś dziś najbardziej wdzięczny swojej rodzinie?",
    "Jaki dzień z bliskimi chętnie przeżyłbyś jeszcze raz?",
  ],
  "Śmiechu warte": [
    "Jaka jest Twoja najbardziej nieprzydatna, ale imponująca umiejętność?",
    "Gdyby renifery miały własny zespół, jak by się nazywał?",
    "Jaki najdziwniejszy składnik pasowałby do piernika?",
    "Jaką świąteczną piosenkę zaśpiewałbyś w operowym stylu?",
  ],
  "Zimowe wspomnienia": [
    "Jaka była Twoja najlepsza zimowa przygoda?",
    "Co najbardziej lubisz robić w śnieżny dzień?",
    "Który zimowy poranek pamiętasz najlepiej?",
    "Gdybyś mógł spędzić zimę w dowolnym miejscu, gdzie byś pojechał?",
  ],
};

const DEFAULT_SETTINGS: SavedSettings = {
  preferences: { sound: true, vibration: true, music: false },
  playerCount: 4,
};

const SETTINGS_STORAGE_KEY = "kto-przy-choince-settings";
const FEEDBACK_STORAGE_KEY = "kto-przy-choince-feedback";
const LOADING_DURATION_MS = 800;
const LOADING_COMPLETE_PAUSE_MS = 120;
const CLICKABLE_LAYERS = new Set([
  "Zaczynamy!",
  "Gramy w świąteczny miks",
  "Gramy w przy rodzinnym stole",
  "Gramy w śmiechu warte",
  "Gramy w zimowe wspomnienia",
  "Jak grać?",
  "Oceń grę",
  "Zasady gry",
  "Podziel się opinią",
  "Wszystko jasne!",
  "Jasne, losujemy!",
  "Pokaż pytanie",
  "Losuj jeszcze raz",
  "Następna runda",
  "Inne pytanie",
  "Ikona: back",
  "Ikona: help",
  "Ikona: gear",
  "Ikona: close",
  ...CATEGORY_NAMES,
]);

function isSettings(value: unknown): value is SavedSettings {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<SavedSettings>;
  return (
    Number.isInteger(candidate.playerCount) &&
    candidate.playerCount! >= 2 &&
    candidate.playerCount! <= 6 &&
    Boolean(candidate.preferences) &&
    typeof candidate.preferences?.sound === "boolean" &&
    typeof candidate.preferences?.vibration === "boolean" &&
    typeof candidate.preferences?.music === "boolean"
  );
}

function loadSettings(): SavedSettings {
  const stored = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
  if (!stored) return DEFAULT_SETTINGS;

  try {
    const parsed: unknown = JSON.parse(stored);
    if (isSettings(parsed)) return parsed;
    console.warn("Zapisane ustawienia gry mają nieprawidłowy format. Używam ustawień domyślnych.");
  } catch (error) {
    console.warn("Nie udało się odczytać zapisanych ustawień gry.", error);
  }
  return DEFAULT_SETTINGS;
}

function getInteractiveLayer(target: EventTarget | null, root: HTMLElement): string | null {
  if (!(target instanceof Element)) return null;
  let node = target.closest<HTMLElement>("[data-layer]");

  while (node && root.contains(node)) {
    const layer = node.dataset.layer;
    if (layer && CLICKABLE_LAYERS.has(layer)) return layer;
    node = node.parentElement?.closest<HTMLElement>("[data-layer]") ?? null;
  }
  return null;
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("loading");
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [savedSettings, setSavedSettings] = useState<SavedSettings>(loadSettings);
  const [category, setCategory] = useState(CATEGORY_NAMES[0]);
  const [round, setRound] = useState(1);
  const [winner, setWinner] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [activePlayers, setActivePlayers] = useState<number[]>([]);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [feedbackRating, setFeedbackRating] = useState(4);
  const [feedbackComment, setFeedbackComment] = useState("");
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [feedbackError, setFeedbackError] = useState("");
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPrompt | null>(null);
  const screenRoot = useRef<HTMLDivElement>(null);
  const history = useRef<Screen[]>([]);
  const activePointers = useRef(new Map<number, number>());
  const countdownTimer = useRef<number | null>(null);
  const audioContext = useRef<AudioContext | null>(null);
  const backgroundMusic = useRef<HTMLAudioElement | null>(null);

  const { preferences, playerCount } = savedSettings;
  const questions = QUESTION_BANK[category] ?? QUESTION_BANK[CATEGORY_NAMES[0]];
  const question = questions[questionIndex % questions.length];

  const navigate = useCallback((next: Screen) => {
    history.current.push(screen);
    setScreen(next);
  }, [screen]);

  const goBack = useCallback(() => {
    setScreen(history.current.pop() ?? "home");
  }, []);

  const clearCountdown = useCallback(() => {
    if (countdownTimer.current !== null) {
      window.clearInterval(countdownTimer.current);
      countdownTimer.current = null;
    }
    setCountdown(null);
  }, []);

  const ensureAudioContext = useCallback(() => {
    if (!preferences.sound) return null;
    if (!("AudioContext" in window)) return null;
    if (!audioContext.current || audioContext.current.state === "closed") {
      audioContext.current = new AudioContext();
    }
    if (audioContext.current.state === "suspended") {
      void audioContext.current.resume().catch((error: unknown) => {
        console.warn("Nie udało się uruchomić dźwięku.", error);
      });
    }
    return audioContext.current;
  }, [preferences.sound]);

  const playSelectionSound = useCallback(() => {
    if (!preferences.sound) return;
    const context = ensureAudioContext();
    if (!context) return;
    const now = context.currentTime;

    [880, 1174].forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const volume = context.createGain();
      const start = now + index * 0.14;
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      volume.gain.setValueAtTime(0.0001, start);
      volume.gain.exponentialRampToValueAtTime(0.12, start + 0.025);
      volume.gain.exponentialRampToValueAtTime(0.0001, start + 0.42);
      oscillator.connect(volume);
      volume.connect(context.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.44);
    });
  }, [ensureAudioContext, preferences.sound]);

  const startCountdown = useCallback(() => {
    if (countdownTimer.current !== null) return;
    let remaining = 3;
    setCountdown(remaining);

    countdownTimer.current = window.setInterval(() => {
      const heldPlayers = Array.from(activePointers.current.values());
      if (heldPlayers.length < playerCount) {
        clearCountdown();
        return;
      }

      remaining -= 1;
      if (remaining > 0) {
        setCountdown(remaining);
        return;
      }

      window.clearInterval(countdownTimer.current!);
      countdownTimer.current = null;
      setCountdown(null);
      const selectedPlayer = heldPlayers[Math.floor(Math.random() * heldPlayers.length)];
      if (selectedPlayer === undefined) return;

      setWinner(selectedPlayer);
      activePointers.current.clear();
      setActivePlayers([]);
      history.current.push("draw");
      setScreen("result");

      if (preferences.vibration && "vibrate" in navigator) {
        navigator.vibrate([90, 50, 150]);
      }
      playSelectionSound();
    }, 1000);
  }, [clearCountdown, playerCount, playSelectionSound, preferences.vibration]);

  const onPointerDown = useCallback((event: PointerEvent<HTMLDivElement>) => {
    if (
      screen !== "draw" ||
      !(event.target instanceof Element) ||
      !event.target.closest('[data-layer="Pole dotyku czterech graczy"]') ||
      activePointers.current.has(event.pointerId)
    ) {
      return;
    }

    event.preventDefault();
    if (event.nativeEvent.isTrusted) {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    ensureAudioContext();

    const alreadyAssigned = new Set(activePointers.current.values());
    const player = Array.from({ length: playerCount }, (_, index) => index + 1)
      .find((number) => !alreadyAssigned.has(number));
    if (player === undefined) return;

    activePointers.current.set(event.pointerId, player);
    const nowActive = Array.from(activePointers.current.values()).sort((a, b) => a - b);
    setActivePlayers(nowActive);
    if (nowActive.length === playerCount) startCountdown();
  }, [ensureAudioContext, playerCount, screen, startCountdown]);

  const onPointerEnd = useCallback((event: PointerEvent<HTMLDivElement>) => {
    if (!activePointers.current.has(event.pointerId)) return;
    activePointers.current.delete(event.pointerId);
    setActivePlayers(Array.from(activePointers.current.values()).sort((a, b) => a - b));
    clearCountdown();
  }, [clearCountdown]);

  const resetDraw = useCallback(() => {
    clearCountdown();
    activePointers.current.clear();
    setActivePlayers([]);
    setCountdown(null);
    history.current.pop();
    setScreen("draw");
  }, [clearCountdown]);

  const saveFeedback = useCallback(() => {
    try {
      window.localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify({
        rating: feedbackRating,
        comment: feedbackComment,
        submittedAt: new Date().toISOString(),
      }));
      setFeedbackSubmitted(true);
      setFeedbackError("");
    } catch (error) {
      console.error("Nie udało się zapisać opinii na tym urządzeniu.", error);
      setFeedbackError("Nie udało się zapisać opinii. Sprawdź ustawienia pamięci przeglądarki i spróbuj ponownie.");
    }
  }, [feedbackComment, feedbackRating]);

  const handleLayerClick = useCallback((layer: string) => {
    if (CATEGORY_NAMES.includes(layer) && screen === "categories") {
      setCategory(layer);
      return;
    }

    switch (layer) {
      case "Zaczynamy!":
        navigate("categories");
        break;
      case "Gramy w świąteczny miks":
      case "Gramy w przy rodzinnym stole":
      case "Gramy w śmiechu warte":
      case "Gramy w zimowe wspomnienia":
        navigate("draw");
        break;
      case "Ikona: back":
        goBack();
        break;
      case "Ikona: gear":
        navigate("settings");
        break;
      case "Ikona: close":
        goBack();
        break;
      case "Ikona: help":
      case "Jak grać?":
      case "Zasady gry":
        navigate(screen === "draw" || screen === "result" || screen === "question" ? "helpDraw" : "helpRules");
        break;
      case "Oceń grę":
      case "Podziel się opinią":
        navigate("feedback");
        break;
      case "Wszystko jasne!":
      case "Jasne, losujemy!":
        goBack();
        break;
      case "Pokaż pytanie":
        setQuestionIndex(Math.floor(Math.random() * questions.length));
        navigate("question");
        break;
      case "Losuj jeszcze raz":
        resetDraw();
        break;
      case "Następna runda":
        setRound((current) => current + 1);
        navigate("draw");
        break;
      case "Inne pytanie":
        setQuestionIndex((current) => (current + 1) % questions.length);
        break;
    }
  }, [goBack, navigate, questions.length, resetDraw, screen]);

  const onStageClick = useCallback((event: MouseEvent<HTMLDivElement>) => {
    if (!(event.target instanceof Element) || event.target.closest("button, textarea, input")) return;
    const root = screenRoot.current;
    if (!root) return;
    const layer = getInteractiveLayer(event.target, root);
    if (layer) handleLayerClick(layer);
  }, [handleLayerClick]);

  const onStageKeyDown = useCallback((event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    if (!(event.target instanceof Element)) return;
    const root = screenRoot.current;
    if (!root) return;
    const layer = getInteractiveLayer(event.target, root);
    if (!layer) return;
    event.preventDefault();
    handleLayerClick(layer);
  }, [handleLayerClick]);

  const togglePreference = useCallback((key: keyof SettingsPreferences) => {
    ensureAudioContext();
    setSavedSettings((current) => ({
      ...current,
      preferences: { ...current.preferences, [key]: !current.preferences[key] },
    }));
  }, [ensureAudioContext]);

  const installApp = useCallback(async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice.outcome === "accepted") setInstallPrompt(null);
  }, [installPrompt]);

  useEffect(() => {
    const startedAt = performance.now();
    let animationFrame = 0;
    let completionTimer = 0;

    const updateProgress = (timestamp: number) => {
      const progress = Math.min(
        Math.floor(((timestamp - startedAt) / LOADING_DURATION_MS) * 100),
        100,
      );
      setLoadingProgress(progress);

      if (progress === 100) {
        completionTimer = window.setTimeout(() => setScreen("home"), LOADING_COMPLETE_PAUSE_MS);
        return;
      }

      animationFrame = window.requestAnimationFrame(updateProgress);
    };

    animationFrame = window.requestAnimationFrame(updateProgress);
    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.clearTimeout(completionTimer);
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(savedSettings));
    } catch (error) {
      console.error("Nie udało się zapisać ustawień gry.", error);
    }
  }, [savedSettings]);

  useEffect(() => {
    const player = new Audio(`${import.meta.env.BASE_URL}audio/background.mp3`);
    player.loop = true;
    player.volume = 0.18;
    player.preload = "none";
    backgroundMusic.current = player;

    return () => {
      player.pause();
      backgroundMusic.current = null;
    };
  }, []);

  useEffect(() => {
    const player = backgroundMusic.current;
    if (!player) return;
    if (!preferences.music) {
      player.pause();
      player.currentTime = 0;
      return;
    }

    void player.play().catch((error: unknown) => {
      console.warn("Nie udało się odtworzyć muzyki w tle.", error);
    });
  }, [preferences.music]);

  useEffect(() => {
    const root = screenRoot.current;
    if (!root) return;

    root.querySelectorAll<HTMLElement>("[data-layer]").forEach((element) => {
      const layer = element.dataset.layer;
      if (!layer || !CLICKABLE_LAYERS.has(layer)) return;
      let parent = element.parentElement?.closest<HTMLElement>("[data-layer]");
      while (parent) {
        if (parent.dataset.layer && CLICKABLE_LAYERS.has(parent.dataset.layer)) return;
        parent = parent.parentElement?.closest<HTMLElement>("[data-layer]") ?? null;
      }

      element.tabIndex = 0;
      element.setAttribute("role", "button");
      if (layer === "Ikona: back") element.setAttribute("aria-label", "Wróć");
      if (layer === "Ikona: help") element.setAttribute("aria-label", "Pomoc");
      if (layer === "Ikona: gear") element.setAttribute("aria-label", "Ustawienia");
    });
  }, [screen]);

  useEffect(() => {
    const handleInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as BeforeInstallPrompt);
    };
    window.addEventListener("beforeinstallprompt", handleInstallPrompt);
    return () => window.removeEventListener("beforeinstallprompt", handleInstallPrompt);
  }, []);

  useEffect(() => () => {
    if (countdownTimer.current !== null) window.clearInterval(countdownTimer.current);
    void audioContext.current?.close();
  }, []);

  const content = (() => {
    switch (screen) {
      case "loading":
        return <LoadingScreen progress={loadingProgress} />;
      case "home":
        return <MainMenuScreen />;
      case "categories":
        return <CategoriesScreen selectedCategory={category} />;
      case "settings":
        return (
          <SettingsScreen
            preferences={preferences}
            playerCount={playerCount}
            onToggle={togglePreference}
            onPlayerCountChange={(count) => setSavedSettings((current) => ({ ...current, playerCount: count }))}
          />
        );
      case "feedback":
        return (
          <FeedbackScreen
            rating={feedbackRating}
            comment={feedbackComment}
            submitted={feedbackSubmitted}
            onRatingChange={setFeedbackRating}
            onCommentChange={setFeedbackComment}
            onSubmit={saveFeedback}
          />
        );
      case "draw":
        return <FingerDrawScreen playerCount={playerCount} activePlayers={activePlayers} countdown={countdown} />;
      case "result":
        return <DrawResultScreen playerNumber={winner} round={round} categoryName={category} />;
      case "question":
        return <QuestionScreen playerNumber={winner} round={round} categoryName={category} question={question} />;
      case "helpRules":
        return <HelpRulesScreen />;
      case "helpDraw":
        return <HelpDrawScreen />;
    }
  })();

  return (
    <div
      className="mobile-stage phone-shell"
      onClick={onStageClick}
      onKeyDown={onStageKeyDown}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      ref={screenRoot}
    >
      {content}
      {feedbackError && screen === "feedback" && (
        <div role="alert" className="fixed bottom-5 left-4 right-4 z-50 mx-auto max-w-sm rounded-2xl bg-red-100 p-4 text-sm text-red-900 shadow-lg">
          {feedbackError}
        </div>
      )}
      {installPrompt && screen === "home" && (
        <button
          type="button"
          onClick={installApp}
          className="fixed bottom-5 right-5 z-40 rounded-full bg-orange-300 px-5 py-3 text-sm font-extrabold text-green-900 shadow-lg"
        >
          Zainstaluj aplikację
        </button>
      )}
    </div>
  );
}
