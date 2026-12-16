# MorseKit - Tap. Listen. Decode.

A free, single-page Morse code trainer that turns your phone into a telegraph
office: tap a brass key to send, translate words to dots and dashes, train
your ears with a listening quiz, and learn the signals operators still use.

**Live:** https://abhiramunni.github.io/morsekit/

## What it does

- **Tap key** - press and hold (or hold the spacebar): quick = dot, long =
  dash, pause = letter read for you. Live signal tape, decoded text, word
  space, backspace, clear, and play-it-back.
- **Send-this-word challenge** - 10 target words (SOS, HELLO, CQ, 73, DE, OK,
  YES, LOVE, INDIA, RADIO) with hints, hear-it-first, checking with plain-words
  verdicts, and a running score.
- **Translator** - words to Morse and Morse back to words (letters, numbers
  and . , ? ! / ( ) & : ; = + - _ " $ @). Speed slider 5-30 WPM with the dot
  length shown in milliseconds, sound playback with a flashing lamp, copy
  Morse, and a character / mark / seconds-to-send summary.
- **Saved messages** - keep favourite signals on-device, play or reload them,
  remove the samples without touching your own, copy a practice summary, or
  erase everything (two-tap confirm).
- **Listening quiz** - hear one letter, pick from four, build a streak.
  Correct letters light up gold in the chart; best streak is remembered.
- **Letter chart** - all 26 letters and 10 numbers with codes and spoken
  tunes (A = di-dah, S = di-di-dit). Tap any card to hear it.
- **Signals on air** - SOS, CQ, 73, 88, DE, QTH, QSL and RST 599, each with a
  plain-words explanation and playback.
- **Handbook guides** - timing rules, why SOS looks like that, learning by
  ear (Koch method), sending SOS with a torch, what WPM means, and where
  Morse still works today.
- Cinematic intro (tap to skip, quick on return), 3-step onboarding tour,
  warm editorial design with AI-generated photography and Ken Burns drift.

## Hand-checked examples

- HELLO WORLD = `.... . .-.. .-.. --- / .-- --- .-. .-.. -..`
- SOS = `... --- ...`
- INDIA 2026 = `.. -. -.. .. .- / ..--- ----- ..--- -....`
- WHAT? = `.-- .... .- - ..--..`
- At 12 WPM one dot = 100 ms (1200 / 12); at 20 WPM one dot = 60 ms.
- A dash is 3 dots; letter gap 3 dots; word gap 7 dots.

## Privacy

No backend, no signup, no tracking. Practice scores, learned letters and
saved messages live only in your browser's localStorage (`morsekit-v1`).

## Safety note

In a real emergency, call your local emergency number first. Morse is a
backup signal, not a replacement for rescue services.

## Tech

One self-contained `index.html` (plus two photos), vanilla JavaScript,
WebAudio for the sidetone, localStorage only. QA: 68/68 headless jsdom
assertions in `qa-test.js`, `node --check` clean, zero uncaught JS errors.

## License

MIT - see `LICENSE`.
