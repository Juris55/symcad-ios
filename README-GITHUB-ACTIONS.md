# SymCad 1.0.0 — iPhone `.ipa` caur GitHub Actions (bezmaksas)

Šis projekts ir gatavs augšupielādei GitHub repo, lai GitHub Actions (macOS runners)
uzbūvētu `.ipa` failu bez Mac datora.

## Kas ir iekšā

- `.github/workflows/ios.yml` — GitHub Actions workflow (uzbūvē neparakstītu / unsigned IPA)
- `www/` — SymCad mobilās lietotnes saskarne 8 valodās (lv, en, de, ru, lt, et, uk, kk)
- `ios/` — Capacitor 8 Xcode projekts (bundle ID `lv.symcad.app`, iOS 15+)
- `package.json`, `package-lock.json`, `capacitor.config.json`
- `store/app-store.md` — App Store apraksti 8 valodās

## Soli pa solim

1. Atver https://github.com/new
2. Izveido **jaunu repo** (Public vai Private), **bez** README, .gitignore un licences.
3. Atarhivē šo ZIP failu mapē uz datora.
4. Augšupielādē visus failus repo **saknē** (tā, lai repo saknē būtu `.github`, `ios`, `www`, `package.json`).

   Ar Git komandrindu (Git for Windows / macOS Terminal):

   ```bash
   cd SymCadApp
   git init
   git add .
   git commit -m "SymCad iPhone app 1.0.0"
   git branch -M main
   git remote add origin https://github.com/TAVS_VARDS/symcad-ios.git
   git push -u origin main
   ```

   Vai arī izmanto GitHub Desktop / GitHub web “uploading an existing file”.
   **Svarīgi:** neaugšupielādē `.secrets`, `node_modules`, `android/` (tie nav vajadzīgi).

5. GitHub repozitorijā atver cilni **Actions**.
6. Kreisajā pusē izvēlies **Build iPhone IPA (unsigned)** → **Run workflow** → **Run workflow**
   (vai vienkārši push uz `main` palaiž to automātiski).
7. Gaidi ~4–10 minūtes (`npm ci` + `xcodebuild`). Kad darbs ir zaļš, atver to un lejupielādē artefaktu:
   **Artifacts → SymCad-1.0.0-iPhone-IPA** (ZIP).
8. ZIP iekšpusē būs fails `SymCad-1.0.0-iPhone-unsigned.ipa`.

## Parakstīšana un instalēšana

- GitHub Actions šajā workflow uzbūvē **neparakstītu (unsigned) IPA** — bezmaksas.
- Lai to instalētu savā iPhone ar bezmaksas Apple ID, izmanto **Sideloadly** vai **AltStore**
  (paraksts der 7 dienas, pēc tam jāparaksta no jauna).
- Lai publicētu App Store / TestFlight, vajag maksas **Apple Developer Program** (~99 USD/gadā)
  un savu sertifikātu; tad var pievienot signing secrets un lietot `xcodebuild archive` / `exportArchive`.
- Uptodown augšupielādei parasti vajag parakstītu IPA — ja Uptodown nepieņem unsigned IPA,
  izmanto Sideloadly / Apple Developer sertifikātu vai pajautā Uptodown atbalstam.

## Bezmaksas ierobežojumi

- **Public repo:** GitHub Actions macOS minūtes bezmaksas (fair-use).
- **Private repo:** ierobežots bezmaksas minūšu kvots mēnesī (macOS minūtes skaitās ar lielāku koeficientu).
