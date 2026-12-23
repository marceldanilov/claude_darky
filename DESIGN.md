---
name: Dárky
description: Osobní evidence dárků na bílém porcelánu s kobaltovým okrajem
colors:
  paper: "#fbfcfe"
  paper-dark: "#0b1431"
  soft: "#e8edf9"
  soft-dark: "#1a2650"
  ink: "#1b3690"
  ink-dark: "#e3eafc"
  muted: "#50659f"
  muted-dark: "#a5b4de"
  rim: "#1b3690"
  rim-dark: "#8ea5ea"
  field: "#7a8ec8"
  field-dark: "#6a7fbd"
  alarm: "#ae2318"
  alarm-dark: "#ffb3a7"
  check: "#4a68cf"
  toast-dark: "#2a3f8a"
  scrim: "rgb(9 18 52 / .55)"
typography:
  title:
    fontFamily: "Ysabeau, Segoe UI, system-ui, -apple-system, Helvetica Neue, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 300
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  page-title:
    fontFamily: "Ysabeau, Segoe UI, system-ui, -apple-system, Helvetica Neue, sans-serif"
    fontSize: "3.25rem"
    fontWeight: 300
  page-title-phone:
    fontFamily: "Ysabeau, Segoe UI, system-ui, -apple-system, Helvetica Neue, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 300
  date-day:
    fontFamily: "Ysabeau, Segoe UI, system-ui, -apple-system, Helvetica Neue, sans-serif"
    fontSize: "4rem"
    fontWeight: 300
    lineHeight: 0.95
  dialog-title:
    fontFamily: "Ysabeau, Segoe UI, system-ui, -apple-system, Helvetica Neue, sans-serif"
    fontSize: "2rem"
    fontWeight: 300
  dialog-title-phone:
    fontFamily: "Ysabeau, Segoe UI, system-ui, -apple-system, Helvetica Neue, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 300
  heading:
    fontFamily: "Ysabeau, Segoe UI, system-ui, -apple-system, Helvetica Neue, sans-serif"
    fontSize: "1.5625rem"
    fontWeight: 300
  body:
    fontFamily: "Ysabeau, Segoe UI, system-ui, -apple-system, Helvetica Neue, sans-serif"
    fontSize: "1.1875rem"
    lineHeight: 1.4
  small:
    fontFamily: "Ysabeau, Segoe UI, system-ui, -apple-system, Helvetica Neue, sans-serif"
    fontSize: "1rem"
rounded:
  control: "4px"
  panel: "8px"
  pill: "22px"
  dialog: "28px"
  rim: "34px"
components:
  button-text:
    textColor: "{colors.ink}"
    height: "44px"
  button-confirm:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "8px 28px"
    height: "44px"
---

# Design System: Dárky

## Overview

**Creative North Star: „Porcelán“**

Bílá glazura, jediná barva kobalt a kolem celé appky dvojitá linka jako okraj talíře. Uvnitř žádné karty, dělicí linky ani stíny; pořádek drží mezery, velikost a tloušťka písma.

## Colors

- **Glazura** (`paper`): celé pozadí včetně dialogů. V tmavém motivu noční modrá.
- **Kobalt** (`ink`): text, stav dárku i akce. **Světlejší kobalt** (`muted`): ceny, data, poznámky, nevybrané položky.
- **Okraj** (`rim`): jen dvojitá linka kolem appky a dialogů.
- **Cihlová** (`alarm`): chyby a mazání, jediná cizí barva.
- `soft` je jen podklad potvrzení mazání přímo ve stránce.

Motivy se odvozují přes `light-dark()`; výchozí je světlý.

## Typography

Jedno písmo, Ysabeau (licence OFL, soubory v `public/fonts/`, offline z mezipaměti). Rozlišuje se tloušťkou: tenké 300 nadpisy, 400 obsah, 600 znamená vždy akci nebo výběr. Číslice jsou v jedné výšce a stejně široké, aby jednička nevypadala jako písmeno.

