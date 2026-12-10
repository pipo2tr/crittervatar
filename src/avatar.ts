import { toDataUrl } from "./render";
import { fromSeed } from "./seed";
import { decode } from "./token";

/** What an app stores (e.g. in a user's image_url) for a custom critter: `critter:<token>`. */
export const IMAGE_PREFIX = "critter:";

/**
 * The `<img src>` for a user: their custom critter when `imageUrl` holds `critter:<token>`, the URL itself
 * when it holds any other value (e.g. a Discord avatar), otherwise the automatic critter for `id`.
 * A `critter:` value with a bad token, or a blank/non-string value, also gives the automatic critter.
 */
export function avatarSrc(id: number, imageUrl?: string | null): string {
    const url = typeof imageUrl === "string" ? imageUrl.trim() : "";
    const isCritter = url.slice(0, IMAGE_PREFIX.length).toLowerCase() === IMAGE_PREFIX;
    if (url && !isCritter) return url;
    const custom = isCritter ? decode(url.slice(IMAGE_PREFIX.length)) : null;
    return toDataUrl(custom ?? fromSeed(id));
}
