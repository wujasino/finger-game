type LoadingScreenProps = {
  progress: number;
};

export default function LoadingScreen({ progress }: LoadingScreenProps) {
  return (
    <div data-layer="01 · Ładowanie" className="Adowanie w-96 h-[874px] bg-green-900 rounded-[36px] inline-flex flex-col justify-start items-start overflow-hidden">
      <div data-layer="Pasek stanu" className="PasekStanu self-stretch h-14 px-7 inline-flex justify-between items-center overflow-hidden">
        <div data-layer="9:41" className="41 justify-start text-orange-50 text-sm font-extrabold font-['Nunito'] leading-5">9:41</div>
        <div data-layer="•••  ▰" className="justify-start text-orange-50 text-base font-extrabold font-['Nunito'] leading-5">•••  ▰</div>
      </div>
      <div data-layer="Nagłówek" className="NagWek self-stretch h-16 px-6 inline-flex justify-start items-center gap-3 overflow-hidden">
        <div data-layer="ŚWIĄTECZNA GRA TOWARZYSKA" className="WiTecznaGraTowarzyska flex-1 text-center justify-start text-orange-50 text-xs font-extrabold font-['Nunito'] leading-4">ŚWIĄTECZNA GRA TOWARZYSKA</div>
      </div>
      <div data-layer="Treść" className="Tre self-stretch h-[694px] px-6 pt-3 pb-4 flex flex-col justify-center items-center gap-5 overflow-hidden">
        <div data-layer="Kto przy
        choince?" className="KtoPrzyChoince self-stretch text-center justify-start text-orange-50 text-5xl font-extrabold font-['Nunito'] leading-[49.68px]">Kto przy<br/>choince?</div>
        <div data-layer="Piernikowy przyjaciel" className="PiernikowyPrzyjaciel size-72 relative overflow-hidden">
          <div data-layer="Generated illustration" className="GeneratedIllustration size-72 left-0 top-0 absolute">
            <div data-layer="Frame" className="Frame size-72 left-0 top-0 absolute overflow-hidden">
              <div data-svg-wrapper data-layer="Vector" className="Vector left-[53px] top-[65px] absolute">
                <svg width="18" height="20" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 0C10.3333 5.33333 13.3333 8.66667 18 10C13.3333 11.3333 10.3333 14.6667 9 20C7.66667 14.6667 4.66667 11.3333 0 10C4.66667 8.66667 7.66667 5.33333 9 0Z" fill="#E8B65B"/>
                </svg>
              </div>
              <div data-svg-wrapper data-layer="Vector" className="Vector left-[215px] top-[43px] absolute">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 0C9.33333 4 12 6.66667 16 8C12 9.33333 9.33333 12 8 16C6.66667 12 4 9.33333 0 8C4 6.66667 6.66667 4 8 0Z" fill="#E8B65B"/>
                </svg>
              </div>
              <div data-svg-wrapper data-layer="Vector" className="Vector left-[43px] top-[185px] absolute">
                <svg width="17" height="28" viewBox="0 0 17 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15.2501 26.2501C11.2501 16.9168 6.58343 8.58342 1.25009 1.25009" strokeWidth="2.5" strokeLinecap="round" stroke="#173E34"/>
                </svg>
              </div>
              <div data-svg-wrapper data-layer="Vector" className="Vector left-[36px] top-[180px] absolute">
                <svg width="23" height="24" viewBox="0 0 23 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 14C5.33333 14 1.33333 11 0 5C5.33333 5.66667 9.33333 8.66667 12 14ZM13 16C11 10 11.6667 4.66667 15 0C17.6667 6 17 11.3333 13 16ZM17 22C9.66667 23.3333 5 21.3333 3 16C9 15.3333 13.6667 17.3333 17 22ZM18 24C16 18 17.3333 13.3333 22 10C24 16 22.6667 20.6667 18 24Z" fill="#173E34"/>
                </svg>
              </div>
              <div data-svg-wrapper data-layer="Vector" className="Vector left-[230px] top-[163px] absolute">
                <svg width="18" height="27" viewBox="0 0 18 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.25018 25.2502C6.58351 16.5835 11.5835 8.58349 16.2502 1.25016" strokeWidth="2.5" strokeLinecap="round" stroke="#173E34"/>
                </svg>
              </div>
              <div data-svg-wrapper data-layer="Vector" className="Vector left-[226.77px] top-[155px] absolute">
                <svg width="25" height="29" viewBox="0 0 25 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14.2308 15C13.5641 8.33333 15.2308 3.33333 19.2308 0C21.2308 5.33333 19.5641 10.3333 14.2308 15ZM12.2308 20C13.5641 13.3333 12.2308 8.33333 8.23077 5C4.89744 10.3333 6.23077 15.3333 12.2308 20ZM9.23077 25C15.8974 25.6667 20.8974 23.3333 24.2308 18C18.2308 16.6667 13.2308 19 9.23077 25ZM6.23077 29C6.89744 22.3333 5.23077 17.6667 1.23077 15C-1.4359 20.3333 0.230769 25 6.23077 29Z" fill="#173E34"/>
                </svg>
              </div>
              <div data-svg-wrapper data-layer="Vector" className="Vector left-[69.74px] top-[85.60px] absolute">
                <svg width="160" height="152" viewBox="0 0 160 152" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M45.2632 42.4C35.2632 46.4 26.5965 52.0667 19.2632 59.4L5.26316 73.4C-1.40351 80.7333 -1.73684 87.7333 4.26316 94.4C10.2632 100.4 16.9298 100.733 24.2632 95.4L38.2632 84.4C38.9298 94.4 35.9298 105.067 29.2632 116.4L21.2632 128.4C16.5965 137.067 18.9298 143.733 28.2632 148.4C36.9298 153.067 44.9298 151.067 52.2632 142.4L67.2632 120.4C69.9298 117.067 72.5965 117.733 75.2632 122.4L85.2632 143.4C89.2632 151.4 95.9298 153.733 105.263 150.4C113.93 147.067 116.263 141.067 112.263 132.4L103.263 110.4C100.596 103.067 100.596 92.0667 103.263 77.4C114.596 73.4 124.263 67.0667 132.263 58.4L149.263 37.4C157.93 28.7333 161.263 20.4 159.263 12.4C157.93 7.06667 154.93 4.73333 150.263 5.4C146.263 -0.6 141.93 -1.6 137.263 2.4C133.263 5.06667 131.596 9.4 132.263 15.4C127.596 12.7333 123.93 13.4 121.263 17.4C118.596 21.4 119.596 25.7333 124.263 30.4L114.263 42.4C110.263 46.4 104.93 48.7333 98.2632 49.4L45.2632 42.4Z" fill="#C98449"/>
                </svg>
              </div>
              <div data-svg-wrapper data-layer="Vector" className="Vector left-[95.55px] top-[59.55px] absolute">
                <svg width="91" height="82" viewBox="0 0 91 82" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M88.45 34.45C92.45 48.45 89.1167 60.45 78.45 70.45C69.7833 79.1167 58.45 82.7833 44.45 81.45C29.1167 81.45 17.1167 76.1167 8.45 65.45C-0.216667 54.7833 -2.21667 42.7833 2.45 29.45C6.45 15.45 15.45 6.45 29.45 2.45C44.7833 -2.21667 58.45 -0.216667 70.45 8.45C79.7833 14.45 85.7833 23.1167 88.45 34.45Z" fill="#C98449"/>
                </svg>
              </div>
              <div data-svg-wrapper data-layer="Vector" className="Vector left-[80px] top-[119px] absolute">
                <svg width="136" height="108" viewBox="0 0 136 108" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.00011 46.0004C4.00011 48.6671 6.33345 50.3337 9.00011 51.0004C11.6668 51.0004 14.0001 52.6671 16.0001 56.0004M126 2.00039C129.333 2.66705 132 4.33372 134 7.00039M21.0001 99.0004C23.6668 101.667 26.6668 103 30.0001 103C32.6668 102.334 35.0001 103 37.0001 105M81.0001 104C84.3334 102.667 87.3334 103 90.0001 105C92.6668 106.334 95.3334 106 98.0001 104" strokeWidth="4" strokeLinecap="round" stroke="#FFF5DF"/>
                </svg>
              </div>
              <div data-svg-wrapper data-layer="Vector" className="Vector left-[105px] top-[30.50px] absolute">
                <svg width="91" height="49" viewBox="0 0 91 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 48.5C2 34.5 7 22.5 15 12.5C21.6667 2.5 31 -1.5 43 0.5C57 1.16667 68.3333 6.16667 77 15.5C84.3333 22.1667 89 30.5 91 40.5L77 45.5C73 34.8333 67 28.8333 59 27.5C60.3333 34.1667 62.3333 40.1667 65 45.5L0 48.5Z" fill="#BD403E"/>
                </svg>
              </div>
              <div data-svg-wrapper data-layer="Vector" className="Vector left-[96.64px] top-[66.14px] absolute">
                <svg width="80" height="25" viewBox="0 0 80 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.36364 6.85714C26.0303 -1.14286 46.0303 -2.14286 67.3636 3.85714C74.697 5.19048 78.697 8.85714 79.3636 14.8571C80.0303 19.5238 77.697 22.5238 72.3636 23.8571C49.697 17.1905 28.697 17.5238 9.36364 24.8571C4.0303 25.5238 1.0303 23.5238 0.363636 18.8571C-0.969697 14.1905 1.36364 10.1905 7.36364 6.85714Z" fill="#FFF5DF"/>
                </svg>
              </div>
              <div data-svg-wrapper data-layer="Vector" className="Vector left-[180.50px] top-[63px] absolute">
                <svg width="27" height="28" viewBox="0 0 27 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.5 1C13.5 -1 16.8333 0 19.5 4C24.1667 4.66667 26.1667 7.33333 25.5 12C28.1667 16.6667 27.1667 20.3333 22.5 23C19.8333 27.6667 16.5 28.3333 12.5 25C7.16667 26.3333 3.83333 24.6667 2.5 20C-0.833333 16.6667 -0.833333 13 2.5 9C1.83333 5 4.16667 2.33333 9.5 1Z" fill="#FFF5DF"/>
                </svg>
              </div>
              <div data-svg-wrapper data-layer="Vector" className="Vector left-[104px] top-[108.50px] absolute">
                <svg width="16" height="11" viewBox="0 0 16 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path opacity="0.65" d="M8 11C12.4183 11 16 8.53757 16 5.5C16 2.46243 12.4183 0 8 0C3.58172 0 0 2.46243 0 5.5C0 8.53757 3.58172 11 8 11Z" fill="#BD403E"/>
                </svg>
              </div>
              <div data-svg-wrapper data-layer="Vector" className="Vector left-[161px] top-[107.50px] absolute">
                <svg width="16" height="11" viewBox="0 0 16 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path opacity="0.65" d="M8 11C12.4183 11 16 8.53757 16 5.5C16 2.46243 12.4183 0 8 0C3.58172 0 0 2.46243 0 5.5C0 8.53757 3.58172 11 8 11Z" fill="#BD403E"/>
                </svg>
              </div>
              <div data-svg-wrapper data-layer="Vector" className="Vector left-[120.60px] top-[98.40px] absolute">
                <svg width="7" height="10" viewBox="0 0 7 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.4 9.2C5.27777 9.2 6.8 7.14051 6.8 4.6C6.8 2.05949 5.27777 0 3.4 0C1.52223 0 0 2.05949 0 4.6C0 7.14051 1.52223 9.2 3.4 9.2Z" fill="#173E34"/>
                </svg>
              </div>
              <div data-svg-wrapper data-layer="Vector" className="Vector left-[153.60px] top-[97.40px] absolute">
                <svg width="7" height="10" viewBox="0 0 7 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.39999 9.2C5.27776 9.2 6.79999 7.14051 6.79999 4.6C6.79999 2.05949 5.27776 0 3.39999 0C1.52223 0 0 2.05949 0 4.6C0 7.14051 1.52223 9.2 3.39999 9.2Z" fill="#173E34"/>
                </svg>
              </div>
              <div data-svg-wrapper data-layer="Vector" className="Vector left-[131px] top-[115px] absolute">
                <svg width="24" height="10" viewBox="0 0 24 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.70001 2.70004C8.36668 10.0334 15.0333 9.70004 21.7 1.70004" strokeWidth="3.4" strokeLinecap="round" stroke="#173E34"/>
                </svg>
              </div>
              <div data-svg-wrapper data-layer="Vector" className="Vector left-[108px] top-[110px] absolute">
                <svg width="66" height="5" viewBox="0 0 66 5" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.30031 3.30031L5.30031 2.30031M60.3003 1.30031L64.3003 2.30031" strokeWidth="2.6" strokeLinecap="round" stroke="#FFF5DF"/>
                </svg>
              </div>
              <div data-svg-wrapper data-layer="Vector" className="Vector left-[140px] top-[142px] absolute">
                <svg width="29" height="43" viewBox="0 0 29 43" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 0C22.3333 6 27.3333 14 28 24L29 40C23 43.3333 16.6667 43 10 39L9 18C7 13.3333 4 9.66667 0 7L13 0Z" fill="#173E34"/>
                </svg>
              </div>
              <div data-svg-wrapper data-layer="Vector" className="Vector left-[108.86px] top-[130px] absolute">
                <svg width="66" height="24" viewBox="0 0 66 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.14286 0C21.4762 8 38.8095 8.33333 56.1429 1C60.1429 0.333333 62.8095 2 64.1429 6C66.1429 10.6667 65.1429 14.3333 61.1429 17C43.1429 26.3333 24.4762 26 5.14286 16C1.14286 14 -0.52381 11 0.142857 7C0.142857 3.66667 1.47619 1.33333 4.14286 0Z" fill="#173E34"/>
                </svg>
              </div>
              <div data-svg-wrapper data-layer="Vector" className="Vector left-[154px] top-[174px] absolute">
                <svg width="15" height="11" viewBox="0 0 15 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.25 1.25V7.25M7.25 2.25V9.25M13.25 1.25V7.25" strokeWidth="2.5" strokeLinecap="round" stroke="#FFF5DF"/>
                </svg>
              </div>
              <div data-svg-wrapper data-layer="Vector" className="Vector left-[116px] top-[139px] absolute">
                <svg width="33" height="8" viewBox="0 0 33 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.2503 1.2503C11.2503 5.91697 21.2503 7.58363 31.2503 6.2503" strokeWidth="2.5" strokeLinecap="round" stroke="#E8B65B"/>
                </svg>
              </div>
              <div data-svg-wrapper data-layer="Vector" className="Vector left-[133px] top-[165px] absolute">
                <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 8C6.20914 8 8 6.20914 8 4C8 1.79086 6.20914 0 4 0C1.79086 0 0 1.79086 0 4C0 6.20914 1.79086 8 4 8Z" fill="#FFF5DF"/>
                </svg>
              </div>
              <div data-svg-wrapper data-layer="Vector" className="Vector left-[133px] top-[181px] absolute">
                <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 8C6.20914 8 8 6.20914 8 4C8 1.79086 6.20914 0 4 0C1.79086 0 0 1.79086 0 4C0 6.20914 1.79086 8 4 8Z" fill="#FFF5DF"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div data-layer="MAŁY DOTYK. WIELKA ZABAWA." className="MaYDotykWielkaZabawa size- p-2 bg-gray-700 rounded-[20px] inline-flex justify-start items-start gap-1.5 overflow-hidden">
          <div data-layer="MAŁY DOTYK. WIELKA ZABAWA." className="MaYDotykWielkaZabawa justify-start text-orange-50 text-xs font-extrabold font-['Nunito'] leading-4">MAŁY DOTYK. WIELKA ZABAWA.</div>
        </div>
        <div data-layer="Rozgrzewamy świąteczną atmosferę…" className="RozgrzewamyWiTecznAtmosfer self-stretch text-center justify-start text-neutral-300 text-xs font-normal font-['Inter'] leading-5">Rozgrzewamy świąteczną atmosferę…</div>
        <div
          data-layer="Postęp ładowania"
          role="progressbar"
          aria-label="Ładowanie aplikacji"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          className="PostPAdowania w-60 h-2 bg-gray-600 rounded-[10px] inline-flex justify-start items-start overflow-hidden"
        >
          <div
            data-layer={`Postęp ${progress}%`}
            className="PostP72 h-2 bg-orange-300 rounded-[10px]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div data-layer={`${progress}%`} className="self-stretch text-center justify-start text-orange-50 text-xs font-extrabold font-['Nunito'] leading-4">{progress}%</div>
      </div>
      <div data-layer="Wskaźnik gestów" className="WskaNikGestW self-stretch h-16 pb-3 flex flex-col justify-end items-center overflow-hidden">
        <div data-layer="Pasek gestów" className="PasekGestW w-32 h-[5px] bg-orange-50 rounded-[3px]" />
      </div>
    </div>
  );
}
