# Kto przy choince?

Świąteczna gra towarzyska na jeden telefon. Gracze kładą palce na ekranie, a gra losuje osobę rozpoczynającą rundę. Można też wylosować pytanie do rozmowy.

## Funkcje

- Losowanie gracza przez jednoczesne dotknięcie ekranu przez 2–6 osób.
- Cztery kategorie pytań: „Świąteczny miks”, „Przy rodzinnym stole”, „Śmiechu warte” i „Zimowe wspomnienia”.
- Kolejne rundy oraz dodatkowe pytania.
- Ustawienia dźwięku, wibracji i liczby graczy.
- Zapisywanie ustawień w pamięci przeglądarki.
- Możliwość instalacji jako aplikacja PWA w obsługiwanej przeglądarce.

## Wymagania

- Node.js i npm.
- Nowoczesna przeglądarka; do losowania kilku osób zalecany jest telefon lub tablet z ekranem dotykowym.

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

Vite wyświetli adres lokalnego serwera w terminalu.

## Testy i kompilacja

```bash
npm test
npm run build
```

Testy sprawdzają wczytywanie ustawień domyślnych i poprawnych zapisów oraz obsługę nieprawidłowego JSON-a, liczby graczy i preferencji.

Podgląd zbudowanej aplikacji:

```bash
npm run preview
```

## Technologie

React, TypeScript, Vite, Tailwind CSS i vite-plugin-pwa.
