type CategoriesScreenProps = {
  selectedCategory?: string;
};

export default function CategoriesScreen({
  selectedCategory = "Świąteczny miks",
}: CategoriesScreenProps) {
  return (
    <div data-layer="03 · Kategorie" data-selected-category={selectedCategory} className="Kategorie w-96 h-[874px] bg-orange-50 rounded-[36px] inline-flex flex-col justify-start items-start overflow-hidden">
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
        <div data-layer="Kategorie" className="Kategorie flex-1 justify-start text-green-900 text-lg font-extrabold font-['Nunito'] leading-7">Kategorie</div>
        <div data-svg-wrapper data-layer="Ikona: help" className="IkonaHelp relative">
          <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8.625 8.625C8.625 7.8625 8.9279 7.13124 9.46707 6.59207C10.0062 6.0529 10.7375 5.75 11.5 5.75C12.2625 5.75 12.9938 6.0529 13.5329 6.59207C14.0721 7.13124 14.375 7.8625 14.375 8.625C14.375 10.5417 11.5 10.5417 11.5 13.4167M11.5 17.25H11.5096" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#193F35"/>
          </svg>
        </div>
      </div>
      <div data-layer="Treść" className="Tre self-stretch h-[694px] px-6 pt-3 pb-4 flex flex-col justify-start items-start gap-3.5 overflow-hidden">
        <div data-layer="Na co macie
        dziś ochotę?" className="NaCoMacieDziOchot self-stretch justify-start text-green-900 text-3xl font-extrabold font-['Nunito'] leading-9">Na co macie<br/>dziś ochotę?</div>
        <div data-layer="Wybierz temat na wspólny wieczór." className="WybierzTematNaWspLnyWieczR self-stretch justify-start text-neutral-500 text-sm font-normal font-['Inter'] leading-5">Wybierz temat na wspólny wieczór.</div>
        <div data-layer="Świąteczny miks" className="WiTecznyMiks self-stretch p-3.5 bg-stone-50 rounded-[20px] inline-flex justify-start items-center gap-3 overflow-hidden">
          <div data-layer="Symbol kategorii" className="SymbolKategorii size- p-2.5 bg-red-100 rounded-2xl flex justify-start items-start overflow-hidden">
            <div data-svg-wrapper data-layer="Ikona: gift" className="IkonaGift relative">
              <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7.29167 9.375H3.125V13.5417H5.20833M7.29167 9.375H12.5M7.29167 9.375C6.6736 9.375 6.06941 9.19172 5.55551 8.84834C5.04161 8.50496 4.64107 8.01691 4.40454 7.44589C4.16802 6.87487 4.10613 6.24653 4.22671 5.64034C4.34729 5.03415 4.64492 4.47733 5.08196 4.04029C5.519 3.60325 6.07582 3.30563 6.68201 3.18505C7.2882 3.06447 7.91653 3.12635 8.48755 3.36288C9.05857 3.5994 9.54663 3.99994 9.89001 4.51384C10.2334 5.02775 10.4167 5.63193 10.4167 6.25L12.5 9.375M12.5 9.375H17.7083M12.5 9.375V13.5417M12.5 9.375L14.5833 6.25C14.5833 5.63193 14.7666 5.02775 15.11 4.51384C15.4534 3.99994 15.9414 3.5994 16.5124 3.36288C17.0835 3.12635 17.7118 3.06447 18.318 3.18505C18.9242 3.30563 19.481 3.60325 19.918 4.04029C20.3551 4.47733 20.6527 5.03415 20.7733 5.64034C20.8939 6.24653 20.832 6.87487 20.5955 7.44589C20.3589 8.01691 19.9584 8.50496 19.4445 8.84834C18.9306 9.19172 18.3264 9.375 17.7083 9.375M17.7083 9.375H21.875V13.5417H19.7917M19.7917 13.5417H12.5M19.7917 13.5417V21.875H12.5M12.5 13.5417H5.20833M12.5 13.5417V21.875M5.20833 13.5417V21.875H12.5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#193F35"/>
              </svg>
            </div>
          </div>
          <div data-layer="Opis kategorii" className="OpisKategorii flex-1 inline-flex flex-col justify-start items-start gap-[3px] overflow-hidden">
            <div data-layer="Świąteczny miks" className="WiTecznyMiks self-stretch justify-start text-green-900 text-base font-extrabold font-['Nunito'] leading-6">Świąteczny miks</div>
            <div data-layer="Trochę magii, trochę niespodzianek" className="TrochMagiiTrochNiespodzianek self-stretch justify-start text-neutral-500 text-xs font-normal font-['Inter'] leading-4">Trochę magii, trochę niespodzianek</div>
          </div>
          <div data-svg-wrapper data-layer="Ikona: next" className="IkonaNext relative">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7.5 4.16667L13.3333 10L7.5 15.8333" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#69756A"/>
            </svg>
          </div>
        </div>
        <div data-layer="Przy rodzinnym stole" className="PrzyRodzinnymStole self-stretch p-3.5 bg-stone-50 rounded-[20px] inline-flex justify-start items-center gap-3 overflow-hidden">
          <div data-layer="Symbol kategorii" className="SymbolKategorii size- p-2.5 bg-neutral-200 rounded-2xl flex justify-start items-start overflow-hidden">
            <div data-svg-wrapper data-layer="Ikona: heart" className="IkonaHeart relative">
              <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M21.6667 4.79167C21.1343 4.25625 20.5013 3.83136 19.8041 3.54143C19.1069 3.25149 18.3593 3.10223 17.6042 3.10223C16.8491 3.10223 16.1015 3.25149 15.4043 3.54143C14.7071 3.83136 14.0741 4.25625 13.5417 4.79167L12.5 5.9375L11.3542 4.79167C10.2767 3.71423 8.81542 3.10892 7.29169 3.10892C5.76796 3.10892 4.30663 3.71423 3.22919 4.79167C2.15175 5.86911 1.54645 7.33043 1.54645 8.85417C1.54645 10.3779 2.15175 11.8392 3.22919 12.9167L12.5 21.875L21.6667 12.9167C22.2021 12.3843 22.627 11.7512 22.9169 11.0541C23.2069 10.3569 23.3561 9.60924 23.3561 8.85417C23.3561 8.09909 23.2069 7.35147 22.9169 6.65428C22.627 5.95708 22.2021 5.32408 21.6667 4.79167Z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#193F35"/>
              </svg>
            </div>
          </div>
          <div data-layer="Opis kategorii" className="OpisKategorii flex-1 inline-flex flex-col justify-start items-start gap-[3px] overflow-hidden">
            <div data-layer="Przy rodzinnym stole" className="PrzyRodzinnymStole self-stretch justify-start text-green-900 text-base font-extrabold font-['Nunito'] leading-6">Przy rodzinnym stole</div>
            <div data-layer="Historie, które nas zbliżają" className="HistorieKtReNasZbliAj self-stretch justify-start text-neutral-500 text-xs font-normal font-['Inter'] leading-4">Historie, które nas zbliżają</div>
          </div>
          <div data-svg-wrapper data-layer="Ikona: next" className="IkonaNext relative">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7.5 4.16666L13.3333 10L7.5 15.8333" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#69756A"/>
            </svg>
          </div>
        </div>
        <div data-layer="Śmiechu warte" className="MiechuWarte self-stretch p-3.5 bg-stone-50 rounded-[20px] inline-flex justify-start items-center gap-3 overflow-hidden">
          <div data-layer="Symbol kategorii" className="SymbolKategorii size- p-2.5 bg-amber-100 rounded-2xl flex justify-start items-start overflow-hidden">
            <div data-svg-wrapper data-layer="Ikona: star" className="IkonaStar relative">
              <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.5 3.125L15.4167 9.0625L21.875 10L17.1875 14.5833L18.3333 21.0417L12.5 18.0208L6.66667 21.0417L7.8125 14.5833L3.125 10L9.58333 9.0625L12.5 3.125Z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#193F35"/>
              </svg>
            </div>
          </div>
          <div data-layer="Opis kategorii" className="OpisKategorii flex-1 inline-flex flex-col justify-start items-start gap-[3px] overflow-hidden">
            <div data-layer="Śmiechu warte" className="MiechuWarte self-stretch justify-start text-green-900 text-base font-extrabold font-['Nunito'] leading-6">Śmiechu warte</div>
            <div data-layer="Pytania z przymrużeniem oka" className="PytaniaZPrzymruEniemOka self-stretch justify-start text-neutral-500 text-xs font-normal font-['Inter'] leading-4">Pytania z przymrużeniem oka</div>
          </div>
          <div data-svg-wrapper data-layer="Ikona: next" className="IkonaNext relative">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7.5 4.16667L13.3333 10L7.5 15.8333" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#69756A"/>
            </svg>
          </div>
        </div>
        <div data-layer="Zimowe wspomnienia" className="ZimoweWspomnienia self-stretch p-3.5 bg-stone-50 rounded-[20px] inline-flex justify-start items-center gap-3 overflow-hidden">
          <div data-layer="Symbol kategorii" className="SymbolKategorii size- p-2.5 bg-neutral-200 rounded-2xl flex justify-start items-start overflow-hidden">
            <div data-svg-wrapper data-layer="Ikona: tree" className="IkonaTree relative">
              <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.5 2.08334L5.20833 10.4167H9.375L3.125 17.7083H10.4167V22.9167H14.5833V17.7083H21.875L15.625 10.4167H19.7917L12.5 2.08334Z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#193F35"/>
              </svg>
            </div>
          </div>
          <div data-layer="Opis kategorii" className="OpisKategorii flex-1 inline-flex flex-col justify-start items-start gap-[3px] overflow-hidden">
            <div data-layer="Zimowe wspomnienia" className="ZimoweWspomnienia self-stretch justify-start text-green-900 text-base font-extrabold font-['Nunito'] leading-6">Zimowe wspomnienia</div>
            <div data-layer="Wróćcie do najcieplejszych chwil" className="WrCieDoNajcieplejszychChwil self-stretch justify-start text-neutral-500 text-xs font-normal font-['Inter'] leading-4">Wróćcie do najcieplejszych chwil</div>
          </div>
          <div data-svg-wrapper data-layer="Ikona: next" className="IkonaNext relative">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7.5 4.16666L13.3333 10L7.5 15.8333" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#69756A"/>
            </svg>
          </div>
        </div>
        <div data-layer="Możesz zmienić kategorię po każdej rundz" className="MoEszZmieniKategoriPoKaDejRundz self-stretch text-center justify-start text-neutral-500 text-xs font-normal font-['Inter'] leading-4">Możesz zmienić kategorię po każdej rundzie.</div>
        <div data-layer={`Gramy w ${selectedCategory.toLocaleLowerCase("pl-PL")}`} className="GramyWWiTecznyMiks self-stretch p-4 bg-rose-700 rounded-[20px] inline-flex justify-center items-center gap-2.5 overflow-hidden">
          <div data-svg-wrapper data-layer="Ikona: next" className="IkonaNext relative">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.25 4.58333L14.6667 11L8.25 17.4167" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#FFFCF5"/>
            </svg>
          </div>
          <div data-layer={`Gramy w ${selectedCategory.toLocaleLowerCase("pl-PL")}`} className="GramyWWiTecznyMiks text-center justify-start text-stone-50 text-base font-extrabold font-['Nunito'] leading-6">Gramy w {selectedCategory.toLocaleLowerCase("pl-PL")}</div>
        </div>
      </div>
      <div data-layer="Wskaźnik gestów" className="WskaNikGestW self-stretch h-16 pb-3 flex flex-col justify-end items-center overflow-hidden">
        <div data-layer="Pasek gestów" className="PasekGestW w-32 h-[5px] bg-green-900 rounded-[3px]" />
      </div>
    </div>
  );
}
