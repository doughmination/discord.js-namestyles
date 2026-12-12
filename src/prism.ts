/* src/prism.ts */
import {
    Routes,
    type Client,
} from "discord.js"
import {
    NameStyleEffect,
} from "./constants.js"
import type { NameStyleFontId } from "./constants.js"
import { validateNameStyle } from "./validation.js"

/**
 * Set Prism using a friendly font name, globally or in one guild.
 *
 * @since 2026-12-12
 * @example
 * ```ts
 * import {
 *   NameStyleFont,
 *   setPrismStyle,
 * } from "discord.js-namestyles"
 *
 * await setPrismStyle(
 *   client,
 *   NameStyleFont.Headbang,
 *   [0xff0000, 0xff7f00, 0xffff00, 0x00ff00, 0x0000ff],
 *   "123456789012345678",
 * )
 * ```
 */
export async function setPrismStyle(
    client: Client,
    fontId: NameStyleFontId,
    colors: readonly number[],
    guildId?: string,
): Promise<void> {
    const payload = validateNameStyle({
        fontId,
        effectId: NameStyleEffect.Prism,
        colors,
    })

    if (colors.length !== 5) {
        throw new RangeError("Prism requires exactly 5 colors")
    }

    const route = guildId === undefined
        ? "/users/@me"
        : Routes.guildMember(guildId, "@me")

    await client.rest.patch(route, {
        body: payload,
    })
}
