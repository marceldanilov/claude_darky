# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Jeden člověk, který si vede dárky, které dává. Používá appku sám, hlavně na počítači, telefon jen občas.

## Product Purpose

Dvě rovnocenné věci:

- zapsat nápad na dárek, než zapadne: na stránce Nápady nebo klávesou I odkudkoli, stačí název a podrobnosti se dají doplnit později,
- na první pohled vidět, co je ještě potřeba koupit, pro koho a do kdy.

Úspěch znamená, že přehled je vidět hned a zápis nápadu je na jedno kliknutí nebo klávesu. Trvalé pole pro zápis nahoře na obrazovce být nemá.

## Operating Context

- Nápad přijde kdykoli, často bez osoby nebo události.
- Události mají datum (Vánoce, narozeniny, svátky) a blíží se.
- Dárek prochází třemi fázemi: Nápad → Koupeno → Předáno.
- Data žijí jen v prohlížeči; přenáší a zálohují se souborem JSON.

## Capabilities and Constraints

- Web je jeden soubor `public/index.html` (písmo zvlášť v `public/fonts/`) bez knihoven a funguje offline. Běží na Cloudflare Workers. Volitelné online funkce: stažení kurzů ECB z frankfurter.dev (posílá se jen žádost o kurzy) a synchronizace mezi zařízeními přes vlastní server (`worker.js`, databáze D1). Na server jdou data jen zašifrovaná (AES-GCM, klíč z hesla uživatele); heslo se nikam neposílá ani neukládá a klíče nejdou do záloh. Bez sítě vše funguje dál a synchronizuje se později.
- Celé rozhraní česky.
- Dnešní data uložená v prohlížeči (`localStorage`, klíč `darky-v1`) a starší soubory se zálohou se musí načíst beze ztráty.
- Dárky: název, osoba, událost (obojí volitelné), stav, cena, cizí měna s kurzem staženým nebo zadaným ručně, odkaz, poznámka.
- Lidé a události; událost jde zamknout na jednu osobu (např. narozeniny).
- Nápady, které ještě nemají konkrétní událost; můžou mít osobu (nepovinná).
- Nápad z fotky: appka připraví zadání pro chat Claude (claude.ai, stačí bezplatný účet), uživatel tam přiloží fotku a odpověď vloží zpět; appka z ní předvyplní nápad k potvrzení. Appka sama fotky neodesílá.
- Kontrola cen nápadů stejnou cestou přes chat Claude: do zadání jdou jen názvy, dosavadní ceny a odkazy, ne jména lidí ani poznámky. Nové ceny uživatel potvrzuje.
- Proběhlou událost jde po potvrzení smazat celou i s dárky; lidé a nápady zůstávají a smazání jde vrátit.
- Hledání, vracení provedených změn, nahrání a stažení zálohy.
- Rozpočty a limity u lidí a událostí se ruší: nová verze je nezobrazuje ani nehlídá. Hodnoty v existujících datech se tím nemusí mazat.

## Evidence on Hand

- Stávající appka `public/index.html` (funkce a chování, ne vzor vzhledu).
- Osobní soubory `darky-zaloha-*.json` v projektu jsou soukromé a neotevírají se; k ukázkám a testům se používají vymyšlená data.

## Product Principles

1. Zápis nápadu nevyžaduje nic než název, ale nezabírá trvalé místo na obrazovce.
2. Co je potřeba udělat a do kdy, je vidět bez hledání.
3. Méně věcí najednou: žádná plná obrazovka tlačítek a hlášek.
4. Důležité funkce nejsou schované v nabídkách.
5. Data uživatele se nesmí ztratit.

## Accessibility & Inclusion

Ovládání klávesnicí i dotykem, čitelný kontrast, respektování omezeného pohybu.
