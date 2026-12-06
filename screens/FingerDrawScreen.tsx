type FingerDrawScreenProps = {
  playerCount?: number;
  activePlayers?: number[];
  countdown?: number | null;
};

const PLAYER_POSITIONS = [
  { left: 12, top: 20 },
  { left: 220, top: 20 },
  { left: 12, top: 210 },
  { left: 220, top: 210 },
  { left: 116, top: 20 },
  { left: 116, top: 210 },
];

const PLAYER_COLORS = [
  { fill: "#fecaca", ring: "#fee2e2" },
  { fill: "#d4d4d8", ring: "#d4d4d8" },
  { fill: "#fdba74", ring: "#fdba74" },
  { fill: "#cbd5e1", ring: "#cbd5e1" },
  { fill: "#fde68a", ring: "#fde68a" },
  { fill: "#bae6fd", ring: "#bae6fd" },
];

export default function FingerDrawScreen({
  playerCount = 4,
  activePlayers = [],
  countdown = null,
}: FingerDrawScreenProps) {
  const centerLabel = countdown === null ? String(activePlayers.length) : String(countdown);
  const instruction = countdown !== null
    ? "LOSUJĘ…"
    : activePlayers.length === playerCount
      ? "GOTOWI!"
      : "CZEKA NA PALCE";

  return (
    <div data-layer="06 · Losowanie palcem" className="LosowaniePalcem w-96 h-[874px] bg-green-900 rounded-[36px] inline-flex flex-col justify-start items-start overflow-hidden">
      <div data-layer="Pasek stanu" className="PasekStanu self-stretch h-14 px-7 inline-flex justify-between items-center overflow-hidden">
        <div data-layer="9:41" className="41 justify-start text-orange-50 text-sm font-extrabold font-['Nunito'] leading-5">9:41</div>
        <div data-layer="•••  ▰" className="justify-start text-orange-50 text-base font-extrabold font-['Nunito'] leading-5">•••  ▰</div>
      </div>
      <div data-layer="Nagłówek" className="NagWek self-stretch h-16 px-6 inline-flex justify-start items-center gap-3 overflow-hidden">
        <div data-svg-wrapper data-layer="Ikona: back" className="IkonaBack relative">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 5L8 12L15 19" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#FAF4E8"/>
          </svg>
        </div>
        <div data-layer="Losowanie" className="Losowanie flex-1 justify-start text-orange-50 text-lg font-extrabold font-['Nunito'] leading-7">Losowanie</div>
        <div data-svg-wrapper data-layer="Ikona: help" className="IkonaHelp relative">
          <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.625 8.625C8.625 7.8625 8.9279 7.13124 9.46707 6.59207C10.0062 6.0529 10.7375 5.75 11.5 5.75C12.2625 5.75 12.9938 6.0529 13.5329 6.59207C14.0721 7.13124 14.375 7.8625 14.375 8.625C14.375 10.5417 11.5 10.5417 11.5 13.4167M11.5 17.25H11.5096" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#FAF4E8"/>
          </svg>
        </div>
      </div>
      <div data-layer="Treść" className="Tre self-stretch h-[694px] px-6 pt-3 pb-4 flex flex-col justify-start items-start gap-3.5 overflow-hidden">
        <div data-layer="RUNDA 01  /  ŚWIĄTECZNY MIKS" className="Runda01WiTecznyMiks size- p-2 bg-gray-700 rounded-[20px] inline-flex justify-start items-start gap-1.5 overflow-hidden">
          <div data-layer="RUNDA 01  /  ŚWIĄTECZNY MIKS" className="Runda01WiTecznyMiks justify-start text-orange-50 text-xs font-extrabold font-['Nunito'] leading-4">RUNDA 01  /  ŚWIĄTECZNY MIKS</div>
        </div>
        <div data-layer="Palce na ekran!" className="PalceNaEkran self-stretch text-center justify-start text-orange-50 text-3xl font-extrabold font-['Nunito'] leading-10">Palce na ekran!</div>
        <div data-layer="Każdy przytrzymuje jeden palec. Nie puszczajcie aż do końca losowania." className="KaDyPrzytrzymujeJedenPalecNiePusz self-stretch text-center justify-start text-neutral-300 text-sm font-normal font-['Inter'] leading-5">Każdy przytrzymuje jeden palec.<br/>Nie puszczajcie aż do końca losowania.</div>
        <div data-layer="Pole dotyku czterech graczy" className="PoleDotykuCzterechGraczy self-stretch h-96 relative bg-teal-900 rounded-[32px] flex flex-col justify-start items-start overflow-hidden">
          {PLAYER_POSITIONS.slice(0, playerCount).map((position, index) => {
            const playerNumber = index + 1;
            const isActive = activePlayers.includes(playerNumber);
            const color = PLAYER_COLORS[index];

            return (
              <div key={playerNumber} data-layer={`Gracz ${playerNumber}`} aria-label={`Gracz ${playerNumber}${isActive ? ", dotyka ekranu" : ""}`}>
                <div
                  aria-hidden="true"
                  className="absolute size-24 rounded-full border"
                  style={{
                    left: position.left - 9,
                    top: position.top - 9,
                    borderColor: color.ring,
                    borderWidth: isActive ? 4 : 1,
                    boxShadow: isActive ? `0 0 18px ${color.ring}` : "none",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute size-20 rounded-full"
                  style={{
                    left: position.left,
                    top: position.top,
                    backgroundColor: color.fill,
                    transform: isActive ? "scale(0.88)" : "scale(1)",
                  }}
                />
                <div
                  className="absolute h-12 w-20 text-center text-4xl font-extrabold leading-[51.80px] text-green-900"
                  style={{ left: position.left, top: position.top + 12 }}
                >
                  {playerNumber}
                </div>
                <div
                  className="absolute h-3.5 w-24 text-center text-[10px] font-extrabold leading-3 text-orange-50"
                  style={{ left: position.left - 3, top: position.top + 88 }}
                >
                  GRACZ {playerNumber}
                </div>
              </div>
            );
          })}
          <div className="absolute left-0 right-0 top-[132px] text-center text-5xl font-extrabold leading-[68.60px] text-orange-50" aria-live="polite">
            {centerLabel}
          </div>
          <div className="absolute left-0 right-0 top-[200px] text-center text-[10px] font-extrabold leading-3 text-neutral-300">
            {instruction}
          </div>
        </div>
        <div data-layer="Liczba graczy" className="LiczbaGraczy self-stretch p-3 bg-gray-700 rounded-2xl inline-flex justify-center items-start gap-2 overflow-hidden">
          <div data-svg-wrapper data-layer="Ikona: check" className="IkonaCheck relative">
            <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3.95825 9.5L7.12492 12.6667L15.0416 4.75" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#EABD68"/>
            </svg>
          </div>
          <div data-layer="4 palce na ekranie • komplet!" className="PalceNaEkranieKomplet text-center justify-start text-orange-50 text-xs font-extrabold font-['Nunito'] leading-5">{activePlayers.length} / {playerCount} palce na ekranie</div>
        </div>
        <div data-layer="Losowanie rozpoczyna się automatycznie, gdy wszyscy przytrzymają palce." className="LosowanieRozpoczynaSiAutomatycznie self-stretch text-center justify-start text-neutral-300 text-xs font-normal font-['Inter'] leading-4">Losowanie rozpoczyna się automatycznie,<br/>gdy wszyscy przytrzymają palce.</div>
      </div>
      <div data-layer="Wskaźnik gestów" className="WskaNikGestW self-stretch h-16 pb-3 flex flex-col justify-end items-center overflow-hidden">
        <div data-layer="Pasek gestów" className="PasekGestW w-32 h-[5px] bg-orange-50 rounded-[3px]" />
      </div>
    </div>
  );
}
