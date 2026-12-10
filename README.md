# crittervatar

Cute procedural critter avatars as SVG. Zero dependencies.

- **Automatic:** any numeric id always gives the same critter.
- **Custom:** users build their own from 8 parts (about 4 million combinations). The result is a 5-character token that always decodes back to the same image.
- **Headless builder:** a React hook holds the picker state. You write the UI with your own components and styles.

```sh
npm i crittervatar
```

## Showing avatars

Most apps only need one call:

```ts
import { avatarSrc } from "crittervatar";

<img src={avatarSrc(user.id, user.image_url)} alt="" />
```

`avatarSrc(id, imageUrl)` returns (the prefix check ignores case and surrounding spaces):

| `imageUrl` | Result |
|---|---|
| `"critter:<token>"` with a valid token | that custom critter |
| any other non-empty string (e.g. a Discord avatar URL) | the string, unchanged |
| empty, `null`, missing, or `critter:` with a bad token | the automatic critter for `id` |

The core (`crittervatar`) doesn't use the DOM or React. It works in browsers, Node, Next.js server components and satori.

### Lower-level API

```ts
import { fromSeed, renderSvg, toDataUrl, encode, decode, isValidToken, randomChoices, IMAGE_PREFIX } from "crittervatar";

const choices = fromSeed(1234);   // { palette, body, appendage, marking, eyes, mouth, accessory, background }
toDataUrl(choices);               // "data:image/svg+xml;utf8,..."
renderSvg(choices);               // "<svg ...>...</svg>" (viewBox 0 0 120 120, scales to any size)
const token = encode(choices);    // e.g. "1Ab3x"
decode(token);                    // choices again, or null if invalid
IMAGE_PREFIX + token;             // "critter:1Ab3x", the value to store
```

Prefer `toDataUrl`/`avatarSrc` in `<img>`. If you inline several raw SVGs in one HTML document, they share gradient ids (`bg`, `head`) and will pick up each other's colours.

### Parts

`PARTS` lists every part in order, with `key`, `count` and English `labels`:

| Part | Options |
|---|---|
| `palette` | 12 colour sets |
| `body` | 6: Round, Blob, Fox, Ghost, Cube, Owl |
| `appendage` | 8: ears, horns, antennae, frills, sprout, wings |
| `marking` | 6 |
| `eyes` | 6 |
| `mouth` | 6 |
| `accessory` | 8: None, Bow, Crown, Flower, Glasses, Scarf, Party hat, Headphones |
| `background` | 4: Plain, Dots, Stripes, Sparkles |

Automatic critters (`fromSeed`) never use an accessory or a background pattern.

### Token format (v1)

The token is `"1"` followed by 4 base64url characters. The parts are packed in mixed radix in `PARTS` order. It is case-sensitive and never trimmed. Anything else decodes to `null`. Future versions will use a different first character, and v1 tokens will keep decoding.

To validate a stored value without this package (e.g. on a server), check that it matches `^critter:1[A-Za-z0-9_-]{4}$` and that the 4 digits, read as base 64 with alphabet `A–Z a–z 0–9 - _`, are below `3981312`.

## Build-your-own (React)

```ts
import { useCritterBuilder, PARTS } from "crittervatar/builder";
```

`useCritterBuilder({ initial })` takes initial choices or a token. If it's missing or invalid, it uses `fromSeed(0)`. It returns:

| Field | |
|---|---|
| `choices`, `token`, `src`, `svg` | current critter |
| `isDirty` | differs from `initial` |
| `set(part, index)` | pick an option (throws `RangeError` if out of range) |
| `next(part)`, `prev(part)` | cycle options, wrapping around |
| `randomize()` | random critter |
| `reset()` | back to the latest `initial`. While nothing has been edited, the builder also follows `initial` when it changes (e.g. the saved avatar finishes loading). |
| `preview(part, index)` | data URL of the current critter with one option changed, for thumbnails |

A minimal picker. Swap in your own buttons, grids and styles:

```tsx
import { useCritterBuilder, PARTS } from "crittervatar/builder";
import { IMAGE_PREFIX, fromSeed } from "crittervatar";

export function AvatarPicker({ userId, onSave }: { userId: number; onSave: (imageUrl: string) => void }) {
    const b = useCritterBuilder({ initial: fromSeed(userId) });
    return (
        <div>
            <img src={b.src} width={128} height={128} alt="Your critter" />
            {PARTS.map((part) => (
                <fieldset key={part.key}>
                    <legend>{part.key}</legend>
                    <button onClick={() => b.prev(part.key)} aria-label={`Previous ${part.key}`}>‹</button>
                    {part.labels.map((label, i) => (
                        <button
                            key={label}
                            aria-pressed={b.choices[part.key] === i}
                            onClick={() => b.set(part.key, i)}
                            title={label}
                        >
                            <img src={b.preview(part.key, i)} width={40} height={40} alt={label} />
                        </button>
                    ))}
                    <button onClick={() => b.next(part.key)} aria-label={`Next ${part.key}`}>›</button>
                </fieldset>
            ))}
            <button onClick={b.randomize}>Randomise</button>
            <button onClick={b.reset} disabled={!b.isDirty}>Reset</button>
            <button onClick={() => onSave(IMAGE_PREFIX + b.token)}>Save</button>
        </div>
    );
}
```

`react >= 18` is an optional peer dependency. It's only needed if you import `crittervatar/builder`.

## License

MIT
