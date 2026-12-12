# discord.js-namestyles

This is an independent community project. It is not affiliated with or endorsed
by Discord or the discord.js project.

Browse the [documentation site](docs/).

Discord stores Name Styles on a member's profile in each server. discord.js
doesn't have a helper for those fields, so this package adds two small ones that
use the REST client you already have.

## Install

```sh
npm install discord.js discord.js-namestyles
```

Use Node.js 18 or newer with discord.js 14.28.1 or newer in the 14.x line.

## Set a style

Call `setNameStyle` after the client is ready. The bot needs to be in the guild
you pass:

```ts
import { Client, GatewayIntentBits } from "discord.js"
import {
  NameStyleEffect,
  NameStyleFont,
  setNameStyle,
} from "discord.js-namestyles"

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
})

client.once("ready", async () => {
  await setNameStyle(client, "123456789012345678", {
    fontId: NameStyleFont.Journal,
    effectId: NameStyleEffect.Prism,
    colors: [0xd52d00, 0xff9a56, 0xffffff, 0xd362a4, 0x9b5de5],
  })
})

await client.login(process.env.DISCORD_TOKEN)
```

To apply a style across the guilds the client is currently in, use
`setNameStyleForAllGuilds(client, style)`. It works through the guilds one at a
time and returns a result for each, so one failed request won't stop the rest.

## Style options

- `NameStyleFont` and `NameStyleEffect` provide friendly names for Discord's
  style IDs. You can still pass numeric IDs directly.
- `NameStyleFont.Bangers`, `BioRhyme`, `Compagnon`, and `Ribes` are marked
  deprecated by Discord. They remain available in case Discord still accepts
  them.
- `colors` is an array of 24-bit color values, such as `0xff0000`.
- Leave a field out to keep its current value. Pass `null` to clear it.

Supply at least one field. Solid, Neon, Toon, Pop, and Gummy require one color;
Gradient requires two; Prism requires five. Discord's current API behavior may
still differ from these limits.

Use `setPrismStyle` to set Prism with exactly five colors. It takes a friendly
font name and an optional guild ID. Without a guild ID, it updates the global
style:

```ts
import {
  NameStyleFont,
  setPrismStyle,
} from "discord.js-namestyles"

await setPrismStyle(
  client,
  NameStyleFont.Headbang,
  [0xff0000, 0xff7f00, 0xffff00, 0x00ff00, 0x0000ff],
)

await setPrismStyle(
  client,
  NameStyleFont.Headbang,
  [0xff0000, 0xff7f00, 0xffff00, 0x00ff00, 0x0000ff],
  "123456789012345678",
)
```

The global user endpoint currently documents a two-color maximum, which
conflicts with Prism's five-color requirement. The helper still sends the five
colors; Discord may reject the global request. Guild style documentation also
lists lower color limits than Discord's client supports, so the server remains
the final authority on whether a style is accepted.

## A note about the API

Guild styles use `PATCH /guilds/{guild.id}/members/@me`; global styles use
`PATCH /users/@me`, through `client.rest`. The name-style fields are described in
[discord.food's guild API reference](https://docs.discord.food/resources/guild),
but they aren't part of Discord's stable public bot API and may change.

The API reference is inconsistent about color counts, so Discord remains the
final authority on whether a particular request is accepted.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for development and contribution
guidelines. Participation is covered by the [Code of Conduct](CODE_OF_CONDUCT.md).
