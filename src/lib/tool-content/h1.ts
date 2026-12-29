/**
 * English H1 overrides for tool pages whose main keyword is broader than the tool's own name. The tool keeps
 * its name everywhere else (menus, galleries, hubs). Small on purpose: the hydrated tool page imports it.
 */
export const TOOL_H1_EN: Record<string, string> = {
  // Owns "fake windows update screen" (13.5K/mo); the Windows 11 and XP versions have their own pages.
  'fake-windows-update-screen': 'Fake Windows Update Screen',
  // "fps test" (22.5K/mo) far outranks "frame rate test" (1K/mo).
  'frame-rate-test': 'FPS Test',
  // "hacked screen" (1.4K/mo) and "hacked screen prank"; the tool keeps its Simulator name elsewhere.
  'hacked-screen': 'Hacked Screen Prank',
  // "screen resolution" 7.9K, "my screen resolution" 5.9K, "what is my screen resolution" 4.5K vs 160 for the tool name.
  'screen-resolution-test': 'What Is My Screen Resolution?',
  // "screen test" 28.6K vs "monitor test" 6.7K.
  'monitor-test': 'Screen Test',
  // "oled grey uniformity test" 8.1K; "oled test" 5.4K and "oled gray test" 4.4K kept as partial matches.
  'oled-gray-test': 'OLED Grey Uniformity Test',
  // "no signal screen" 1.9K; "tv color bars" 1.6K goes in the meta title.
  'no-signal-screen': 'No Signal Screen',
  // "grey screen" 5.5K vs "gray screen" 2.5K; the URL and menus keep Gray.
  'gray-screen': 'Grey Screen',
  'matrix-screensaver': 'Matrix Screensaver',
  // Plural is the natural search form ("motivational quotes"); the page also targets "motivational" (2.4K).
  'motivational-quote-screensaver': 'Motivational Quotes Screensaver',
  // Add "Screen": "update screen" and "android update screen" are how people search.
  'fake-android-update': 'Fake Android Update Screen',
  'fake-windows-xp-update': 'Fake Windows XP Update Screen',
  // "fake chromebook" 140, "chromebook update/updating screen" 220 vs "fake chrome os update" ~0.
    'fake-chrome-os-update': 'Fake Chromebook Update Screen',
  // "apple update screen" 170, "mac update screen" 110 vs "fake mac update" 50.
  'fake-mac-update': 'Fake Mac Update Screen',
  // "new year countdown 2027" 2.9K and "2027 countdown" 2.9K. The year comes from the build, so it moves on with the first build after New Year.
  'new-year-countdown': `New Year Countdown ${new Date().getFullYear() + 1}`,
}

/** English "Quick answer" headings where "What is the {H1}?" would read badly. */
export const TOOL_GLANCE_HEADING_EN: Record<string, string> = {
  'screen-resolution-test': 'What Is Screen Resolution?',
  'monitor-test': 'What Is a Screen Test?',
  'oled-gray-test': 'What Is an OLED Grey Uniformity Test?',
  'no-signal-screen': 'What Is a No Signal Screen?',
  'broken-screen': 'What Is the Broken Screen Prank?',
  'fake-google-meet': 'What Is a Fake Google Meet Screen?',
  'zoom-lighting': 'What Is Zoom Lighting?',
  'dvd-screensaver': 'What Is the DVD Screensaver?',
  'hacker-typer': 'What Is Hacker Typer?',
  'hacked-screen': 'What Is the Hacked Screen Prank?',
  'screen-refresh-rate-test': 'What Is a Refresh Rate Test?',
    'fake-ubuntu-update': 'What Is a Fake Ubuntu Update Screen?',
  'fake-mac-update': 'What Is a Fake Mac Update Screen?',
}

/**
 * H1 overrides for translated tool pages: the natural search keyword the translated guide's H2s use, where the
 * tool's translated name is clunkier (e.g. "Fake Bluescreen (Blue Screen of Death)" → "Fake Bluescreen"). URLs and menu names stay.
 */
