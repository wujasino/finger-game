type DrawResultScreenProps = {
  playerNumber?: number;
  round?: number;
  categoryName?: string;
};

export default function DrawResultScreen({
  playerNumber = 3,
  round = 1,
  categoryName = "Świąteczny miks",
}: DrawResultScreenProps) {
  const roundLabel = `RUNDA ${String(round).padStart(2, "0")}  /  ${categoryName.toLocaleUpperCase("pl-PL")}`;

  return (
    <div data-layer="07 · Wynik losowania" className="WynikLosowania w-96 h-[874px] bg-orange-50 rounded-[36px] inline-flex flex-col justify-start items-start overflow-hidden">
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
        <div data-layer="Wynik losowania" className="WynikLosowania flex-1 justify-start text-green-900 text-lg font-extrabold font-['Nunito'] leading-7">Wynik losowania</div>
        <div data-svg-wrapper data-layer="Ikona: help" className="IkonaHelp relative">
          <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.625 8.625C8.625 7.8625 8.9279 7.13124 9.46707 6.59207C10.0062 6.0529 10.7375 5.75 11.5 5.75C12.2625 5.75 12.9938 6.0529 13.5329 6.59207C14.0721 7.13124 14.375 7.8625 14.375 8.625C14.375 10.5417 11.5 10.5417 11.5 13.4167M11.5 17.25H11.5096" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#193F35"/>
          </svg>
        </div>
      </div>
      <div data-layer="Treść" className="Tre self-stretch h-[694px] px-6 pt-3 pb-4 flex flex-col justify-start items-start gap-3 overflow-hidden">
        <div data-layer={roundLabel} className="Runda01WiTecznyMiks size- p-2 bg-neutral-200 rounded-[20px] inline-flex justify-start items-start gap-1.5 overflow-hidden">
          <div data-layer={roundLabel} className="Runda01WiTecznyMiks justify-start text-green-900 text-xs font-extrabold font-['Nunito'] leading-4">{roundLabel}</div>
        </div>
        <div data-layer="Ho, ho… Twoja kolej!" className="HoHoTwojaKolej self-stretch text-center justify-start text-green-900 text-4xl font-extrabold font-['Nunito'] leading-10">Ho, ho…<br/>Twoja kolej!</div>
        <div data-layer="Zwycięski dotyk gracza 3" className="ZwyciSkiDotykGracza3 self-stretch h-60 relative flex flex-col justify-start items-start overflow-hidden">
          <div data-layer="Okrąg dotyku" className="OkrGDotyku size-56 left-[66px] top-[15px] absolute rounded-full border border-orange-200" />
          <div data-layer="Okrąg dotyku" className="OkrGDotyku size-48 left-[84px] top-[33px] absolute rounded-full border-2 border-orange-200" />
          <div data-layer="Okrąg dotyku" className="OkrGDotyku size-36 left-[104px] top-[53px] absolute bg-orange-300 rounded-full" />
          <div data-layer={String(playerNumber)} className="w-36 h-24 left-[104px] top-[68px] absolute text-center justify-start text-green-900 text-7xl font-extrabold font-['Nunito'] leading-[95.20px]">{playerNumber}</div>
          <div data-svg-wrapper data-layer="Ikona: spark" className="IkonaSpark left-[285px] top-[31px] absolute">
            <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 2.5L18.75 11.25L27.5 15L18.75 18.75L15 27.5L11.25 18.75L2.5 15L11.25 11.25L15 2.5Z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#BB403E"/>
            </svg>
          </div>
          <div data-svg-wrapper data-layer="Ikona: star" className="IkonaStar left-[34px] top-[172px] absolute">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M11 2.75L13.5667 7.975L19.25 8.8L15.125 12.8333L16.1333 18.5167L11 15.8583L5.86667 18.5167L6.875 12.8333L2.75 8.8L8.43333 7.975L11 2.75Z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#193F35"/>
            </svg>
          </div>
          <div data-layer={`GRACZ ${playerNumber}`} className="Gracz3 size- p-2 left-[130px] top-[210px] absolute bg-green-900 rounded-[20px] inline-flex justify-start items-start gap-1.5 overflow-hidden">
            <div data-layer={`GRACZ ${playerNumber}`} className="Gracz3 justify-start text-orange-50 text-xs font-extrabold font-['Nunito'] leading-4">GRACZ {playerNumber}</div>
          </div>
        </div>
        <div data-layer="Los wybrał Ciebie." className="LosWybraCiebie self-stretch text-center justify-start text-green-900 text-xl font-extrabold font-['Nunito'] leading-7">Los wybrał Ciebie.</div>
        <div data-layer="Pozostali mogą już zabrać palce. Za chwilę odkryjesz swoje pytanie." className="PozostaliMogJuZabraPalceZaChwi self-stretch text-center justify-start text-neutral-500 text-sm font-normal font-['Inter'] leading-5">Pozostali mogą już zabrać palce.<br/>Za chwilę odkryjesz swoje pytanie.</div>
        <div data-layer="Pokaż pytanie" className="PokaPytanie self-stretch p-4 bg-rose-700 rounded-[20px] inline-flex justify-center items-center gap-2.5 overflow-hidden">
          <div data-svg-wrapper data-layer="Ikona: gift" className="IkonaGift relative">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6.41667 8.25H2.75V11.9167H4.58333M6.41667 8.25H11M6.41667 8.25C5.87277 8.25 5.34108 8.08872 4.88885 7.78654C4.43661 7.48437 4.08414 7.05488 3.876 6.55238C3.66786 6.04988 3.6134 5.49695 3.71951 4.9635C3.82562 4.43006 4.08753 3.94005 4.47212 3.55546C4.85672 3.17086 5.34672 2.90895 5.88017 2.80284C6.41362 2.69673 6.96655 2.75119 7.46905 2.95933C7.97154 3.16747 8.40103 3.51995 8.70321 3.97218C9.00538 4.42442 9.16667 4.9561 9.16667 5.5L11 8.25M11 8.25H15.5833M11 8.25V11.9167M11 8.25L12.8333 5.5C12.8333 4.9561 12.9946 4.42442 13.2968 3.97218C13.599 3.51995 14.0285 3.16747 14.531 2.95933C15.0335 2.75119 15.5864 2.69673 16.1198 2.80284C16.6533 2.90895 17.1433 3.17086 17.5279 3.55546C17.9125 3.94005 18.1744 4.43006 18.2805 4.9635C18.3866 5.49695 18.3321 6.04988 18.124 6.55238C17.9159 7.05488 17.5634 7.48437 17.1112 7.78654C16.6589 8.08872 16.1272 8.25 15.5833 8.25M15.5833 8.25H19.25V11.9167H17.4167M17.4167 11.9167H11M17.4167 11.9167V19.25H11M11 11.9167H4.58333M11 11.9167V19.25M4.58333 11.9167V19.25H11" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#FFFCF5"/>
            </svg>
          </div>
          <div data-layer="Pokaż pytanie" className="PokaPytanie text-center justify-start text-stone-50 text-base font-extrabold font-['Nunito'] leading-6">Pokaż pytanie</div>
        </div>
        <div data-layer="Losuj jeszcze raz" className="LosujJeszczeRaz self-stretch p-4 bg-neutral-200 rounded-[20px] inline-flex justify-center items-center gap-2.5 overflow-hidden">
          <div data-layer="Losuj jeszcze raz" className="LosujJeszczeRaz text-center justify-start text-green-900 text-base font-extrabold font-['Nunito'] leading-6">Losuj jeszcze raz</div>
        </div>
        <div data-layer="Każdy ma taką samą szansę." className="KaDyMaTakSamSzans self-stretch text-center justify-start text-neutral-500 text-xs font-normal font-['Inter'] leading-4">Każdy ma taką samą szansę.</div>
      </div>
      <div data-layer="Wskaźnik gestów" className="WskaNikGestW self-stretch h-16 pb-3 flex flex-col justify-end items-center overflow-hidden">
        <div data-layer="Pasek gestów" className="PasekGestW w-32 h-[5px] bg-green-900 rounded-[3px]" />
      </div>
    </div>
  );
}
