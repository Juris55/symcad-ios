# Pievieno GitHub Actions workflow (1 solis)

Visi SymCad iPhone projekta faili jau ir šajā repo. Trūkst tikai `.github/workflows/ios.yml`,
jo pievienotais GitHub tokens (`repo` scope) nedrīkst veidot workflow failus — GitHub prasa
papildu `workflow` scope.

## 1. variants (ātrākais — manuāli GitHub web)

1. Atver: https://github.com/Juris55/symcad-ios/new/main/.github/workflows/ios.yml
   (faila vārds: `ios.yml`, mapes: `.github/workflows`)
2. Ielīmē šo saturu:

```yaml
name: Build iPhone IPA (unsigned)

on:
  workflow_dispatch:
  push:
    branches: [main]

permissions:
  contents: read

jobs:
  build-ipa:
    name: Build unsigned iPhone IPA
    runs-on: macos-latest
    timeout-minutes: 45
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - name: Show Xcode and project info
        run: |
          xcodebuild -version
          xcodebuild -list -project ios/App/App.xcodeproj

      - name: Install dependencies
        run: npm ci

      - name: Sync web assets into iOS project
        run: npx --no-install cap copy ios

      - name: Build app (release, unsigned)
        run: |
          set -o pipefail
          xcodebuild \
            -project ios/App/App.xcodeproj \
            -target App \
            -configuration Release \
            -sdk iphoneos \
            -destination 'generic/platform=iOS' \
            CONFIGURATION_BUILD_DIR="$RUNNER_TEMP/out" \
            CODE_SIGNING_ALLOWED=NO \
            CODE_SIGNING_REQUIRED=NO \
            CODE_SIGN_IDENTITY="" \
            DEVELOPMENT_TEAM="" \
            build
          ls -la "$RUNNER_TEMP/out"

      - name: Package unsigned IPA
        run: |
          APP_PATH="$RUNNER_TEMP/out/App.app"
          if [ ! -d "$APP_PATH" ]; then
            APP_PATH="$(find "$RUNNER_TEMP" -maxdepth 6 -name 'App.app' -type d | head -n 1)"
          fi
          test -d "$APP_PATH"
          mkdir -p "$RUNNER_TEMP/ipa/Payload"
          cp -R "$APP_PATH" "$RUNNER_TEMP/ipa/Payload/App.app"
          cd "$RUNNER_TEMP/ipa"
          zip -qry "$RUNNER_TEMP/SymCad-1.0.0-iPhone-unsigned.ipa" Payload
          ls -lh "$RUNNER_TEMP/SymCad-1.0.0-iPhone-unsigned.ipa"

      - name: Upload IPA artifact
        uses: actions/upload-artifact@v4
        with:
          name: SymCad-1.0.0-iPhone-IPA
          path: ${{ runner.temp }}/SymCad-1.0.0-iPhone-unsigned.ipa
          if-no-files-found: error
```

3. Spied **Commit changes** (uz `main`). Workflow sāksies automātiski.
4. Pēc ~4–10 min: **Actions → Build iPhone IPA (unsigned)** → pēdējais darbs → **Artifacts → SymCad-1.0.0-iPhone-IPA** → lejupielādē ZIP ar `SymCad-1.0.0-iPhone-unsigned.ipa`.

## 2. variants (pilnībā automātiski, ja dod jaunu tokenu)

Izveido jaunu **classic** GitHub token ar atzīmēm **repo** un **workflow**
(GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token),
ieliec to `.secrets/gh-token.txt` pirmajā rindā (vecā vietā) un palaid šo pašu sarunu vēlreiz —
tad workflow tiks pievienots, palaists un `.ipa` lejupielādēts automātiski.
