# Third-Party Notices — Solstice Client

Solstice Client is a Fabric mod derived from Meteor Client (GPL-3.0) and ships third-party
libraries and fonts inside the distributed jar. This file records what is bundled and under
which license. Verified 2026-12-20 by reading each jar in `build/processIncludeJars/` and its
upstream license file.

## Code license

Solstice Client itself is **GPL-3.0**, inherited from Meteor Client. Modified source is published at
`https://github.com/canonrebel04/solstice-client`.

## Bundled libraries (JAR-in-JAR)

| Library | Version | License | Source |
| --- | --- | --- | --- |
| Orbit | 0.2.4 | MIT | github.com/MeteorDevelopment/orbit |
| Starscript | 0.2.5 | MIT | github.com/MeteorDevelopment/starscript |
| DiscordIPC | 1.1 | MIT | github.com/MeteorDevelopment/discord-ipc |
| Fabric API base | 2.0.6 | Apache-2.0 | bundled `LICENSE-fabric-api-base` |
| Fabric resource loader v1 | 3.0.4 | Apache-2.0 | bundled `LICENSE-fabric-resource-loader-v1` |
| WaybackAuthLib | 1.1.0 | Apache-2.0 | bundled `LICENSE_waybackauthlib` |
| Netty codec-socks | 4.2.16.Final | Apache-2.0 | netty/netty `LICENSE.txt` |
| Netty handler-proxy | 4.2.16.Final | Apache-2.0 | netty/netty `LICENSE.txt` |
| Reflections | 0.10.2 | WTFPL (pom); Apache-2.0 file also present | github.com/ronmamo/reflections |
| MinecraftAuth | 5.0.2 | **LGPL-3.0** | bundled `LICENSE_MinecraftAuth` |
| Javassist | 3.28.0-GA | Triple: MPL-1.1 **or** LGPL-2.1+ **or** Apache-2.0 — Apache-2.0 selected | javassist.org |
| Commons Gson (`net.lenni0451`) | 1.9.2 | MIT (per Maven Repository for net.lenni0451.commons) | github.com/Lenni0451/commons |
| Commons HttpClient (`net.lenni0451`) | 1.9.2 | MIT (per Maven Repository for net.lenni0451.commons) | github.com/Lenni0451/commons |

Notes:

- Only **MinecraftAuth** is copyleft (LGPL-3.0), which is compatible with GPL-3.0 for a library
  used as a linked dependency.
- **Javassist** is triple-licensed, so Apache-2.0 is selected and the LGPL-2.1 question does not apply.
- The two `net.lenni0451` jars ship no bundled license file, but the Maven Repository confirms MIT
  license for `net.lenni0451.commons`. All 13 bundled libraries now have a confirmed license.
- No bundled library is GPL-3.0-only, so there is no GPL contamination of the product.

## Fonts

| Font | Copyright | License | Status |
| --- | --- | --- | --- |
| JetBrains Mono | 2000-2020 JetBrains s.r.o. | SIL OFL 1.1 | Shipped |
| Comfortaa | 2011 The Comfortaa Project Authors | SIL OFL | Shipped |
| Pixelation | S.Lembas 2014 (FontStruct) | FontStruct license | Shipped |
| Tw Cen MT | The Monotype Corporation 1991-1997, **all rights reserved** | Proprietary | **Removed** |

`Tw Cen MT.ttf` was removed because its name table states "Digitized data copyright The Monotype
Corporation 1991-1997. All rights reserved." Bundling a proprietary Monotype face in a sold product
needs an embedded-font license we do not hold. The remaining three fonts are open-licensed and may be
bundled with commercial software under the SIL OFL.

## Minecraft

Solstice Client ships **no Mojang bytecode**: the distributed jar contains 1040 class entries, all under
`meteordevelopment/meteorclient`, with zero entries under `com/mojang` or `net/minecraft`. It is a
Fabric mod, not a redistributed copy of the game client.

Minecraft is a trademark of Mojang Synergies AB. Solstice Client is not endorsed by or associated
with Mojang or Microsoft.
