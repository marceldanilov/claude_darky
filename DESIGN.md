---
name: Dárky
description: Osobní evidence dárků na jedné čisté vínové ploše
colors:
  paper: "#6e1e3a"
  paper-dark: "#1c0a11"
  soft: "#83324e"
  soft-dark: "#34141f"
  ink: "#ffffff"
  ink-dark: "#f7eef1"
  muted: "#ecd2da"
  muted-dark: "#cdb0ba"
  field: "#d3a3b3"
  field-dark: "#94707d"
  sun: "#f3d9a4"
  on-sun: "#2a0c16"
  alarm: "#ffc2a3"
  toast-dark: "#4a2030"
  scrim: "rgb(20 4 10 / .72)"
typography:
  title:
    fontFamily: "Segoe UI, system-ui, -apple-system, Helvetica Neue, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  heading:
    fontFamily: "Segoe UI, system-ui, -apple-system, Helvetica Neue, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
  body:
    fontFamily: "Segoe UI, system-ui, -apple-system, Helvetica Neue, sans-serif"
    fontSize: "1rem"
    lineHeight: 1.5
  small:
    fontFamily: "Segoe UI, system-ui, -apple-system, Helvetica Neue, sans-serif"
    fontSize: "0.875rem"
rounded:
  control: "4px"
  panel: "8px"
  dialog: "12px"
components:
  button-text:
    textColor: "{colors.sun}"
    height: "44px"
  button-confirm:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.on-sun}"
    rounded: "{rounded.control}"
    padding: "8px 22px"
    height: "44px"
---

# Design System: Dárky

## Overview

**Creative North Star: „Čistá vínová“**

Celá appka je jedna vínová plocha s textem. Žádné karty, dělicí linky, stíny ani ozdoby; pořádek drží jen mezery, zarovnání a tři barvy textu. Na první pohled je vidět událost, za kolik dní je a co ještě koupit.

## Colors

- **Vínová** (`paper`): celé pozadí včetně navigace a dialogů. V tmavém motivu téměř černá vínová.
- **Bílá** (`ink`): názvy a obsah. **Tlumená růžová** (`muted`): ceny, poznámky, data, popisky.
- **Žlutá** (`sun`): termín, vybraná položka, kroužky a všechno, na co se dá klepnout jako na akci. Jinde ne.
- **Meruňková** (`alarm`): chyby a mazání.
- `soft` je jen podklad potvrzení mazání přímo ve stránce.

Motivy se odvozují přes `light-dark()`; výchozí je světlejší vínová.

## Typography

Jedno systémové písmo, Segoe UI. Čtyři velikosti (`--t-title`, `--t-head`, `--t-body`, `--t-small`); na telefonu 26, 15, 15 a 13 px, text v polích 16 px, jinak iPhone při psaní přiblíží stránku. Nadpis stránky je tenký a velký, tučné (600) jsou jen nadpisy sekcí, vybraná položka a hlavní akce. Bez verzálek a nadtitulků.

## Layout

Na počítači vlevo navigace 300 px (250 px pod 1080 px) na stejné ploše, vpravo obsah. Název dárku má nejvýš 26rem, cena stojí hned za ním. Mezi sekcemi 36 px, řádky 48 px. Kroužky, nadpisy i text lícují na levé hraně.

Na telefonu (do 760 px, na šířku do výšky 480 px) je nahoře hledání a jeden řádek událostí, dole lišta s pěti místy: Dárky, Nápady, Lidé, Záloha a žluté Přidat (dárek, na stránce Nápady nápad; jinde místo zůstane prázdné, ať se lišta neposouvá). Obsah pod lištou mizí do ztracena.

## Elevation & Depth

Žádné stíny. Dialog odděluje jen ztmavené pozadí, hlášku tmavší plocha.

## Shapes

Kruh má jediný význam: stav dárku. Pole mají jen spodní linku. Zaoblení 4 px ovládání, 8 px hláška a potvrzení, 12 px dialog.

## Components

