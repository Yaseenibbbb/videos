# Comment reels · أسئلة للتعليقات

Five crayon reels for حكاية أمي, each ending on one question that is easy to answer in the comments. No price, no voice, no music.

| film | hook | closing question |
|---|---|---|
| `lies` | أمّك كذبت عليك | ما الكذبة التي كانت أمّك تقولها لك؟ |
| `unsent` | كم مرّةً كتبتها ثمّ مسحتها؟ | ما الجملة التي لم تقلها لأمّك؟ |
| `table` | كانت أمّك تطبخ لخمسة | ما الطبق الذي لا يطبخه أحدٌ مثلها؟ |
| `visits` | كم زيارةً بقيت لكما معًا؟ | كم مرّةً ترى أمّك في السنة؟ |
| `forgotten` | ما اسم والدة جدّتك؟ | أيّ حكايةٍ تعرفها عن جدّتك؟ |

- `films/<name>.js`: scenes, words and sound cues. `kit.js`: layers, headlines, washes, props, closing card, page turn.
- `crayon.js`, `gl.js`, `rig.js`, `pal.js`, `people.js`: copied from `../ad-crayon-questions`; `people.js` adds sad, crying, asleep and faceless expressions, `gl.js` keeps headlines lit when the lamp dims the room.
- `sh sheet.sh lies "0.5,2,4"` makes a contact sheet; `sh build.sh [film …]` renders `reel-<film>.mp4`.
- The scenes are drawn, not real customers. Say so if a caption tells one as a story.
