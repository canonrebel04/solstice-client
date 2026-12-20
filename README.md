# Product: Solstice Client (Minecraft Java utility client)

## What it is

A Minecraft Java utility client built from a fork of Meteor Client. The fork keeps the original module set and behavior, re-skinned with its own name, palette, wording, window framing and module tiles, with Baritone removed and the shipped jar obfuscated.

## Verified build facts

| Item | Value |
| --- | --- |
| Product root | /a0/usr/projects/money_making/products/meteor-client-fork |
| Build command | `./gradlew build --no-daemon` (exit 0) |
| Build jar | build/libs/meteor-client-26.3-local.jar, 4.9 MB, md5 532cb5e9d8817c22593d4317142a7aef |
| Obfuscated jar | obf/solstice-client-obfuscated.jar, 3.4 MB, md5 f363cc68c5d8f800b888c2e996c084bf |
| Obfuscator | ProGuard 7.10.0, `-dontoptimize` renaming only, 15 library jars |
| Jar entries after obfuscation | 1110, zip integrity verified |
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

Upstream is GPL-3.0, so modified source must be published. Plan: publish the fork source publicly and sell builds, updates, themes, and convenience rather than a closed-source artifact. Upstream readme retained at `UPSTREAM_README.md`.

## Price

Proposed EUR 14.99 monthly or EUR 29.99 lifetime, anchored against Corz pricing. Not yet validated against buyers.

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
- Sales page written at `sales/index.html` (142 lines, 8138 bytes): hero, feature grid, build-facts table, pricing cards at EUR 14.99 / EUR 29.99, source section, and FAQ. Structurally validated (no unclosed or mismatched tags), source-archive link resolves, serves HTTP 200 locally.
- Checkout buttons are placeholders pointing at `#checkout`; the rail is not connected.
- Not yet run in-game, not yet validated against buyers, no payment rail.

## Open risks

- Obfuscation was verified statically only; the jar has not been launched in Minecraft.
- Renaming may still break reflection or Starscript lookups that only appear at runtime.
- Pricing is unvalidated.
