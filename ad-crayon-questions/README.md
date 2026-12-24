# Sales ad: «٣ أسئلة عن أمّك»

Crayon picture-book style, 1080×1920, 31.5 s, sound effects only. No price on screen. Three openings share one body, so a test between them compares only the hook.

| Cut | Hook on screen | Idea |
|---|---|---|
| `ad-hook-a` | ٣ أسئلة عن أمّك · كم تعرف منها؟ | A challenge the viewer answers in their head |
| `ad-hook-b` | وردٌ لأمّك مرّةً أخرى؟ ← الورد يذبل، وحكايتها تبقى | Gift buyers; the book is on screen at 2 seconds |
| `ad-hook-c` | قبل أن تكون أمّك، من كانت؟ | Curiosity; Mum turns into the girl she was |

## Body

| Time | Words | Job |
|---|---|---|
| 3.6 | ما كانت لعبتها المفضّلة؟ / من كانت أقرب صديقاتها؟ / ما الحلم الذي لم تخبرك به؟ | The viewer notices what they don't know |
| 10.4 | الإجابات كلّها عندها، تنتظر من يسألها | The turn; the book is handed over |
| 13.6 | كتابٌ تكتبه أمّك بخطّ يدها / ٢٢ فصلًا من حياتها، من طفولتها إلى أحلامها | What it is |
| 17.8 | سؤالٌ بسيط في كلّ مرّة / وحتّى سطرٌ واحد يكفي | Answers "my mum doesn't write" |
| 22.8 | حكايةٌ تبقى لأولادك وأحفادك | Why it lasts |
| 26.0 | أهدِ أمّك حكايتها · اطلبه الآن · شحن مجاني · hikaytomi.com | Call to action |

Claims (22 chapters, one question at a time, one line is enough, free shipping) were read from hikaytomi.com on 24 December 2026. If free shipping ends, remove that line in `film.js` (scene `cta`) and rebuild. The handwritten answer in the book is an illustration, not a customer's.

Words, the book and the button stay between y = 250 and y = 1250, clear of the Reels interface.

Build: `sh build.sh`. The mp4 files are not stored in git.

Credits: `crayon.js`, `gl.js`, `rig.js`, `people.js`, `pal.js` come from `omi-crayon-book` (engine adapted from Lemo-Opuscar, MIT, Copyright (c) 2026 LemoLab). Fonts Marhey and El Messiri, SIL OFL 1.1 (see `fonts/`). Sound synthesised in `mix.py`; no samples, no music.
