/* src/guild.ts */
import {
    Routes,
    type Client,
} from "discord.js"
import type {
    NameStyle,
    NameStyleGuildResult,
} from "./types.js"
import { validateNameStyle } from "./validation.js"

/**
 * Update the bot's name style in one server.
 *
 * @since 2026-12-12
 * @example
 * ```ts
 * import {
 *   NameStyleEffect,
 *   NameStyleFont,
 *   setNameStyle,
 * } from "discord.js-namestyles"
 *
 * await setNameStyle(client, "123456789012345678", {
 *   fontId: NameStyleFont.Journal,
 *   effectId: NameStyleEffect.Prism,
 *   colors: [0xd52d00, 0xff9a56, 0xffffff, 0xd362a4, 0x9b5de5],
 * })
 * ```
 */
export async function setNameStyle(
    client: Client,
    guildId: string,
    style: NameStyle,
): Promise<void> {
    const payload = validateNameStyle(style)

    await client.rest.patch(
        Routes.guildMember(guildId, "@me"),
        {
            body: payload,
        },
    )
}

/**
 * Update every server the bot is in and return any failures.
 *
 * @since 2026-12-12
 * @example
 * ```ts
 * import {
 *   NameStyleFont,
 *   setNameStyleForAllGuilds,
 * } from "discord.js-namestyles"
 *
 * const results = await setNameStyleForAllGuilds(client, {
 *   fontId: NameStyleFont.Sakura,
 * })
 * ```
 */
export async function setNameStyleForAllGuilds(
    client: Client,
    style: NameStyle,
): Promise<NameStyleGuildResult[]> {
    const payload = validateNameStyle(style)
    const guilds = [...client.guilds.cache.values()]
    const results: NameStyleGuildResult[] = []

    for (const guild of guilds) {
        let result: NameStyleGuildResult

        try {
            await client.rest.patch(
                Routes.guildMember(guild.id, "@me"),
                {
                    body: payload,
                },
            )

            result = {
                guildId: guild.id,
                status: "fulfilled",
            }
        } catch (error) {
            result = {
                guildId: guild.id,
                status: "rejected",
                error,
            }
        }

        results.push(result)
    }

    return results
}
