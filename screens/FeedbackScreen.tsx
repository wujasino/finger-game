type FeedbackScreenProps = {
  rating?: number;
  comment?: string;
  submitted?: boolean;
  onRatingChange?: (rating: number) => void;
  onCommentChange?: (comment: string) => void;
  onSubmit?: () => void;
};

const RATING_LABELS: Record<number, string> = {
  1: "Spróbujemy poprawić!",
  2: "Mogłoby być lepiej.",
  3: "Całkiem fajnie!",
  4: "Bardzo fajna zabawa!",
  5: "Świetna zabawa!",
};

export default function FeedbackScreen({
  rating = 4,
  comment = "",
  submitted = false,
  onRatingChange,
  onCommentChange,
  onSubmit,
}: FeedbackScreenProps) {
  return (
    <div data-layer="05 · Twoja opinia" className="TwojaOpinia w-96 h-[874px] bg-orange-50 rounded-[36px] inline-flex flex-col justify-start items-start overflow-hidden">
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
        <div data-layer="Twoja opinia" className="TwojaOpinia flex-1 justify-start text-green-900 text-lg font-extrabold font-['Nunito'] leading-7">Twoja opinia</div>
        <div data-svg-wrapper data-layer="Ikona: help" className="IkonaHelp relative">
          <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.625 8.625C8.625 7.8625 8.9279 7.13124 9.46707 6.59207C10.0062 6.0529 10.7375 5.75 11.5 5.75C12.2625 5.75 12.9938 6.0529 13.5329 6.59207C14.0721 7.13124 14.375 7.8625 14.375 8.625C14.375 10.5417 11.5 10.5417 11.5 13.4167M11.5 17.25H11.5096" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#193F35"/>
          </svg>
        </div>
      </div>
      <div data-layer="Treść" className="Tre self-stretch h-[694px] px-6 pt-3 pb-4 flex flex-col justify-start items-center gap-5 overflow-hidden">
        <div data-layer="Serce dla graczy" className="SerceDlaGraczy size- p-5 bg-red-100 rounded-[60px] inline-flex justify-start items-start overflow-hidden">
          <div data-svg-wrapper data-layer="Ikona: heart" className="IkonaHeart relative">
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M38.1333 8.43333C37.1963 7.491 36.0822 6.74319 34.8551 6.23291C33.6281 5.72262 32.3122 5.45993 30.9833 5.45993C29.6544 5.45993 28.3386 5.72262 27.1115 6.23291C25.8844 6.74319 24.7704 7.491 23.8333 8.43333L22 10.45L19.9833 8.43333C18.087 6.53704 15.5151 5.47171 12.8333 5.47171C10.1515 5.47171 7.5796 6.53704 5.68331 8.43333C3.78701 10.3296 2.72168 12.9016 2.72168 15.5833C2.72168 18.2651 3.78701 20.837 5.68331 22.7333L22 38.5L38.1333 22.7333C39.0756 21.7963 39.8234 20.6822 40.3337 19.4551C40.844 18.2281 41.1067 16.9123 41.1067 15.5833C41.1067 14.2544 40.844 12.9386 40.3337 11.7115C39.8234 10.4845 39.0756 9.37038 38.1333 8.43333Z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#BB403E"/>
            </svg>
          </div>
        </div>
        <div data-layer="Jak Wam się gra?" className="JakWamSiGra self-stretch text-center justify-start text-green-900 text-3xl font-extrabold font-['Nunito'] leading-10">Jak Wam się gra?</div>
        <div data-layer="Twoja opinia to dla nas najlepszy prezen" className="TwojaOpiniaToDlaNasNajlepszyPrezen self-stretch text-center justify-start text-neutral-500 text-sm font-normal font-['Inter'] leading-5">Twoja opinia to dla nas najlepszy prezent.<br/>Pomóż nam tworzyć jeszcze lepsze wieczory.</div>
        <div data-layer={`Ocena: ${rating} z pięciu`} className="OcenaCzteryZPiCiu self-stretch p-2 inline-flex justify-center items-start gap-3 overflow-hidden">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              aria-label={`Ocena ${star} na 5`}
              aria-pressed={rating === star}
              onClick={() => onRatingChange?.(star)}
              className="border-0 bg-transparent p-0"
            >
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 4.5L22.2 13.05L31.5 14.4L24.75 21L26.4 30.3L18 25.95L9.6 30.3L11.25 21L4.5 14.4L13.8 13.05L18 4.5Z" fill={star <= rating ? "#AB7424" : "none"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke={star <= rating ? "#AB7424" : "#B9B4A5"}/>
              </svg>
            </button>
          ))}
        </div>
        <div data-layer="Bardzo fajna zabawa!" className="BardzoFajnaZabawa self-stretch text-center justify-start text-green-900 text-sm font-extrabold font-['Nunito'] leading-5">{RATING_LABELS[rating]}</div>
        <div data-layer="Treść opinii" className="TreOpinii self-stretch h-40 p-4 bg-stone-50 rounded-[20px] flex flex-col justify-between items-start overflow-hidden">
          <textarea
            aria-label="Co możemy ulepszyć? (opcjonalnie)"
            placeholder="Co możemy ulepszyć? (opcjonalnie)"
            maxLength={500}
            value={comment}
            onChange={(event) => onCommentChange?.(event.target.value)}
            className="min-h-0 flex-1 resize-none self-stretch border-0 bg-transparent p-0 text-sm leading-5 text-green-900 outline-none placeholder:text-neutral-500"
          />
          <div className="self-stretch text-xs leading-4 text-neutral-500">{comment.length} / 500</div>
        </div>
        <button type="button" data-layer="Wyślij opinię" onClick={onSubmit} className="WyLijOpini self-stretch border-0 p-4 bg-rose-700 rounded-[20px] inline-flex justify-center items-center gap-2.5 overflow-hidden disabled:opacity-70" disabled={submitted}>
          <div data-svg-wrapper data-layer="Ikona: heart" className="IkonaHeart relative">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clipPath="url(#clip0_2_2211)">
                <path d="M19.0667 4.21667C18.5981 3.7455 18.0411 3.3716 17.4276 3.11645C16.814 2.86131 16.1561 2.72997 15.4917 2.72997C14.8272 2.72997 14.1693 2.86131 13.5557 3.11645C12.9422 3.3716 12.3852 3.7455 11.9167 4.21667L11 5.225L9.99165 4.21667C9.0435 3.26852 7.75754 2.73585 6.41665 2.73585C5.07577 2.73585 3.7898 3.26852 2.84165 4.21667C1.8935 5.16482 1.36084 6.45078 1.36084 7.79167C1.36084 9.13255 1.8935 10.4185 2.84165 11.3667L11 19.25L19.0667 11.3667C19.5378 10.8981 19.9117 10.3411 20.1669 9.72757C20.422 9.11404 20.5534 8.45613 20.5534 7.79167C20.5534 7.1272 20.422 6.46929 20.1669 5.85576C19.9117 5.24223 19.5378 4.68519 19.0667 4.21667Z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#FFFCF5"/>
              </g>
              <defs>
                <clipPath id="clip0_2_2211">
                  <rect width="22" height="22" fill="white"/>
                </clipPath>
              </defs>
            </svg>
          </div>
          <div data-layer="Wyślij opinię" className="WyLijOpini text-center justify-start text-stone-50 text-base font-extrabold font-['Nunito'] leading-6">{submitted ? "Dziękujemy za opinię!" : "Wyślij opinię"}</div>
        </button>
        <div data-layer="Opinia jest anonimowa. Dziękujemy, że pomagasz rozwijać naszą grę." className="OpiniaJestAnonimowaDziKujemyEPo self-stretch text-center justify-start text-neutral-500 text-xs font-normal font-['Inter'] leading-4">Opinia jest anonimowa. Dziękujemy,<br/>że pomagasz rozwijać naszą grę.</div>
      </div>
      <div data-layer="Wskaźnik gestów" className="WskaNikGestW self-stretch h-16 pb-3 flex flex-col justify-end items-center overflow-hidden">
        <div data-layer="Pasek gestów" className="PasekGestW w-32 h-[5px] bg-green-900 rounded-[3px]" />
      </div>
    </div>
  );
}
