# Comment reels · أسئلة للتعليقات

Ten crayon reels for حكاية أمي, each ending on one question that is easy to answer in the comments. No price, no voice, no music.

| film | hook | closing question |
|---|---|---|
| `lies` | أمّك كذبت عليك | ما الكذبة التي كانت أمّك تقولها لك؟ |
| `unsent` | كم مرّةً كتبتها ثمّ مسحتها؟ | ما الجملة التي لم تقلها لأمّك؟ |
| `table` | كانت أمّك تطبخ لخمسة | ما الطبق الذي لا يطبخه أحدٌ مثلها؟ |
| `visits` | كم زيارةً بقيت لكما معًا؟ | كم مرّةً ترى أمّك في السنة؟ |
| `forgotten` | ما اسم والدة جدّتك؟ | أيّ حكايةٍ تعرفها عن جدّتك؟ |
| `door` | قلتَ لها يومًا: «أكرهكِ!» | ما الكلمة التي ندمتَ أنّك قلتها لأمّك؟ |
| `camera` | أين أمّك في الصور؟ | كم صورةً عندك مع أمّك؟ |
| `dream` | أمّك أخفت عنك حلمًا | ماذا كانت أمّك تحلم أن تكون؟ |
| `ask` | الكلّ يسأل أمّك | متى آخر مرّةٍ سألتَ أمّك: كيف حالكِ؟ |
| `likeher` | «لن أصبح مثل أمّي!» | ما الذي ورثتَه عن أمّك؟ |

The last five have nothing to do with loss or death.

- `props.js`: bubbles, camera, photos, door, star, baby.
- `films/<name>.js`: scenes, words and sound cues. `kit.js`: layers, headlines, washes, props, closing card, page turn.
- `crayon.js`, `gl.js`, `rig.js`, `pal.js`, `people.js`: copied from `../ad-crayon-questions`; `people.js` adds sad, crying, asleep and faceless expressions, `gl.js` keeps headlines lit when the lamp dims the room.
- `sh sheet.sh lies "0.5,2,4"` makes a contact sheet; `sh build.sh [film …]` renders `reel-<film>.mp4`.
- The scenes are drawn, not real customers. Say so if a caption tells one as a story.

## Sales films

From the owner's brief: HO13 on, 20 s, one buyer and one reason each, ending on the real cover, «اطلبه الآن» and hikaytomi.com. Never a price, shipping claim, delivery date, review or inside page.

| film | hook A | buyer |
|---|---|---|
| `HO13_writing` | «أمّي لا تحبّ الكتابة» | thinks the book will stay empty |
| `HO14_nothing` | «لا أريد شيئًا» | gives the same gifts every year |
| `HO15_grandma` | «جدّتك تحفظ حكاياتٍ لا يعرفها غيرها» | grandchildren |
| `HO16_calls` | «كلّ مكالمةٍ، الأسئلة نفسها» | a child living far from home |
| `HO17_siblings` | «هديّةٌ واحدة من كلّ إخوتك» | brothers and sisters sharing a gift |
| `HO18_ramadan` | «كيف كان رمضان في بيت أمّك؟» | a family before Ramadan; post from late January |
| `HO19_herself` | «أولادكِ يعرفون أمّهم، فهل يعرفونكِ؟» | a mother, for herself |
| `HO22_birthday` | «تعرف عمر أمّك، فهل تعرف حكايتها؟» | a birthday gift |

- `tales.js`: the little scenes from her life, and the things that hold them (threads, candles, lanterns, phone, open book).
- `sell.js`: the closing card and gift props. `COVER=40 sh build.sh HO13_writing` makes `HO13_writing_hookA_v1.mp4` and its cover image.
- `node check-safe.mjs HO13_writing "1.8,6.4,18"` measures the lettering against the safe area (y 250 to 1250).
