# Sony BRAVIA – katalog edukacyjny
21 wybranych produktów z adresami fotografii RTV EURO AGD. Adresy nie są gwarancją dostępności fotografii ani towaru.

## Uruchomienie (PowerShell)
`npm.cmd install`

`node pobierz-zdjecia.mjs --tylko-lokalne` – opcjonalnie pobiera fotografie, a jeśli przynajmniej jedna zostanie pobrana, usuwa pozycje, których zdjęć nie udało się pobrać.

`npm.cmd run dev`

## Publikacja
Wgraj pliki projektu (bez node_modules) do GitHub, zaimportuj repozytorium w Vercel, preset Vite, build npm run build, output dist.

## Kod
main.jsx: tablica, stan, filter, map, ciekawostki. Header.jsx: nagłówek i motyw. Card.jsx: karta produktu. ButtonMsg.jsx: prompt i localStorage. style.css: wygląd. Bootstrap: klasy układu i przycisków.
