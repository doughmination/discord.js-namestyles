/* src/types.ts */
import type {
    NameStyleEffectId,
    NameStyleFontId,
} from "./constants.js"

export interface NameStyle {
    fontId?: NameStyleFontId | null
    effectId?: NameStyleEffectId | null
    colors?: readonly number[] | null
}

export interface NameStyleGuildResult {
    guildId: string
    status: "fulfilled" | "rejected"
    error?: unknown
}

export interface DiscordNameStylePayload {
    display_name_font_id?: number | null
    display_name_effect_id?: number | null
    display_name_colors?: readonly number[] | null
}
