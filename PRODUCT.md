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

- Jeden soubor `darky.html`, funguje offline: žádný server, knihovny ani požadavky do sítě.
- Celé rozhraní česky.
- Dnešní data uložená v prohlížeči (`localStorage`, klíč `darky-v1`) a starší soubory se zálohou se musí načíst beze ztráty.
- Dárky: název, osoba, událost (obojí volitelné), stav, cena, cizí měna s ručně zadaným kurzem, odkaz, poznámka.
- Lidé a události; událost jde zamknout na jednu osobu (např. narozeniny).
- Nápady, které ještě nemají konkrétní událost.
- Proběhlou událost jde po potvrzení smazat celou i s dárky; lidé a nápady zůstávají a smazání jde vrátit.
- Hledání, vracení provedených změn, nahrání a stažení zálohy.
- Rozpočty a limity u lidí a událostí se ruší: nová verze je nezobrazuje ani nehlídá. Hodnoty v existujících datech se tím nemusí mazat.

## Evidence on Hand

- Stávající appka `darky.html` (funkce a chování, ne vzor vzhledu).
- Osobní soubory `darky-zaloha-*.json` v projektu jsou soukromé a neotevírají se; k ukázkám a testům se používají vymyšlená data.

## Product Principles

1. Zápis nápadu nevyžaduje nic než název, ale nezabírá trvalé místo na obrazovce.
2. Co je potřeba udělat a do kdy, je vidět bez hledání.
3. Méně věcí najednou: žádná plná obrazovka tlačítek a hlášek.
4. Důležité funkce nejsou schované v nabídkách.
5. Data uživatele se nesmí ztratit.

## Accessibility & Inclusion

Ovládání klávesnicí i dotykem, čitelný kontrast, respektování omezeného pohybu.