Na telefonu 44, 20, 17 a 15 px. Název události se zmenší podle nejdelšího slova (`--len`), aby se vešel do sloupce. Nadpis ostatních stránek má 52 px (telefon 36), dialogu 32 px (telefon 28). Bez verzálek a nadtitulků.

## Layout

Na počítači nahoře události vlevo, stránky a hledání vpravo; při více než čtyřech událostech, nebo když se vedle stránek nevejdou, mají události celou šířku a stránky jsou pod nimi. Pod tím vlevo název události s termínem a akcemi (drží při posouvání), vpravo dárky; od 1100 px stojí jméno osoby ve vlastním sloupci před svými dárky a pod ním řádek „Dřív: …“. Mezi osobami 32 px, řádky 48 px.

Na telefonu (do 760 px, na šířku do výšky 480 px) je nahoře hledání a jeden řádek událostí, dole lišta s pěti místy: Dárky, Nápady, Lidé, Záloha a Přidat (dárek, na stránce Nápady nápad; jinde místo zůstane prázdné, ať se lišta neposouvá). Obsah nad lištou mizí do ztracena; při otevřené klávesnici lišta ustoupí. Na šířku stojí název události vedle dárků. Písmo lišty roste se zvětšeným textem jen do 4,7 % šířky displeje, aby se pět názvů vešlo.

## Elevation & Depth

Žádné stíny. Dialog odděluje ztmavené pozadí a vlastní okraj, hlášku plná kobaltová plocha.

## Shapes

Okraj talíře: silná linka 4 px, mezera 5 px, tenká 1 px, zaoblení 34 px; na telefonu 3, 3, 1 a 28 px. Leží nad obsahem, který pod ním mizí. Kruh má jediný význam: stav dárku. Pole mají jen spodní linku; vybrané ji má silnou 3 px, ostatní prvky mají rámeček 2 px.

## Components