- **Kroužek:** stav i tlačítko. Prázdný = koupit, plný = koupeno, s fajfkou = předáno. Klepnutí posune dárek dál, u předaného vrátí na koupeno; popis je v bublině a pro čtečku. Kresba 18 px, dotyková plocha 44 px.
- **Řádek dárku:** kroužek, název (pod ním osoba nebo poznámka), odkaz, cena. Klepnutí na název, na telefonu kamkoli mimo kroužek a odkaz, otevře úpravu. Předaný má tlumený název.
- **Hlavička události:** název, pod ním žlutě „za 2 dny“ („dnes“, po termínu tlumeně „proběhlo“) a datum.
- **Tlačítka:** žlutý text bez rámečku; plné žluté je jen hlavní tlačítko v dialogu.
- **Události v navigaci:** nejbližší první, pak ty, kde zbývá koupit. Na telefonu jen název a drobně stav tam, kde je co dělat; vybraná se do pruhu sama posune.
- **Dělení události:** má-li dárky pro víc lidí, je sekce za každou osobu (nejdřív komu zbývá koupit), hotoví jsou sbalení v „Hotovo“. Pro jednoho člověka jsou sekce podle stavu s počtem.
- **Nápady:** název, cena, „Zařadit jako dárek“, odkaz, koš; pod 1200 px ve dvou řádcích. Nový nápad i klávesou I.
- **Nápad z fotky:** dialog ve dvou krocích, plné je vždy jen jedno tlačítko. Rozdělaný krok přežije 30 minut i obnovení stránky.
- **Lidé a události:** na počítači upravitelné řádky se slabou linkou pod poli, na telefonu řádek s „Upravit“, který se rozbalí.
- **Proběhlá událost:** „Hotovo, smazat událost“ smaže událost i s dárky; potvrzení vypíše nepředané a smazání jde vrátit.
- **Hláška:** tmavá plocha s „Vrátit zpět“; každá změna jde vrátit.
- **Pohyb:** kroužek se vyplní a řádek přejede na nové místo. Omezený pohyb obojí vypíná.
- **Synchronizace:** na stránce Záloha a kurzy jedno pole Heslo; při zakládání na prvním zařízení se ukáže i „Heslo znovu“. Po propojení tlačítko „Synchronizovat teď“, tiché „Odpojit toto zařízení“ a čas poslední synchronizace. Chyby (krátké nebo špatné heslo, offline) jsou česky pod tím.
- **Každý rok:** událost se zaškrtnutím „Každý rok“ se po termínu sama posune, když je vše předané; jinak má v záhlaví „Posunout na rok …“.
- **Historie:** předané dárky z posunutých a smazaných proběhlých událostí zůstávají u osoby („Dostali dřív“ v Lidé a události, řádek „Dřív: …“ u jmen a v dialogu dárku).
- **Aplikace:** appka má manifest a service worker, takže jde nainstalovat na plochu a otevře se i bez signálu (vždy se zkusí síť, při výpadku uložená kopie). Ikona: vínový čtverec, rumělkový kruh a bílé „D“ (`icons/`). Na Androidu je v nabídce Sdílet: sdílený odkaz otevře nový nápad s vyplněným názvem a odkazem. Na stránce Záloha a kurzy je blok Aplikace jen s tlačítkem Nainstalovat, a jen když ho prohlížeč nabídne.
- **Bez vysvětlivek:** appka nepíše návody ani popisy funkcí. Text zůstává jen pro stav, chybu a potvrzení mazání.
- **Dialog s rozepsanými změnami:** zavření i Esc se nejdřív zeptá; dotaz nahradí tlačítka.

## Do's and Don'ts

### Do:
- **Do** odděluj mezerou, ne linkou nebo plochou.
- **Do** nech viditelné popisky u všech polí; v seznamech na širokém okně stačí jednou nad sloupcem.
- **Do** potvrzuj zahození rozepsaných změn a mazání, které bere i další data.

### Don't:
- **Don't** přidávej karty, stíny, ikony k textu ani ozdobné animace.
- **Don't** používej žlutou na něco, co není termín, výběr nebo akce.
- **Don't** používej kroužek k jinému účelu než ke stavu dárku.
- **Don't** schovávej hlavní funkce do nabídky „Více“.
