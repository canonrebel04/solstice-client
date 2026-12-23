# Product: Solstice Client (re-skinned Minecraft utility client)

Canonical contract: [README.md](README.md). This file is a short summary kept in sync with it.

## What it is

A Minecraft Java utility client forked from Meteor Client, re-skinned with its own
name, palette, wording, window framing and module tiles. Baritone is removed and the
shipped jar is obfuscated. Module set and behavior are unchanged.

## Verified facts (2026-12-19)

| Fact | Value |
| --- | --- |
| Product root | /a0/usr/projects/money_making/products/meteor-client-fork |
| Upstream | https://github.com/MeteorDevelopment/meteor-client, GPL-3.0 |
| Build jar | build/libs/meteor-client-26.4.1-local.jar, 4.8 MB, md5 21ac9bb74db846d020c3447bf5c393f3 |
| Obfuscated jar | obf/solstice-client-obfuscated.jar, 3.4 MB, md5 92d3579dd0a128431da26917ddbe47ad |
| Java / module files | 944 / 194 |
| Baritone references | 0 |
| Sales page | sales/index.html (written, not deployed) |
| Source tarball | solstice-client-src.tar.gz, 1.3 MB |

## Price

USD lifetime-first: lifetime $14.99, supporter $39.99, monthly $6.99. Evidence in `research/pricing_purchasing_power_2026.md`. Not validated against buyers. Regional currency options set for BRL/TRY/PLN/INR/UAH but not yet confirmed on read-back.

## Payment rail

Merchant of record: Paddle or Stripe Managed Payments. Lemon Squeezy closed new stores 2026-11-16. Blocked on account credentials from the user.

## Distribution channels

- r/minecraftclients
- YouTube comparison and review content
- Discord community
- SEO pages targeting client comparison queries

## License obligation

GPL-3.0 requires publishing the modified source — done, at `github.com/canonrebel04/solstice-client`.
The bundled library pile is not a blocker: 10 of 13 jars are MIT/Apache/WTFPL, MinecraftAuth is
LGPL-3.0 (compatible), and javassist is triple-licensed with Apache-2.0 selected. See
`THIRD-PARTY-NOTICES.md` and the full analysis in `../../research/licensing_and_copyright_exposure_2026.md`.
The genuine commercial exposure is Mojang's EULA clause that mods may not be sold for money, mitigated
by shipping zero Mojang bytecode and carrying the mandated "NOT AN OFFICIAL MINECRAFT PRODUCT" disclaimer.

## Current state

- Fork builds clean; re-skin applied; Baritone removed; obfuscated jar produced and statically verified.
- Not yet launched in Minecraft. No payment rail. Sales page written but not deployed.
