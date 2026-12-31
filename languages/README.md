# Voza & Lumasori
Interactive edition 1.1 • Shaurya Sareen • 31 December 2026

Open index.html locally with the other files beside it. It also works without a server. The audio button synthesizes two isolated pitches on demand. No recordings, analytics, sign-in or persistent learner records are included. Practice scores reset on reload.

## Credits and scope
Shaurya Sareen designed the languages. The musical idea in Lumasori was inspired by Solresol. AI assistance contributed to developing, expanding, drafting and illustrating the language materials. AI produced this digital adaptation, including the interactive implementation, extracted data, practice problems, answers and automated checks. These exercises have no affiliation with an olympiad. The project does not claim independent learner validation or external review.

## Source order and conventions
The two supplied illustrated 108-page grammars govern examples in this edition. The 10-page portfolio introduces both. All three PDFs are unchanged. Their page numbers start with the cover. The Latin transcription on Voza p. 22 supplies 5 vowels and 18 consonants. The author selected family A for Voza and B for Lumasori. The sign shapes were traced from the supplied sheet. The previous sound assignments were unavailable. All digital assignments and the fonts were designed with AI for this edition.

* Voza pp. 5–17 and 25–30 cover pronouns, object -m, morphology and tense. Parse prefixes before the root, then suffixes from left to right before the final vowel. The playground distinguishes sazilena and sazenila by scope. Combinations beyond the attested examples are labelled as predictions. The gloss of fis-o on p. 19 remains open.
* Lumasori pp. 5–15 and 25–40 define two frames. For watching, ongoing takes an object in -ki. Completed takes a subject in -ta. Travel preserves a bare traveller and a goal in -lu. The first verb vowel encodes aspect. The last follows the subject stem after stripping case. The five pitch classes are 0, 2, 4, 7, 9. The map adds 7 modulo 12 except at 4, which adds 8. The output is a permutation. Evidence describes the speaker’s source. The lab allows poetic combinations.
* The English glosses use past-tense readings for illustration. Lumasori aspect alone does not locate an event in the past. In the reader the shared English line follows the Voza translation, with the additional Lumasori evidence shown separately.

## Files and audit
Each CSV and JSON dictionary is an extraction of pp. 93–100, checked against pp. 101–108. Each has 120 nouns and 40 verbs. The 160 glosses align one-to-one across languages in these indexes. They do not exhaust the grammar. For instance, vama appears in the travel lesson outside the indexed set. Pattern denotes the Voza root, the Lumasori noun agreement mapping or the Lumasori consonant frame. Example and index page fields use printed page numbers.

All 216 grammar pages and 10 portfolio pages rendered. The audit compared the forward and reverse indexes, page targets for 640 dictionary rows and occurrences of the corresponding words or stems on the example pages. All 80 sentence pairs across pp. 45–83 were checked for shared lexical roles, object marking, aspect, agreement and evidence against the translations. This is a structural audit. It does not certify every gloss or every possible construction.

rules.json records the demonstrated rules, scenes.json the parallel readings and practice.json the lessons and puzzles. Each practice row gives language initial, title, example, question, answer, explanation and, for lessons, a page number. Solutions are available offline. No personal data is needed.

## Version history
* Book edition • Two illustrated grammars and a comparative portfolio.
* Interactive 1.0 • Added a parallel lexicon and reader, word builder, Latin keyboard, musical grammar lab, 20 lessons and eight new problems with solutions.

* Interactive 1.1 • Two digital scripts, a writing guide, fonts and a keyboard with PNG export. Both alphabets use 23 lowercase letters. Uppercase is normalized. Voza x and Lumasori w distinguish the inventories. Family C stays unassigned. A single letter maps to one sign. Brackets select optional contractions and are preserved when decoding signs. No automatic word segmentation is assumed.
* Voza-Signs.ttf and Lumasori-Signs.ttf support Latin letter input and private-use codes. The code point for A01 is U+E101 and for B01 is U+E201. Add the decimal sign index to hexadecimal E100 or E200. scripts.json contains integer code points. Install only for local typesetting. The website embeds both fonts.
* The 14 extra Voza signs cover selected prefixes, suffixes and particles. The 22 Lumasori signs cover evidence, case, clause markers and selected lexical forms. B25–B29 follow the a → o → e → u → i agreement cycle. Use ordinary spelling for inflected verbs. The 1.1 keyboard is an optional layer over the existing books.
* Browser checks covered both widths (375 and 1280), the 82 signs, 320 indexed entries and 80 paired sentences. The two example forms are in the writing guide. No individual learner records are included.
