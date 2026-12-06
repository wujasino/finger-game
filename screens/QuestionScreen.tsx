type QuestionScreenProps = {
  playerNumber?: number;
  round?: number;
  categoryName?: string;
  question?: string;
};

export default function QuestionScreen({
  playerNumber = 3,
  round = 1,
  categoryName = "Świąteczny miks",
  question = "Gdyby Twoje święta były filmem, jaki miałyby tytuł i dlaczego?",
}: QuestionScreenProps) {
  const roundLabel = `RUNDA ${String(round).padStart(2, "0")}`;

  return (
    <div data-layer="08 · Pytanie" className="Pytanie w-96 h-[874px] bg-orange-50 rounded-[36px] inline-flex flex-col justify-start items-start overflow-hidden">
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
        <div data-layer="Czas na odpowiedź" className="CzasNaOdpowied flex-1 justify-start text-green-900 text-lg font-extrabold font-['Nunito'] leading-7">Czas na odpowiedź</div>
        <div data-svg-wrapper data-layer="Ikona: help" className="IkonaHelp relative">
          <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.625 8.625C8.625 7.8625 8.9279 7.13124 9.46707 6.59207C10.0062 6.0529 10.7375 5.75 11.5 5.75C12.2625 5.75 12.9938 6.0529 13.5329 6.59207C14.0721 7.13124 14.375 7.8625 14.375 8.625C14.375 10.5417 11.5 10.5417 11.5 13.4167M11.5 17.25H11.5096" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#193F35"/>
          </svg>
        </div>
      </div>
      <div data-layer="Treść" className="Tre self-stretch h-[694px] px-6 pt-3 pb-4 flex flex-col justify-start items-start gap-3 overflow-hidden">
        <div data-layer="Runda i gracz" className="RundaIGracz self-stretch inline-flex justify-start items-start gap-2 overflow-hidden">
          <div data-layer={roundLabel} className="Runda01 size- p-2 bg-neutral-200 rounded-[20px] flex justify-start items-start gap-1.5 overflow-hidden">
            <div data-layer={roundLabel} className="Runda01 justify-start text-green-900 text-xs font-extrabold font-['Nunito'] leading-4">{roundLabel}</div>
          </div>
          <div data-layer={`ODPOWIADA GRACZ ${playerNumber}`} className="OdpowiadaGracz3 size- p-2 bg-orange-300 rounded-[20px] flex justify-start items-start gap-1.5 overflow-hidden">
            <div data-layer={`ODPOWIADA GRACZ ${playerNumber}`} className="OdpowiadaGracz3 justify-start text-green-900 text-xs font-extrabold font-['Nunito'] leading-4">ODPOWIADA GRACZ {playerNumber}</div>
          </div>
        </div>
        <div data-layer="Niech popłyną opowieści!" className="NiechPopYnOpowieCi self-stretch justify-start text-green-900 text-3xl font-extrabold font-['Nunito'] leading-9">Niech popłyną<br/>opowieści!</div>
        <div data-layer="Karta świątecznego pytania" className="KartaWiTecznegoPytania self-stretch p-6 bg-green-900 rounded-3xl flex flex-col justify-start items-center gap-6 overflow-hidden">
          <div data-svg-wrapper data-layer="Ikona: gift" className="IkonaGift relative">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M11.6667 15H5V21.6667H8.33333M11.6667 15H20M11.6667 15C10.6778 15 9.71106 14.7068 8.88882 14.1574C8.06657 13.6079 7.42571 12.8271 7.04727 11.9134C6.66883 10.9998 6.56981 9.99446 6.76274 9.02455C6.95567 8.05465 7.43187 7.16373 8.13113 6.46447C8.8304 5.76521 9.72131 5.289 10.6912 5.09608C11.6611 4.90315 12.6665 5.00217 13.5801 5.3806C14.4937 5.75904 15.2746 6.39991 15.824 7.22215C16.3734 8.0444 16.6667 9.0111 16.6667 10L20 15M20 15H28.3333M20 15V21.6667M20 15L23.3333 10C23.3333 9.0111 23.6266 8.0444 24.176 7.22215C24.7254 6.39991 25.5063 5.75904 26.4199 5.3806C27.3335 5.00217 28.3389 4.90315 29.3088 5.09608C30.2787 5.289 31.1696 5.76521 31.8689 6.46447C32.5681 7.16373 33.0443 8.05465 33.2373 9.02455C33.4302 9.99446 33.3312 10.9998 32.9527 11.9134C32.5743 12.8271 31.9334 13.6079 31.1112 14.1574C30.2889 14.7068 29.3222 15 28.3333 15M28.3333 15H35V21.6667H31.6667M31.6667 21.6667H20M31.6667 21.6667V35H20M20 21.6667H8.33333M20 21.6667V35M8.33333 21.6667V35H20" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#EABD68"/>
            </svg>
          </div>
          <div data-layer={categoryName.toLocaleUpperCase("pl-PL")} className="WiTecznyMiks self-stretch text-center justify-start text-orange-300 text-xs font-extrabold font-['Nunito'] leading-4">{categoryName.toLocaleUpperCase("pl-PL")}</div>
          <div data-layer="Question text" className="GdybyTwojeWiTaByYFilmemJakiMia self-stretch text-center justify-start text-orange-50 text-3xl font-extrabold font-['Nunito'] leading-9">{question}</div>
          <div data-layer="Nie ma złych odpowiedzi. Są tylko dobre historie." className="NieMaZYchOdpowiedziSTylkoDobre self-stretch text-center justify-start text-neutral-300 text-xs font-normal font-['Inter'] leading-4">Nie ma złych odpowiedzi.<br/>Są tylko dobre historie.</div>
        </div>
        <div data-layer="Następna runda" className="NastPnaRunda self-stretch p-4 bg-rose-700 rounded-[20px] inline-flex justify-center items-center gap-2.5 overflow-hidden">
          <div data-svg-wrapper data-layer="Ikona: next" className="IkonaNext relative">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8.25 4.58333L14.6667 11L8.25 17.4167" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#FFFCF5"/>
            </svg>
          </div>
          <div data-layer="Następna runda" className="NastPnaRunda text-center justify-start text-stone-50 text-base font-extrabold font-['Nunito'] leading-6">Następna runda</div>
        </div>
        <div data-layer="Inne pytanie" className="InnePytanie self-stretch p-4 bg-neutral-200 rounded-[20px] inline-flex justify-center items-center gap-2.5 overflow-hidden">
          <div data-layer="Inne pytanie" className="InnePytanie text-center justify-start text-green-900 text-base font-extrabold font-['Nunito'] leading-6">Inne pytanie</div>
        </div>
        <div data-layer="Bez pośpiechu. To Wasz wspólny czas." className="BezPoPiechuToWaszWspLnyCzas self-stretch text-center justify-start text-neutral-500 text-xs font-normal font-['Inter'] leading-4">Bez pośpiechu. To Wasz wspólny czas.</div>
      </div>
      <div data-layer="Wskaźnik gestów" className="WskaNikGestW self-stretch h-16 pb-3 flex flex-col justify-end items-center overflow-hidden">
        <div data-layer="Pasek gestów" className="PasekGestW w-32 h-[5px] bg-green-900 rounded-[3px]" />
      </div>
    </div>
  );
}