- **Kroužek:** stav i tlačítko. Prázdný = koupit, plný = koupeno, s fajfkou = předáno. Klepnutí posune dárek dál, u předaného vrátí na koupeno; popis je v bublině a pro čtečku. Kresba 18 px, dotyková plocha 44 px.
- **Řádek dárku:** kroužek, název (pod ním osoba nebo poznámka), odkaz, cena. Klepnutí na název, na telefonu kamkoli mimo kroužek a odkaz, otevře úpravu. Předaný má tlumený název; koupený také, dokud v události něco zbývá koupit.
- **Hlavička události:** jako list z kalendáře. Vlevo velký den a pod ním měsíc (rok jen u vzdáleného termínu), za svislou linkou název a „za 2 dny“ („dnes“, po termínu tlumeně „proběhlo“). „Jen …“ jen tehdy, když osobu neříká název. U dělení po lidech ještě „Koupit 2 · předat 4“; jinde počty nesou sekce. Událost bez data má jen název. Den v týdnu čte jen čtečka. Akce jsou i na telefonu, kde „Přidat dárek“ zastupuje lišta.
- **Tlačítka:** tučný text bez rámečku; plné kobaltové je jen hlavní tlačítko v dialogu.
- **Události v navigaci:** nejbližší první, pak ty, kde zbývá koupit. Jen název a drobně stav tam, kde je co dělat; na telefonu se vybraná do pruhu sama posune. Od devíti událostí se ukáže prvních šest a zbytek pod „Další (n)“.
- **Dělení události:** má-li dárky pro víc lidí, je sekce za každou osobu (nejdřív komu zbývá koupit), hotoví jsou sbalení v „Hotovo“. Pořadí se určí při otevření události a při odškrtávání se nemění; jen kdo má všechno předané, přejde hned do „Hotovo“. Pro jednoho člověka jsou sekce podle stavu s počtem.
- **Nápady:** nahoře nápady bez osoby, pod nimi sekce po lidech. Osoba je nepovinná a při zařazení se předvyplní do dárku. Řádek: název, cena, „Zařadit jako dárek“, odkaz, koš; pod 1200 px ve dvou řádcích. Na telefonu je nápad jeden blok: název, pod ním na jednom řádku cena a poznámka (dlouhá se zkrátí), vpravo odkaz a „Zařadit“. Koš tam není, „Smazat“ je v úpravě, která se otevře klepnutím na řádek. „Z fotky“ stojí vedle nadpisu a „Zkontrolovat ceny“ pod seznamem. Lidi odděluje silná kobaltová čára (2 px) a tučné jméno, nápady mezi sebou tenká linka; nápady bez osoby tu mají nadpis „Bez osoby“ (jen vedle jmen) a „Zařadit“ tučné není. Nový nápad i klávesou I.
- **Nápad z fotky:** dialog ve dvou krocích, plné je vždy jen jedno tlačítko. Rozdělaný krok přežije 30 minut i obnovení stránky.
- **Zkontrolovat ceny:** stejný dialog, jen se seznamem všech nápadů. Po vložení odpovědi „Nové ceny“: zaškrtávací řádky „900 Kč → 790 Kč · obchod“, pod nimi beze změny a nenalezené. Uloží se jen vybrané a jde to vrátit.
- **Lidé a události:** na počítači upravitelné řádky, na telefonu řádek s „Upravit“, který se rozbalí. Koš se zeptá vždy, když zmizí nebo se přesune něco dalšího (dárky, historie osoby), a vyjmenuje to.
- **Proběhlá událost:** „Hotovo, smazat událost“ smaže událost i s dárky; potvrzení vypíše nepředané a smazání jde vrátit.
- **Hláška:** kobaltová plocha s „Vrátit zpět“; vrátit jde poslední změna stavu, zařazení nebo smazání. Na telefonu je dole nad lištou, v otevřeném dialogu nahoře, ať nezakryje tlačítka.
- **Pohyb:** kroužek se vyplní a řádek, který mění sekci, přejede na nové místo. Omezený pohyb obojí vypíná.
- **Synchronizace:** na stránce Záloha a kurzy jedno pole Heslo; při zakládání na prvním zařízení se ukáže i „Heslo znovu“. Po propojení tlačítko „Synchronizovat teď“, tiché „Odpojit toto zařízení“ a čas poslední synchronizace. Chyby (krátké nebo špatné heslo, offline) jsou česky pod tím.
- **Každý rok:** událost se zaškrtnutím „Každý rok“ se po termínu sama posune, když je vše předané; jinak má v záhlaví „Posunout na rok …“.
- **Historie:** předané dárky z posunutých a smazaných proběhlých událostí zůstávají u osoby („Dostali dřív“ v Lidé a události, řádek „Dřív: …“ u jmen a v dialogu dárku).
- **Aplikace:** appka má manifest a service worker, takže jde nainstalovat na plochu a otevře se i bez signálu (vždy se zkusí síť, při výpadku uložená kopie). Ikona: bílý talíř s dvojitou kobaltovou linkou a kobaltovým středem (`public/icons/`). Na Androidu je v nabídce Sdílet: sdílený odkaz otevře nový nápad s vyplněným názvem a odkazem. Na stránce Záloha a kurzy je blok Aplikace jen s tlačítkem Nainstalovat, a jen když ho prohlížeč nabídne.
- **Bez vysvětlivek:** appka nepíše návody ani popisy funkcí. Text zůstává jen pro stav, chybu a potvrzení mazání.
- **Dialog s rozepsanými změnami:** zavření i Esc se nejdřív zeptá; dotaz nahradí tlačítka. Nadpis a křížek zůstávají při posouvání nahoře.

## Do's and Don'ts

### Do:
- **Do** odděluj mezerou, ne linkou nebo plochou.
- **Do** nech viditelné popisky u všech polí; v seznamech na širokém okně stačí jednou nad sloupcem.
- **Do** potvrzuj zahození rozepsaných změn a mazání, které bere i další data.

### Don't:
- **Don't** přidávej druhou barvu, karty, stíny, ikony k textu ani ozdobné animace.
- **Don't** používej tučné písmo na něco, co není výběr nebo akce. Jediná výjimka: jména skupin v Nápadech na telefonu.
- **Don't** používej kroužek k jinému účelu než ke stavu dárku.
- **Don't** schovávej hlavní funkce do nabídky „Více“.
