# Product: Solstice Client (Minecraft Java utility client)

## What it is

A Minecraft Java utility client built from a fork of Meteor Client. The fork keeps the original module set and behavior, re-skinned with its own name, palette, wording, window framing and module tiles, with Baritone removed and the shipped jar obfuscated.

## Verified build facts

| Item | Value |
| --- | --- |
| Product root | /a0/usr/projects/money_making/products/meteor-client-fork |
| Build command | `./gradlew build --no-daemon` (exit 0) |
| Build jar | build/libs/meteor-client-26.3-local.jar, 5,005,812 bytes, md5 022f1573a7e09c436bb360d2ed4f2702 (rebuilt 2026-12-20 after font removal) |
| Obfuscated jar | obf/solstice-client-obfuscated.jar, 3,531,920 bytes, md5 9fc2653bd0f7116520888cbf09e88d96, signed with self-signed X.509 and verified by jarsigner, 1111 entries |
| Obfuscator | ProGuard 7.10.0, `-dontoptimize` renaming only, 15 library jars |
| Jar entries after obfuscation | 1111 after signing (1109 before signing), zip integrity verified |
| Java files | 944 |
| Module files | 194 |
| Baritone references remaining | 0 (source, resources, gradle, mixins) |
| Mixin classes preserved | 214 |
| Entrypoint preserved | meteordevelopment/meteorclient/MeteorClient.class |
| Upstream | https://github.com/MeteorDevelopment/meteor-client, GPL-3.0 |
| Minecraft target / JDK / loader | 26.3 / 25 / 0.19.5 |

## Re-skin scope (display only)

- Brand `Solstice Client`, description `A sharp, fast utility client for modern Fabric.`
- Accent color `0,190,175` in `fabric.mod.json` custom metadata and the GUI palette
- Theme name `Solstice` in `MeteorGuiTheme`, `GuiThemes.select`, and the `Hud` group
- Splash and default message strings rewritten
- `WMeteorWindow`: outlined frame with accent corner caps and split-tone header
- `WMeteorModule`: dark plate with accent-tinted top and bottom edges

Untouched so behavior stays identical: mod id `meteor-client`, package names, mixin configs, access widener, and all module logic.

## License

Upstream is GPL-3.0, so modified source must be published. Source is published publicly and we sell
builds, updates, themes, and convenience rather than a closed-source artifact. Upstream readme retained
at `UPSTREAM_README.md`.

Full licensing analysis and evidence: `../../research/licensing_and_copyright_exposure_2026.md`.
Bundled library and font notices: `THIRD-PARTY-NOTICES.md`.

Three separate legal layers apply, and they must not be conflated:

1. **Meteor Client code (GPL-3.0)** — satisfied. Source published at
   `github.com/canonrebel04/solstice-client`. 944 Java files, ~101,659 lines shipped as source.
   Meteor's README additionally states code may not be used "in a closed-source and/or obfuscated
   application"; that wording is in the README, not the LICENSE, so the signed obfuscated jar is
   defensible because corresponding source is published.
2. **Bundled libraries** — no GPL contamination. 10 of 13 are MIT/Apache/WTFPL. MinecraftAuth is
   LGPL-3.0 (compatible). Javassist is triple-licensed and Apache-2.0 is selected. The two
   `net.lenni0451` jars ship no license file and are the one open item.
3. **Mojang EULA** — the real commercial exposure. The EULA states mods belong to you "as long as you
   don't sell them for money", which literally conflicts with charging. Mitigation: ship zero Mojang
   bytecode (verified: 1040 class entries, all `meteordevelopment/meteorclient`, zero `com/mojang` or
   `net/minecraft`), carry the mandated disclaimer, and keep the product visually distinct from Mojang
   branding. Mojang enforces by DMCA takedown (AnarchyMod, 2026-09-17), not litigation.

Font change (2026-12-20): `Tw Cen MT.ttf` removed from `BUILTIN_FONTS` and from
`src/main/resources/assets/meteor-client/fonts/`. Its name table reads "Digitized data copyright The
Monotype Corporation 1991-1997. All rights reserved." — a proprietary asset requiring an embedded-font
license we do not hold. Remaining fonts (JetBrains Mono, Comfortaa, Pixelation) are SIL OFL / open and
commercially shippable. `BUILTIN_FONTS[1]` is still Comfortaa, so `DEFAULT_FONT_FAMILY` is unchanged,
and `FontFaceSetting.load()` falls back to the default font when a saved config references a removed
family.

## Price

USD lifetime-first: lifetime $14.99, supporter $39.99, monthly $6.99. Evidence in `../../research/pricing_purchasing_power_2026.md`. Repriced 2026-12-20 after evidence review; the niche norm is a cheap lifetime license, not a subscription.

## Payment rail

Merchant of record preferred: Paddle or Stripe Managed Payments. Lemon Squeezy stopped accepting new stores 2026-11-16. Blocked on account credentials from the user.

## Distribution channels

- r/minecraftclients
- YouTube comparison and review content
- Discord community
- SEO pages targeting client comparison queries

## Current state

- Fork builds clean and produces a working jar.
- Re-skin applied: branding, palette, splash strings, window and module widget rendering.
- Baritone fully removed.
- Obfuscated jar produced and verified as a valid zip with entrypoint, mixins, and renamed internals.
- Sales page written at `sales/index.html` (142 lines, 8138 bytes): hero, feature grid, build-facts table, pricing cards at $6.99 / $14.99 / $39.99, source section, and FAQ. Structurally validated (no unclosed or mismatched tags), source-archive link resolves, serves HTTP 200 locally.
- Checkout wired to Stripe: product `prod_VqKarXzf3EYaKo`, active payment links: lifetime `plink_1UoeX4BDPzQasdCz8EadvgD6` ($14.99), supporter `plink_1UoeX4BDPzQasdCzOyl77a0K` ($39.99), monthly `plink_1UoeX5BDPzQasdCzEVY5yTul` ($6.99). The three EUR links are deactivated., **test mode** only.
- Fork source published under GPL-3.0 at `github.com/canonrebel04/solstice-client` (commit `0ae38d0`, 1136 files).
- Not yet run in-game, not yet validated against buyers.

## Open risks

- Obfuscation was verified statically only; the jar has not been launched in Minecraft.
- Renaming may still break reflection or Starscript lookups that only appear at runtime.
- Pricing is unvalidated.
