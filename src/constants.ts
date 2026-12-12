/* src/constants.ts */
export const NameStyleFont = {
    /** @deprecated Discord marks this font as deprecated; it may still work. */
    Bangers: 1,
    /** @deprecated Discord marks this font as deprecated; it may still work. */
    BioRhyme: 2,
    /** @deprecated Discord marks this font as deprecated; it may still work. */
    Compagnon: 5,
    Default: 11,
    EightBit: 8,
    Headbang: 15,
    Jellybean: 4,
    Journal: 16,
    Mainframe: 14,
    Medieval: 7,
    Modern: 6,
    MonkeyBars: 13,
    /** @deprecated Discord marks this font as deprecated; it may still work. */
    Ribes: 9,
    Sakura: 3,
    Tempo: 12,
    Vampyre: 10,
} as const

export type NameStyleFontId =
    typeof NameStyleFont[keyof typeof NameStyleFont]
    | number

export const NameStyleEffect = {
    Gradient: 2,
    Gummy: 8,
    Neon: 3,
    Pop: 5,
    Prism: 7,
    Solid: 1,
    Toon: 4,
} as const

export type NameStyleEffectId =
    typeof NameStyleEffect[keyof typeof NameStyleEffect]
    | number

export const effectColorLimits = new Map<number, number>([
    [NameStyleEffect.Gradient, 2],
    [NameStyleEffect.Gummy, 1],
    [NameStyleEffect.Neon, 1],
    [NameStyleEffect.Pop, 1],
    [NameStyleEffect.Prism, 5],
    [NameStyleEffect.Solid, 1],
    [NameStyleEffect.Toon, 1],
])