export const TOOL_H1_I18N: Partial<Record<string, Record<string, string>>> = {
  de: {
    'fake-blue-screen-of-death': 'Fake Bluescreen',
  },
  es: {
    'broken-screen': 'Pantalla rota',
    'flip-clock-screensaver': 'Reloj flip',
    'ring-light': 'Aro de luz',
    'fake-blue-screen-of-death': 'Pantalla azul de la muerte',
    'fake-zoom-meeting': 'Reunión falsa de Zoom',
    'fake-windows-update-screen': 'Actualización falsa de Windows',
    'fake-windows-11-update': 'Actualización falsa de Windows 11',
    'fake-mac-update': 'Actualización falsa de Mac',
  },
  fr: {
    stopwatch: 'Chronomètre en ligne',
    'countdown-timer': 'Minuteur',
    'broken-screen': 'Écran cassé',
    'flip-clock-screensaver': 'Flip Clock – Horloge Flip',
    'ring-light': 'Ring light',
    'fake-blue-screen-of-death': 'Écran bleu de la mort',
    'fake-zoom-meeting': 'Fausse réunion Zoom',
    'fake-windows-update-screen': 'Fausse mise à jour Windows',
    'hacked-screen': 'Écran Hacker (Écran Piraté)',
    'screen-resolution-test': 'Résolution d’écran',
    // French searches (Dec 2026) use these words; the URLs stay because the pages already get clicks.
    'dead-pixel-test': 'Test Pixel Mort',
    'monitor-test': 'Test Écran PC (Mire de Test)',
    'oled-gray-test': 'Test OLED – Gris Foncé',
    'oled-burn-in-test': 'Test Burn-in OLED (Marquage)',
    'screen-burn-in-test': 'Burn-in Test (Marquage d’Écran)',
    'frame-rate-test': 'Test FPS',
    'pink-noise-generator': 'Bruit Rose (Pink Noise)',
    'matrix-screensaver': 'Écran de Veille Matrix (Matrix Screensaver)',
    'screen-refresh-rate-test': 'Test Hz – Fréquence de Rafraîchissement',
  },
  it: {
    'broken-screen': 'Schermo rotto',
    'fake-zoom-meeting': 'Finta riunione Zoom',
    // Italian searches (Dec 2026) use these words; the URLs stay because the pages already get clicks or match the search.
    'hacker-typer': 'Hacker Typer – Scrittura da Hacker',
    'dead-pixel-test': 'Test Pixel Morti (Pixel Bruciati)',
    'monitor-test': 'Test Monitor Online (Calibrazione)',
    'monitor-ghosting-test': 'Test Ghosting Monitor (UFO Test)',
    'screen-resolution-test': 'Risoluzione Schermo',
    'brown-noise-generator': 'Rumore Marrone (Brown Noise)',
    'pink-noise-generator': 'Rumore Rosa (Pink Noise)',
    'hacked-screen': 'Schermo Hacker (Hackerato)',
    'matrix-screensaver': 'Matrix Screensaver',
    'flip-clock-screensaver': 'Flip Clock – Orologio a Palette',
    'countdown-timer': 'Timer Online – Conto alla Rovescia',
    stopwatch: 'Cronometro Online',
    'fake-blue-screen-of-death': 'Schermata Blu della Morte (BSOD)',
  },
  nl: {
    stopwatch: 'Online stopwatch',
    'countdown-timer': 'Aftelklok',
    'broken-screen': 'Gebroken scherm',
    'flip-clock-screensaver': 'Klapklok',
    'ring-light': 'Ringlamp',
    'fake-blue-screen-of-death': 'Blue screen of death',
    'hacked-screen': 'Gehackt scherm',
  },
  'pt-br': {
    stopwatch: 'Cronômetro online',
    'broken-screen': 'Tela quebrada',
  },
  tr: {
    // Turkish searches (Dec 2026) use these words; the URLs stay because the pages already get clicks.
    'broken-screen': 'Kırık Ekran Şakası',
    'hacker-typer': 'Hacker Typer (Hacker Yazı Simülasyonu)',
    stopwatch: 'Online Kronometre (Tam Ekran)',
    'screen-refresh-rate-test': 'Hz Testi – Ekran Yenileme Hızı',
    'oled-gray-test': 'OLED Test – Gri Ekran',
    'oled-burn-in-test': 'OLED Burn-In Testi',
    'screen-burn-in-test': 'Burn-in Testi (Ekran Yanma Testi)',
    'ring-light': 'Online Ring Light (Halka Işık)',
    'flip-clock-screensaver': 'Flip Clock – Tam Ekran Flip Saat',
    'matrix-screensaver': 'Matrix Screensaver',
    'no-signal-screen': 'Sinyal Yok (No Signal) Ekranı',
    'touch-screen-test': 'Dokunmatik Ekran Testi (Touch Screen Test)',
  },
}

/** The H1 a tool page shows in a language: the English or translated override, else the tool's (translated) name. */
export const toolH1 = (slug: string, language: string, fallback: string) =>
  (language === 'en' ? TOOL_H1_EN[slug] : TOOL_H1_I18N[language]?.[slug]) || fallback
