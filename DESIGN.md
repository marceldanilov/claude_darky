---
name: Dárky
description: Osobní evidence dárků v duchu českého funkcionalistického katalogu
colors:
  paper: "#ffffff"
  soft: "#f1f3f8"
  ink: "#121212"
  muted: "#52555e"
  hair: "#c4c7d0"
  rule: "#e4e6ec"
  field: "#767a86"
  cobalt: "#1d3fb0"
  cobalt-line: "#6a82d4"
  action-dark: "#3a5bd9"
  sun: "#ffc414"
  fire: "#c93612"
  fire-ink: "#b82f0d"
typography:
  numeral:
    fontFamily: "Century Gothic, Futura, URW Gothic, Avant Garde, Segoe UI, sans-serif"
    fontSize: "4rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Century Gothic, Futura, URW Gothic, Avant Garde, Segoe UI, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  heading:
    fontFamily: "Century Gothic, Futura, URW Gothic, Avant Garde, Segoe UI, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
  body:
    fontFamily: "Century Gothic, Futura, URW Gothic, Avant Garde, Segoe UI, sans-serif"
    fontSize: "1rem"
    lineHeight: 1.5
  small:
    fontFamily: "Century Gothic, Futura, URW Gothic, Avant Garde, Segoe UI, sans-serif"
    fontSize: "0.875rem"
rounded:
  input: "6px"
  panel: "10px"
  dialog: "18px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "14px"
  lg: "26px"
components:
  button-primary:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "8px 22px"
    height: "44px"
  nav-item-active:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.ink}"
  countdown-disc:
    backgroundColor: "{colors.fire}"
    textColor: "{colors.paper}"
    size: "148px"
---

# Design System: Dárky

## Overview

**Creative North Star: „Sutnarův katalog“**

Informace jsou uspořádané jako v dobře navrženém katalogu: velká čísla, šipky a kruhy jako značky, černé linky pod nadpisy sekcí a plné barevné plochy, které vždy něco znamenají. Klid má přednost: na obrazovce je jedna plná akce, ostatní jsou textové, a málo používané věci jsou sbalené pod srozumitelným názvem.

- Kobaltový navigační pruh, bílá pracovní plocha.
- Jeden velký údaj na obrazovku: počet dní do události.
- Řádky místo karet.

## Colors

- **Kobalt** (`cobalt`): navigace, hlavní akce, stav Koupeno. V tmavém motivu mají tlačítka a vybraný stav světlejší `action-dark`, aby nesplývaly s pozadím.
- **Slunce** (`sun`): pouze aktivní položka navigace, tlačítka v hlášce a výběr textu.
- **Rumělka** (`fire`, `fire-ink`): to, co hoří: odpočet do 30 dní, stav K nákupu, chyby a mazání.
- **Neutrály:** `paper`, `soft`, `ink`, `muted`, `hair`, `field`.

Tmavý motiv je volitelný a odvozený přes `light-dark()`; výchozí je světlý.

**Pravidlo jediné žluté.** Žlutá nikdy není dekorace; říká „tady jsi“.

## Typography

Geometrický grotesk Century Gothic ze systému, bez stahovaných písem. Mimo Windows nastupuje Futura nebo URW Gothic. Číslice jsou tabulkové.

Čtyři velikosti textu (`--t-title`, `--t-head`, `--t-body`, `--t-small`) a jedna číslice v kruhu (`--t-num`). Žádné mezistupně.

**Pravidlo tučného písma.** Tučné je jen: nadpis stránky a sekce, název dárku nebo nápadu, hlavní plné tlačítko, číslo v kruhu, vybraná položka a chybová hláška. Všechno ostatní je obyčejné; význam nese barva a místo. Bez verzálek a nadtitulků.

## Layout

Dva sloupce: navigace 300 px (250 px pod 1080 px) a obsah na celou zbývající šířku, na všech stránkách stejně. V navigaci je nahoře název a hledání, obojí zůstává na očích i při dlouhém seznamu událostí. Mezi bloky je velká mezera (44–48 px), uvnitř malá; navigaci dělí mezery, ne linky. Pod 760 px se navigace mění na horní pruh (název s hledáním a vodorovné události) a spodní lištu (Dárky a tři stránky). Seznam dárků je mřížka se sloupci značka, název (pod ním osoba a poznámka), cena, odkaz, akce. Nápady mají pevné sloupce cena, Zařadit jako dárek, odkaz a koš; chybějící odkaz nebo cena nic neposune. Pod 1200 px se nápad skládá do dvou řádků, na mobilu do tří.

## Elevation & Depth

Plocha je plochá. Hloubku mají jen dialog (tmavé pozadí) a hláška (jeden měkký stín).

## Shapes

Kruh (odpočet, ikonová tlačítka), kapsle (tlačítka, hledání), mírně zaoblená pole (6 px), plochy 10 px, dialog a hláška 18 px. Sekci otevírá černá linka 3 px; řádky dělí jen světlá linka `rule`.

## Components

- **Nový nápad:** plné tlačítko na stránce Nápady, klávesa I odkudkoli; otevře stejný dialog jako úprava, Enter uloží.
- **Hledání:** průsvitná kapsle na kobaltu pod názvem appky.
- **Zvýraznění řádku:** na širokém okně s myší se řádek pod kurzorem jemně podbarví.
- **Proběhlá událost:** v záhlaví je plná akce „Hotovo, smazat událost“; potvrzení vypíše nepředané dárky.
- **Odpočet:** kruh 148 px (na mobilu 84 px); rumělkový do 30 dní, inkoustový u vzdálenějších, kobaltový, když je vše koupené, šedý po termínu.
- **Značky stavů:** šipka (K nákupu), plný kruh (Koupeno), kruh s fajfkou (Předáno); tvar se liší i bez barvy.
- **Řádek dárku:** název je tlačítko pro úpravu, vpravo jedna textová akce dalšího stavu. Při změně se značka „otiskne“ a řádek přejede do další sekce.
- **Dialog s rozepsanými změnami:** zavření i Esc se nejdřív zeptá; dotaz nahradí tlačítka.
- **Spodní stránky v pruhu:** přilepené dole, i když je událostí hodně.
- **Hláška:** inkoustová kapsle se žlutými tlačítky; každá změna jde vrátit.

## Do's and Don'ts

### Do:
- **Do** dávej každé barevné ploše význam.
- **Do** nech viditelné popisky u všech polí; v seznamech na širokém okně stačí jednou nad sloupcem.
- **Don't** dávej každému řádku orámované tlačítko.
- **Do** potvrzuj zahození rozepsaných změn a mazání, které bere i další data.

### Don't:
- **Don't** přidávej karty s ikonou a nadpisem jako stavební prvek stránky.
- **Don't** schovávej hlavní funkce do nabídky „Více“.
- **Don't** přidávej další hlášky a ukazatele na úvodní obrazovku.
