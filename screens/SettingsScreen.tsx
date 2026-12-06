export type SettingsPreferences = {
  sound: boolean;
  vibration: boolean;
  music: boolean;
};

type SettingsScreenProps = {
  preferences?: SettingsPreferences;
  playerCount?: number;
  onToggle?: (preference: keyof SettingsPreferences) => void;
  onPlayerCountChange?: (count: number) => void;
};

const DEFAULT_PREFERENCES: SettingsPreferences = {
  sound: true,
  vibration: true,
  music: false,
};

function SettingsToggle({
  label,
  checked,
  onClick,
}: {
  label: string;
  checked: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-label={label}
      aria-checked={checked}
      onClick={onClick}
      className="shrink-0 border-0 bg-transparent p-0"
    >
      <svg width="45" height="27" viewBox="0 0 45 27" aria-hidden="true">
        <rect width="45" height="27" rx="13.5" fill={checked ? "#193F35" : "#D5D8CC"} />
        <circle cx={checked ? "31.5" : "13.5"} cy="13.5" r="10.5" fill="#FFFCF5" />
      </svg>
    </button>
  );
}

export default function SettingsScreen({
  preferences = DEFAULT_PREFERENCES,
  playerCount = 4,
  onToggle,
  onPlayerCountChange,
}: SettingsScreenProps) {
  return (
    <div data-layer="04 · Ustawienia" className="Ustawienia w-96 h-[874px] bg-orange-50 rounded-[36px] inline-flex flex-col justify-start items-start overflow-hidden">
      <div data-layer="Pasek stanu" className="PasekStanu self-stretch h-14 px-7 inline-flex justify-between items-center overflow-hidden">
        <div data-layer="9:41" className="41 justify-start text-green-900 text-sm font-extrabold font-['Nunito'] leading-5">9:41</div>
        <div data-layer="•••  ▰" className="justify-start text-green-900 text-base font-extrabold font-['Nunito'] leading-5">•••  ▰</div>
      </div>
      <div data-layer="Nagłówek" className="NagWek self-stretch h-16 px-6 inline-flex justify-start items-center gap-3 overflow-hidden">
        <div data-svg-wrapper data-layer="Ikona: back" className="IkonaBack relative">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 5L8 12L15 19" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#193F35"/>
          </svg>
        </div>
        <div data-layer="Ustawienia" className="Ustawienia flex-1 justify-start text-green-900 text-lg font-extrabold font-['Nunito'] leading-7">Ustawienia</div>
        <div data-svg-wrapper data-layer="Ikona: help" className="IkonaHelp relative">
          <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8.625 8.625C8.625 7.8625 8.9279 7.13124 9.46707 6.59207C10.0062 6.0529 10.7375 5.75 11.5 5.75C12.2625 5.75 12.9938 6.0529 13.5329 6.59207C14.0721 7.13124 14.375 7.8625 14.375 8.625C14.375 10.5417 11.5 10.5417 11.5 13.4167M11.5 17.25H11.5096" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#193F35"/>
          </svg>
        </div>
      </div>
      <div data-layer="Treść" className="Tre self-stretch h-[694px] px-6 pt-3 pb-4 flex flex-col justify-start items-start gap-5 overflow-hidden">
        <div data-layer="Po swojemu" className="PoSwojemu self-stretch justify-start text-green-900 text-3xl font-extrabold font-['Nunito'] leading-10">Po swojemu</div>
        <div data-layer="Małe detale, jeszcze więcej frajdy." className="MaEDetaleJeszczeWiCejFrajdy self-stretch justify-start text-neutral-500 text-sm font-normal font-['Inter'] leading-5">Małe detale, jeszcze więcej frajdy.</div>
        <div data-layer="Preferencje gry" className="PreferencjeGry self-stretch p-1.5 bg-stone-50 rounded-3xl flex flex-col justify-start items-start overflow-hidden">
          <div data-layer="Dźwięki" className="DWiKi self-stretch p-3.5 inline-flex justify-start items-center gap-3 overflow-hidden">
            <div data-svg-wrapper data-layer="Ikona: sound" className="IkonaSound relative">
              <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16.2917 7.66666C17.2346 8.72087 17.7559 10.0856 17.7559 11.5C17.7559 12.9144 17.2346 14.2791 16.2917 15.3333M19.1667 4.79166C20.9226 6.58306 21.9062 8.99153 21.9062 11.5C21.9062 14.0085 20.9226 16.4169 19.1667 18.2083M3.83337 8.62499H7.66671L12.4584 3.83333V19.1667L7.66671 14.375H3.83337V8.62499Z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#193F35"/>
              </svg>
            </div>
            <div data-layer="Opis ustawienia" className="OpisUstawienia flex-1 inline-flex flex-col justify-start items-start gap-[3px] overflow-hidden">
              <div data-layer="Dźwięki" className="DWiKi self-stretch justify-start text-green-900 text-base font-extrabold font-['Nunito'] leading-6">Dźwięki</div>
              <div data-layer="Dzwoneczki podczas losowania" className="DzwoneczkiPodczasLosowania self-stretch justify-start text-neutral-500 text-xs font-normal font-['Inter'] leading-4">Dzwoneczki podczas losowania</div>
            </div>
            <SettingsToggle label="Dźwięki" checked={preferences.sound} onClick={() => onToggle?.("sound")} />
          </div>
          <div data-layer="Wibracje" className="Wibracje self-stretch p-3.5 inline-flex justify-start items-center gap-3 overflow-hidden">
            <div data-svg-wrapper data-layer="Ikona: spark" className="IkonaSpark relative">
              <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M11.5 1.91666L14.375 8.625L21.0833 11.5L14.375 14.375L11.5 21.0833L8.62496 14.375L1.91663 11.5L8.62496 8.625L11.5 1.91666Z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#193F35"/>
              </svg>
            </div>
            <div data-layer="Opis ustawienia" className="OpisUstawienia flex-1 inline-flex flex-col justify-start items-start gap-[3px] overflow-hidden">
              <div data-layer="Wibracje" className="Wibracje self-stretch justify-start text-green-900 text-base font-extrabold font-['Nunito'] leading-6">Wibracje</div>
              <div data-layer="Poczuj, kiedy padnie na Ciebie" className="PoczujKiedyPadnieNaCiebie self-stretch justify-start text-neutral-500 text-xs font-normal font-['Inter'] leading-4">Poczuj, kiedy padnie na Ciebie</div>
            </div>
            <SettingsToggle label="Wibracje" checked={preferences.vibration} onClick={() => onToggle?.("vibration")} />
          </div>
          <div data-layer="Muzyka w tle" className="MuzykaWTle self-stretch p-3.5 inline-flex justify-start items-center gap-3 overflow-hidden">
            <div data-svg-wrapper data-layer="Ikona: moon" className="IkonaMoon relative">
              <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19.1667 14.375C18.6168 15.7205 17.7358 16.9052 16.6054 17.8191C15.4751 18.733 14.1321 19.3464 12.7013 19.6023C11.2704 19.8582 9.79812 19.7484 8.42109 19.283C7.04406 18.8175 5.80699 18.0117 4.82478 16.9402C3.84258 15.8687 3.14711 14.5663 2.80296 13.1541C2.45882 11.7419 2.47717 10.2656 2.85631 8.86233C3.23545 7.45909 3.96308 6.17443 4.97161 5.12768C5.98014 4.08093 7.23686 3.30604 8.62504 2.875C7.10004 4.27291 6.19283 6.21937 6.10296 8.28618C6.0131 10.353 6.74796 12.3708 8.14587 13.8958C9.54378 15.4208 11.4902 16.328 13.557 16.4179C15.6239 16.5078 17.6417 15.7729 19.1667 14.375Z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#193F35"/>
              </svg>
            </div>
            <div data-layer="Opis ustawienia" className="OpisUstawienia flex-1 inline-flex flex-col justify-start items-start gap-[3px] overflow-hidden">
              <div data-layer="Muzyka w tle" className="MuzykaWTle self-stretch justify-start text-green-900 text-base font-extrabold font-['Nunito'] leading-6">Muzyka w tle</div>
              <div data-layer="Świąteczny nastrój" className="WiTecznyNastrJ self-stretch justify-start text-neutral-500 text-xs font-normal font-['Inter'] leading-4">Świąteczny nastrój</div>
            </div>
            <SettingsToggle label="Muzyka w tle" checked={preferences.music} onClick={() => onToggle?.("music")} />
          </div>
        </div>
        <div data-layer="Liczba graczy" className="self-stretch rounded-3xl bg-stone-50 p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-base font-extrabold text-green-900">Liczba graczy</div>
              <div className="text-xs text-neutral-500">Od 2 do 6 osób</div>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Zmniejsz liczbę graczy"
                disabled={playerCount <= 2}
                onClick={() => onPlayerCountChange?.(Math.max(2, playerCount - 1))}
                className="size-10 rounded-xl bg-neutral-200 text-lg font-extrabold text-green-900 disabled:opacity-40"
              >
                −
              </button>
              <span className="min-w-5 text-center text-base font-extrabold text-green-900" aria-live="polite">{playerCount}</span>
              <button
                type="button"
                aria-label="Zwiększ liczbę graczy"
                disabled={playerCount >= 6}
                onClick={() => onPlayerCountChange?.(Math.min(6, playerCount + 1))}
                className="size-10 rounded-xl bg-neutral-200 text-lg font-extrabold text-green-900 disabled:opacity-40"
              >
                +
              </button>
            </div>
          </div>
        </div>
        <div data-layer="Pozostałe ustawienia" className="PozostaEUstawienia self-stretch p-[5px] bg-stone-50 rounded-3xl flex flex-col justify-start items-start overflow-hidden">
          <div data-layer="Język" className="JZyk self-stretch p-3.5 inline-flex justify-start items-center gap-2.5 overflow-hidden">
            <div data-svg-wrapper data-layer="Ikona: globe" className="IkonaGlobe relative">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19.25 11C19.25 12.0834 19.0366 13.1562 18.622 14.1571C18.2074 15.1581 17.5997 16.0675 16.8336 16.8336C16.0675 17.5997 15.1581 18.2074 14.1571 18.622C13.1562 19.0366 12.0834 19.25 11 19.25M19.25 11C19.25 8.81196 18.3808 6.71354 16.8336 5.16637C15.2865 3.61919 13.188 2.75 11 2.75M19.25 11H14.4375M11 19.25C9.91659 19.25 8.8438 19.0366 7.84286 18.622C6.84193 18.2074 5.93245 17.5997 5.16637 16.8336C4.40029 16.0675 3.7926 15.1581 3.37799 14.1571C2.96339 13.1562 2.75 12.0834 2.75 11M11 19.25C13.2917 16.9583 14.4375 13.9792 14.4375 11M11 19.25C8.70833 16.9583 7.5625 13.9792 7.5625 11M2.75 11C2.75 8.81196 3.61919 6.71354 5.16637 5.16637C6.71354 3.61919 8.81196 2.75 11 2.75M2.75 11H7.5625M11 2.75C13.2917 5.04167 14.4375 8.02083 14.4375 11M11 2.75C8.70833 5.04167 7.5625 8.02083 7.5625 11M7.5625 11H14.4375" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#193F35"/>
              </svg>
            </div>
            <div data-layer="Język" className="JZyk flex-1 justify-start text-green-900 text-base font-extrabold font-['Nunito'] leading-5">Język</div>
            <div data-layer="Polski" className="Polski justify-start text-neutral-500 text-xs font-normal font-['Inter'] leading-4">Polski</div>
            <div data-svg-wrapper data-layer="Ikona: next" className="IkonaNext relative">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6.75 3.75L12 9L6.75 14.25" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#69756A"/>
              </svg>
            </div>
          </div>
          <div data-layer="Zasady gry" className="ZasadyGry self-stretch p-3.5 inline-flex justify-start items-center gap-2.5 overflow-hidden">
            <div data-svg-wrapper data-layer="Ikona: help" className="IkonaHelp relative">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8.25 8.25C8.25 7.52065 8.53973 6.82118 9.05546 6.30546C9.57118 5.78973 10.2707 5.5 11 5.5C11.7293 5.5 12.4288 5.78973 12.9445 6.30546C13.4603 6.82118 13.75 7.52065 13.75 8.25C13.75 10.0833 11 10.0833 11 12.8333M11 16.5H11.0092" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#193F35"/>
              </svg>
            </div>
            <div data-layer="Zasady gry" className="ZasadyGry flex-1 justify-start text-green-900 text-base font-extrabold font-['Nunito'] leading-5">Zasady gry</div>
            <div data-svg-wrapper data-layer="Ikona: next" className="IkonaNext relative">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6.75 3.75L12 9L6.75 14.25" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#69756A"/>
              </svg>
            </div>
          </div>
          <div data-layer="Podziel się opinią" className="PodzielSiOpini self-stretch p-3.5 inline-flex justify-start items-center gap-2.5 overflow-hidden">
            <div data-svg-wrapper data-layer="Ikona: heart" className="IkonaHeart relative">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19.0667 4.21667C18.5981 3.7455 18.0411 3.3716 17.4276 3.11645C16.814 2.86131 16.1561 2.72997 15.4917 2.72997C14.8272 2.72997 14.1693 2.86131 13.5557 3.11645C12.9422 3.3716 12.3852 3.7455 11.9167 4.21667L11 5.225L9.99165 4.21667C9.0435 3.26852 7.75754 2.73585 6.41665 2.73585C5.07577 2.73585 3.7898 3.26852 2.84165 4.21667C1.8935 5.16482 1.36084 6.45078 1.36084 7.79167C1.36084 9.13255 1.8935 10.4185 2.84165 11.3667L11 19.25L19.0667 11.3667C19.5378 10.8981 19.9117 10.3411 20.1669 9.72757C20.422 9.11404 20.5534 8.45613 20.5534 7.79167C20.5534 7.1272 20.422 6.46929 20.1669 5.85576C19.9117 5.24223 19.5378 4.68519 19.0667 4.21667Z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#193F35"/>
              </svg>
            </div>
            <div data-layer="Podziel się opinią" className="PodzielSiOpini flex-1 justify-start text-green-900 text-base font-extrabold font-['Nunito'] leading-5">Podziel się opinią</div>
            <div data-svg-wrapper data-layer="Ikona: next" className="IkonaNext relative">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6.75 3.75L12 9L6.75 14.25" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#69756A"/>
              </svg>
            </div>
          </div>
        </div>
        <div data-layer="Kto przy choince?
        Wersja 1.0.0  •  Zrobi" className="KtoPrzyChoinceWersja100Zrobi self-stretch text-center justify-start text-neutral-500 text-xs font-normal font-['Inter'] leading-4">Kto przy choince?<br/>Wersja 1.0.0  •  Zrobione z odrobiną magii</div>
      </div>
      <div data-layer="Wskaźnik gestów" className="WskaNikGestW self-stretch h-16 pb-3 flex flex-col justify-end items-center overflow-hidden">
        <div data-layer="Pasek gestów" className="PasekGestW w-32 h-[5px] bg-green-900 rounded-[3px]" />
      </div>
    </div>
  );
}
