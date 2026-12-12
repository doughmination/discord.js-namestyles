/* src/validation.ts */
import { effectColorLimits } from "./constants.js"
import type {
    DiscordNameStylePayload,
    NameStyle,
} from "./types.js"

export function validateNameStyle(
    style: NameStyle,
): DiscordNameStylePayload {
    const payload: DiscordNameStylePayload = {}

    if (style.fontId !== undefined) {
        if (
            style.fontId !== null
            && (!Number.isInteger(style.fontId) || style.fontId < 0)
        ) {
            throw new RangeError("fontId must be a non-negative integer or null")
        }

        payload.display_name_font_id = style.fontId
    }

    if (style.effectId !== undefined) {
        if (
            style.effectId !== null
            && (!Number.isInteger(style.effectId) || style.effectId < 0)
        ) {
            throw new RangeError("effectId must be a non-negative integer or null")
        }

        payload.display_name_effect_id = style.effectId
    }

    if (style.colors !== undefined) {
        if (style.colors !== null) {
            if (style.colors.length < 1 || style.colors.length > 5) {
                throw new RangeError("colors must contain between 1 and 5 colors")
            }

            for (const color of style.colors) {
                if (!Number.isInteger(color) || color < 0 || color > 0xffffff) {
                    throw new RangeError("each color must be a 24-bit integer")
                }
            }

            if (style.effectId !== undefined && style.effectId !== null) {
                const requiredColorCount = effectColorLimits.get(style.effectId)

                if (
                    requiredColorCount !== undefined
                    && style.colors.length !== requiredColorCount
                ) {
                    throw new RangeError(
                        `effect ${style.effectId} requires exactly ${requiredColorCount} colors`,
                    )
                }
            }
        }

        payload.display_name_colors = style.colors
    }

    if (Object.keys(payload).length === 0) {
        throw new TypeError("Provide at least one name style field")
    }

    return payload
}
