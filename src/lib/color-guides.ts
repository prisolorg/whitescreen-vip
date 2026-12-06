/**
 * Long-form English copy for each color screen page: what that color reveals about a display,
 * how to use it, and color-specific questions. Inline links use `[anchor](/path)` (see RichText).
 * White is not here: /white-screen canonicalizes to the homepage, which has its own long-form copy.
 */
export type ColorGuide = {
  sections: { heading: string; paragraphs: string[] }[]
  faqs: { question: string; answer: string }[]
}

export const COLOR_GUIDES: Record<string, ColorGuide> = {
  black: {
    // English page body comes from BlackScreenGuide (keyword-led); only the FAQs live here.
    sections: [],
    faqs: [
      {
        question: 'Does it save battery?',
        answer: 'On OLED phones, tablets and laptops, yes: a black display switches those pixels off. On LCD screens the backlight stays on, so it saves very little. Lowering brightness saves more on LCDs.',
      },
      {
        question: 'Will it keep my computer awake?',
        answer: 'Yes, while the page is open with Keep screen awake turned on, in browsers that support it. Your normal sleep settings return when you close the page or turn the option off.',
      },
      {
        question: 'Is it the same as turning off my monitor?',
        answer: 'No. The monitor stays on and your computer keeps running; the monitor just becomes a black display. On OLED it looks off because the pixels are dark, while an LCD still lights its backlight.',
      },
      {
        question: 'Can I set a black home screen or lock screen on my phone?',
        answer: 'Yes. Pick Phone in the Download menu, or type your phone’s exact size under Custom size, and set it as your home or lock screen wallpaper.',
      },
      {
        question: 'How do I make a black video?',
        answer: 'Download a 1080p or 4K black PNG and place it in your video editor’s timeline, then stretch it to the length you need.',
      },
      {
        question: 'Is black or white better for cleaning a monitor?',
        answer: 'Black shows fingerprints, streaks and smudges clearly, especially with a light at an angle. For dust, a [white screen](/) works better. Turn the display off before you wipe it.',
      },
      {
        question: 'How do I download a black image?',
        answer: 'Press Download under the preview and pick 1080p, 2K, 4K, Phone (1080×2400) or a custom size up to 8K. You get a pure black PNG you can use as a wallpaper, lock screen or a black frame in a video edit.',
      },
      {
        question: 'How do I make my screen black on Windows, Mac or a phone?',
        answer: 'Open this page and double-tap the preview or press F to make your screen go black. The whole display turns black and stays awake until you press Esc or double-click. Nothing on the computer or phone is changed.',
      },
    ],
  },
  red: {
    // English page body comes from RedScreenGuide (keyword-led); only the FAQs live here.
    sections: [],
    faqs: [
      {
        question: 'Can I Use It on My iPhone or Android Phone?',
        answer: 'Yes. Open this red screen online in your phone’s browser, tap the fullscreen icon to turn your screen red, then turn on Keep screen awake. Lower the Brightness slider for a dim night light.',
      },
      {
        question: 'Why Does It Look Orange?',
        answer: 'Usually the display’s color mode or a warm night filter (Night Shift, Night Light) is shifting it. Turn those off and use the standard or sRGB mode, then check again.',
      },
      {
        question: 'Can It Work as a Darkroom Safelight?',
        answer: 'No. Its red is not filtered narrowly enough and it is far too bright for film or photo paper. Use a proper safelight for light-sensitive materials.',
      },
      {
        question: 'How Do I Get a Dark Red Shade?',
        answer: 'Lower the Brightness slider to 30–60%. The screen shows a deep, dark red that works as a dim night light. At 100% you get bright red (#FF0000).',
      },
      {
        question: 'Is It a Good Night Light?',
        answer: 'Yes. A dim red display disturbs dark-adapted vision less than white or blue light, which is why astronomers and pilots use red at night. Lower the brightness and turn on Keep screen awake.',
      },
    ],
  },
  green: {
    // English page body comes from GreenScreenGuide (keyword-led); only the FAQs live here.
    sections: [],
    faqs: [
      {
        question: 'What Is the “Green Screen of Death”?',
        answer: 'It is the green version of the Windows blue crash screen, shown when a preview (test) build of Windows crashes. Want to show one for fun? Try the [fake blue screen of death](/fake-blue-screen-of-death).',
      },
      {
        question: 'Can I Use It on My Phone?',
        answer: 'Yes, for small objects and close-ups. Open this page, turn brightness up, go fullscreen and turn on Keep screen awake. For anything bigger than the phone, use green fabric or a background in your editor.',
      },
      {
        question: 'Does This Page Remove My Background?',
        answer: 'No. The green screen page shows solid green and lets you download green images. The background removal happens in your video editor, streaming software or video-call app.',
      },
      {
        question: 'What Color Is Chroma Key Green?',
        answer: 'This page shows pure green (#00FF00). Studio chroma key green is a slightly darker, less saturated green, but any bright, even green keys well. Light your subject separately so no green spills onto them.',
      },
      {
        question: 'How Do I Get a Light Green Shade?',
        answer: 'This screen only goes darker with the Brightness slider. For lighter greens such as mint, pick a shade from the green background collection.',
      },
    ],
  },
  blue: {
    // English page body comes from BlueScreenGuide (keyword-led); only the FAQs live here.
    sections: [],
    faqs: [
      {
        question: 'Is This the Windows Crash Screen?',
        answer: 'No. This blue screen is a plain color for lighting, testing and editing. It shows no error and does not affect your computer. Looking for the error screen as a prank? Try the [fake blue screen of death](/fake-blue-screen-of-death).',
      },
      {
        question: 'Does It Work on a Laptop, PC or Phone?',
        answer: 'Yes. It works in any modern browser. Double-tap for fullscreen, turn on Keep screen awake, and use the Brightness slider to set the shade.',
      },
      {
        question: 'Why Does Pure Blue Look So Dark?',
        answer: 'Our eyes are least sensitive to blue, so a pure blue screen looks much darker than green or red at the same brightness. That is normal and not a fault.',
      },
      {
        question: 'How Do I Get Navy or Dark Blue?',
        answer: 'Set the Brightness slider to 50% and the screen shows #000080, which is exactly navy blue. Go lower for an even darker blue.',
      },
      {
        question: 'How Do I Get Light Blue?',
        answer: 'Open the cyan screen for a bright light blue, or pick a sky or baby blue shade from the blue background collection.',
      },
      {
        question: 'Does It Give Off Harmful Blue Light?',
        answer: 'No more than any bright screen. Blue light late at night can make it harder for some people to fall asleep, so use an orange or red screen in the evening instead.',
      },
    ],
  },
  yellow: {
    // English page body comes from YellowScreenGuide (keyword-led); only the FAQs live here.
    sections: [],
    faqs: [
      {
        question: 'Is a yellow screen easier on the eyes?',
        answer: 'Yellow has no blue light, which many people find more relaxing in the evening. Full-brightness yellow is still bright, so lower the Brightness slider for a softer warm light.',
      },
      {
        question: 'Can I make the yellow screen warmer or softer?',
        answer: 'Yes. Choose Warm for a golden yellow and lower the Brightness slider for a dimmer, soft light.',
      },
      {
        question: 'Can I download a yellow screen image?',
        answer: 'Yes. Use Download under the preview to save a yellow PNG at 1080p, 2K, 4K or phone size, or at any custom size up to 8K.',
      },
    ],
  },
  gray: {
    // English page body comes from GreyScreenGuide (keyword-led); only the FAQs live here.
    sections: [],
    faqs: [
      {
        question: 'Is it grey screen or gray screen?',
        answer: 'Both are right. Grey is the British spelling and gray the American one; the color is the same neutral #808080.',
      },
      {
        question: 'Which gray level is best for a uniformity test?',
        answer: 'Use 50% for dirty screen effect and tint, 5–10% in a dark room for backlight bleed and clouding, and 75% for dark corners.',
      },
      {
        question: 'Why does my grey screen look blotchy?',
        answer: 'Some unevenness is normal on large LCD and OLED panels. If patches are also obvious in everyday content, such as sports or web pages, the panel may be outside its warranty tolerance.',
      },
      {
        question: 'How do I get a light grey screen?',
        answer: 'Choose the 75% gray level under the preview for a light gray (#BFBFBF). Raise Brightness to 100% if it looks too dim.',
      },
    ],
  },
  orange: {
    // English page body comes from OrangeScreenGuide (keyword-led); only the FAQs live here.
    sections: [],
    faqs: [
      {
        question: 'Is Orange Light Better Than White at Night?',
        answer: 'Yes, at low brightness. Turn your screen orange at night and there is no blue channel, and blue is the part of white light most linked to staying alert.',
      },
      {
        question: 'Why Does It Look Red on My Display?',
        answer: 'A warm night filter or a vivid color mode can push orange toward red. Switch to the standard or sRGB mode to see the true color.',
      },
      {
        question: 'Can I Use It as a Photo Light?',
        answer: 'Yes, for close-up subjects. A tablet or monitor showing a full orange screen at 100% brightness gives a soft, warm light; move it closer for more light rather than raising the brightness further.',
      },
      {
        question: 'How Do I Get an Amber Shade?',
        answer: 'Lower the Brightness to about 50% for a dim amber-orange glow (#804000). For a yellower amber, use the yellow screen on Warm, which shows #FFC100.',
      },
      {
        question: 'Can It Check My Display for Uneven Color?',
        answer: 'Roughly. Orange runs the green subpixels at half power, so patches that look yellowish or reddish across the panel point to uneven color. The [screen color test](/screen-color-test) checks this more thoroughly.',
      },
    ],
  },
  pink: {
    // English page body comes from PinkScreenGuide (keyword-led); only the FAQs live here.
    sections: [],
    faqs: [
      {
        question: 'What Color Code Is This Pink?',
        answer: 'It is #FF69B4 (RGB 255, 105, 180), often called hot pink. Choose Warm for a coral pink, Cool for a rose pink, or lower the Brightness slider for a darker pink.',
      },
      {
        question: 'Can It Stay On for 10 Hours?',
        answer: 'Yes. Turn on Keep screen awake and the pink screen online stays on as long as the page is open, in browsers that support it. Plug in your laptop or phone for long sessions.',
      },
      {
        question: 'Why Does It Look Purple?',
        answer: 'The display is pushing blue too strongly. Choose Warm under the preview, or switch your display to a warmer color temperature or the sRGB mode.',
      },
      {
        question: 'How Do I Get Light or Baby Pink?',
        answer: 'Use the light pink background page, which shows soft pink (#FFB6C1) in fullscreen and as a PNG. This full pink screen is hot pink and only gets darker with the Brightness slider.',
      },
      {
        question: 'Why Is My Monitor Showing a Pink Tint?',
        answer: "If your real screen looks pink everywhere, check the video cable first, then reset the display's color settings and update the graphics driver. If the tint stays, test with a white screen; a pink cast on white points to a cable or panel fault.",
      },
    ],
  },
  purple: {
    // English page body comes from PurpleScreenGuide (keyword-led); only the FAQs live here.
    sections: [],
    faqs: [
      {
        question: 'Can It Work as a UV or Black Light?',
        answer: 'No. Displays do not emit ultraviolet, so a purple screen cannot make fluorescent paint glow or reveal UV ink.',
      },
      {
        question: 'What Color Code Is This Purple?',
        answer: 'It is #8000FF (RGB 128, 0, 255), a vivid violet. Warm shows a redder #80008D, Cool a bluer #6F00FF, and 50% brightness a dark #400080.',
      },
      {
        question: 'Why Does It Look Blue on My Display?',
        answer: 'Your display’s red is weaker than its blue, or a cool color temperature is set. Choose Warm under the preview, or switch the display to a warmer or sRGB mode.',
      },
      {
        question: 'How Do I Get Light Purple or Lavender?',
        answer: 'Pick lilac, lavender or mauve on the purple background page. This purple screen is vivid violet and gets darker, not lighter, with the Brightness slider.',
      },
    ],
  },
  cyan: {
    sections: [
      {
        heading: 'Cyan checks the red channel',
        paragraphs: [
          'Cyan (#00FFFF) is green and blue at full power with red switched off. That makes it a good test for red subpixels stuck on: they appear as white dots on cyan. A blue dot means a dead green subpixel and a green dot a dead blue one. Check the same spot on [red](/red-screen) to confirm, or see the [stuck pixel guide](/screen-problems/stuck-pixel).',
        ],
      },
      {
        heading: 'A cool, bright backdrop',
        paragraphs: [
          'Cyan is one of the brightest colors a screen can show, with a cool, clean look. It works as a bright backdrop for product photos, a highlight color for presentations and signs, or a cool accent light. For a calmer cool tone, try a [gradient screen](/gradient-screen) or the [pastel background](/backgrounds/pastel-background).',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why does cyan look greenish on my screen?',
        answer: 'The display’s green is stronger than its blue. The sRGB color mode or calibration usually brings it back to a balanced cyan.',
      },
      {
        question: 'Is cyan the same as light blue?',
        answer: 'No. Light blue mixes in some red, while cyan has none. Use the custom color picker to try sky blue or turquoise.',
      },
      {
        question: 'Can I download a cyan image?',
        answer: 'Yes. Choose 1080p, 2K, 4K or Phone in the Download menu above to save a cyan PNG, or type any custom size up to 8K.',
      },
    ],
  },
  magenta: {
    // English page body comes from MagentaScreenGuide (keyword-led); only the FAQs live here.
    sections: [],
    faqs: [
      {
        question: 'Is magenta the same as pink?',
        answer: 'No. Magenta is equal red and blue with no green; pink mixes in green and is lighter and softer. Open the pink screen to compare them side by side.',
      },
      {
        question: 'Why does magenta look purple on my display?',
        answer: 'Blue is stronger than red on your panel, or a cool color temperature is set. Choose Warm under the preview, or switch the display to a warmer or sRGB mode.',
      },
      {
        question: 'Is screen magenta the same as printer magenta?',
        answer: 'No. A screen mixes light, so #FF00FF is far brighter than the magenta ink in a printer (CMYK). Printed magenta looks darker and slightly redder, so do not use the screen to judge print colors.',
      },
      {
        question: 'How do I get a light magenta or pink screen?',
        answer: 'This screen only goes darker with the Brightness slider. For lighter shades, open the [pink background](/backgrounds/pink-background) page and pick a shade, or use Warm here for a hot pink-magenta.',
      },
    ],
  },

}
