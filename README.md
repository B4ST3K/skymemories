# SkyMemories

Startowy projekt galerii nagrań z drona.

## Co jest gotowe
- responsywna strona główna w ciemnym, filmowym stylu,
- pusta galeria gotowa na dane z API,
- odtwarzacz HTML5, który korzysta z oryginalnego URL pliku,
- szkielet Cloudflare Worker, schemat D1 i konfiguracja R2,
- `noindex` — prośba do robotów, aby nie indeksowały strony (to nie jest zabezpieczenie dostępu).

## Ważne ograniczenia i decyzje
1. Samo ustawienie `4K/60 FPS` w interfejsie nie wymusza możliwości urządzenia ani łącza. Odtwarzacz nie transkoduje plików.
2. HEVC/H.265 nie jest obsługiwany jednakowo we wszystkich przeglądarkach. Niekompatybilne urządzenie może nie odtworzyć filmu.
3. Publiczny URL filmu oznacza, że każdy, kto go pozna, może go odtworzyć lub pobrać. „Dostęp przez link” nie jest kontrolą dostępu.
4. Nie wystawiaj sekretów R2 ani hasła administratora w kodzie frontendu.
5. Przy budżecie 10 zł miesięcznie trzeba pilnować całkowitego kosztu R2, operacji i podatków. Darmowy transfer wychodzący R2 nie oznacza nieograniczonego bezpłatnego przechowywania.
6. GitHub Pages służy wyłącznie do plików strony; nie przechowuj tam nagrań.

## Kolejność wdrożenia
1. Utwórz repozytorium GitHub `skymemories` i wgraj zawartość katalogu głównego.
2. Włącz GitHub Pages dla gałęzi `main`, katalog `/root`.
3. W Cloudflare utwórz bucket R2 `skymemories-videos` i bazę D1 `skymemories`.
4. Wykonaj `worker/schema.sql` w D1.
5. Uzupełnij `worker/wrangler.toml` o prawdziwy identyfikator D1 i domenę GitHub Pages.
6. Wdróż Worker przez Wrangler i dodaj sekrety przez `wrangler secret put` — nigdy do repozytorium.
7. Dopiero potem implementujemy logowanie administratora i bezpośrednie, wznawialne uploady multipart do R2 oraz kontrolowane publiczne odtwarzanie.

## Następny etap
Ten ZIP jest pierwszym szkieletem strony, a nie gotowym systemem uploadu. Przed publicznym uruchomieniem trzeba dokończyć API, autoryzację, CORS i obsługę uploadu.
