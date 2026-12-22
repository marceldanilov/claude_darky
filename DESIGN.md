---
name: Dárky
description: Osobní evidence dárků v duchu českého funkcionalistického katalogu
colors:
  paper: "#ffffff"
  soft: "#f5f1f2"
  ink: "#121212"
  muted: "#5c5256"
  hair: "#cdc4c7"
  rule: "#ebe4e6"
  field: "#827579"
  wine: "#6e1e3a"
  wine-line: "#a8677d"
  action-dark: "#a8385c"
  sun: "#f3d9a4"
  fire: "#c2440c"
  fire-ink: "#a83a08"
  canvas: "#6e1e3a"
  rail: "#54152c"
  tag-alt: "#fbefd8"
  on-sun: "#2a0c16"
  tag-ink: "#23101a"
typography:
  numeral:
    fontFamily: "Bahnschrift, Segoe UI, system-ui, -apple-system, Helvetica Neue, sans-serif"
    fontSize: "4rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bahnschrift, Segoe UI, system-ui, -apple-system, Helvetica Neue, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  heading:
    fontFamily: "Bahnschrift, Segoe UI, system-ui, -apple-system, Helvetica Neue, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
  body:
    fontFamily: "Segoe UI, system-ui, -apple-system, Helvetica Neue, sans-serif"
    fontSize: "1rem"
    lineHeight: 1.5
  small:
    fontFamily: "Segoe UI, system-ui, -apple-system, Helvetica Neue, sans-serif"
    fontSize: "0.875rem"
rounded:
  input: "6px"
  panel: "10px"
  dialog: "18px"
  tag: "14px"
  sheet: "20px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "14px"
  lg: "26px"
components:
  button-primary:
    backgroundColor: "{colors.wine}"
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

- Vínový navigační pruh, bílá pracovní plocha.
- Jeden velký údaj na obrazovku: počet dní do události.
- Řádky místo karet.

## Colors

- **Vínová** (`wine`): navigace, hlavní akce, stav Koupeno. V tmavém motivu mají tlačítka a vybraný stav světlejší `action-dark`, aby nesplývaly s pozadím.
- **Slunce** (`sun`): pouze aktivní položka navigace, tlačítka v hlášce a výběr textu.
- **Rumělka** (`fire`, `fire-ink`): to, co hoří: odpočet do 30 dní, stav K nákupu, chyby a mazání.
- **Neutrály:** `paper`, `soft`, `ink`, `muted`, `hair`, `field`.

Tmavý motiv je volitelný a odvozený přes `light-dark()`; výchozí je světlý.

**Pravidlo jediné žluté.** Žlutá nikdy není dekorace; říká „tady jsi“.

## Typography

Dvě systémová písma, bez stahovaných souborů: nadpisy, název appky a číslice v kruhu a v navigaci jsou Bahnschrift (technické, užší), běžný text a ovládání Segoe UI. Mimo Windows nastupuje systémové písmo zařízení. Číslice jsou tabulkové.

Čtyři velikosti textu (`--t-title`, `--t-head`, `--t-body`, `--t-small`) a jedna číslice v kruhu (`--t-num`). Žádné mezistupně. Na telefonu jsou stupně menší: 24, 17, 15 a 13 px; text v polích zůstává 16 px, jinak iPhone při psaní přiblíží stránku. Pod 13 px se nejde.

**Pravidlo tučného písma.** Tučné je jen: nadpis stránky a sekce, název dárku nebo nápadu, hlavní plné tlačítko, číslo v kruhu, vybraná položka a chybová hláška. Všechno ostatní je obyčejné; význam nese barva a místo. Bez verzálek a nadtitulků.

## Layout

Dva sloupce: navigace 300 px (250 px pod 1080 px) a obsah na celou zbývající šířku, na všech stránkách stejně. V navigaci je nahoře název a hledání, obojí zůstává na očích i při dlouhém seznamu událostí. Mezi bloky je velká mezera (44–48 px), uvnitř malá; navigaci dělí mezery, ne linky. Pod 760 px se navigace mění na horní pruh (název s hledáním a vodorovné události) a spodní lištu (Dárky, Nápady, Lidé, Záloha; upomínka zálohy je žlutá tečka). Dole uprostřed nad lištou je kulaté tlačítko „+“ na dosah palce: u událostí přidá dárek, na stránce Nápady nápad. Dialogy se vysouvají zdola přes celou šířku a jejich tlačítka zůstávají přilepená dole; hláška je nad tlačítkem „+“. Seznam dárků je mřížka se sloupci značka, název (pod ním osoba a poznámka), cena, odkaz, akce. Název dárku má nejvýš 40rem, cena a akce stojí hned za ním, takže oko na širokém monitoru neputuje; čára řádku a podbarvení pod myší jdou přes celou šířku. Nápady mají pevné sloupce cena, Zařadit jako dárek, odkaz a koš; chybějící odkaz nebo cena nic neposune. Pod 1200 px se nápad skládá do dvou řádků.

## Elevation & Depth

Plocha je plochá. Hloubku mají jen dialog (tmavé pozadí) a hláška (jeden měkký stín).

## Shapes

Kruh (odpočet, ikonová tlačítka), kapsle (tlačítka, hledání), mírně zaoblená pole (6 px), plochy 10 px, dialog a hláška 18 px. Sekci otevírá černá linka 3 px; řádky dělí jen světlá linka `rule`.

## Components

- **Nový nápad:** plné tlačítko na stránce Nápady, klávesa I odkudkoli; otevře stejný dialog jako úprava, Enter uloží.
- **Hledání:** průsvitná kapsle na vínové pod názvem appky.
- **Nápad z fotky:** obrysové tlačítko „Z fotky“ vedle „Nový nápad“; dialog ve dvou krocích: „Zkopírovat a otevřít claude.ai“, pak „Vložit ze schránky“ (nebo pole). Plné je vždy jen jedno tlačítko. Rozdělaný krok přežije 30 minut i obnovení stránky. Po načtení se otevře dialog nápadu předvyplněný k potvrzení.
- **Synchronizace:** na stránce Záloha a kurzy formulář s tokenem GitHubu a heslem k šifrování a sbalený návod; po propojení tlačítko „Synchronizovat teď“, tiché „Odpojit toto zařízení“ a čas poslední synchronizace. Chyby (neplatný token, špatné heslo, offline) jsou česky pod tím.
- **Dárky po lidech:** nahoře lidé, kterým zbývá koupit, pak ti, kterým zbývá předat; hotoví jsou sbalení v „Hotovo“. Záhlaví shrne „Zbývá koupit 2, předat 1.“
- **Telefon:** „+“ je jediné hlavní tlačítko (plná tlačítka v záhlaví se skryjí) a při rolování dolů uhne. Pruh událostí je jen na Dárkách, každá událost má dva řádky (název, stav) a vybraná se do pruhu sama posune celá; za nejbližší jdou ty, kde zbývá koupit. Akce dárku stojí vedle názvu (do 360 px pod cenou) a klepnutí kamkoli jinam na visačku otevře úpravu. „Nový nápad“ v záhlaví na telefonu není. V Lidé a události je událost řádek s „Upravit“, který se rozbalí. Na šířku (výška do 480 px) je lišta v jednom řádku a spodní pruh nízký.
- **Každý rok:** událost se zaškrtnutím „Každý rok“ se po termínu sama posune, když je vše předané; jinak má v záhlaví „Posunout na rok …“.
- **Historie:** předané dárky z posunutých a smazaných proběhlých událostí zůstávají u osoby („Dostali dřív“ v Lidé a události, řádek „Dřív: …“ u jmen a v dialogu dárku).
- **Prošlá událost:** kruh má inkoustový obrys, ne šedou výplň. „Zrušit předání“ je drobný tlumený odkaz.
- **Visačky:** obsah leží na vínovém podkladu (`canvas`), pruh je tmavší. Dárky a nápady jsou papírové visačky (seříznuté rohy, bez dírky, ať se neplete se stavem; střídavě bílá a krémová), stránky nastavení jsou archy. Hlavní akce na vínové je krémová.
- **Oslava:** proužek „x z y koupeno“, razítko PŘEDÁNO, konfety po posunu stavu vpřed (větší, když je u události vše koupené). Omezený pohyb animace vypíná.
- **Aplikace:** appka má manifest a service worker, takže jde nainstalovat na plochu a otevře se i bez signálu (vždy se zkusí síť, při výpadku uložená kopie). Ikona: vínový čtverec, rumělkový kruh a bílé „D“ (`icons/`). Na Androidu je v nabídce Sdílet: sdílený odkaz otevře nový nápad s vyplněným názvem a odkazem. Na stránce Záloha a kurzy je blok Aplikace jen s tlačítkem Nainstalovat, a jen když ho prohlížeč nabídne.
- **Bez vysvětlivek:** appka nepíše návody ani popisy funkcí. Text zůstává jen pro stav, chybu a potvrzení mazání.
- **Kurzy měn:** obrysové tlačítko „Stáhnout aktuální kurzy“ a zaškrtávací pole pro automatické stažení jednou denně; pod nimi datum posledních kurzů. Ruční úprava kurzu zůstává.
- **Zvýraznění řádku:** na širokém okně s myší se řádek pod kurzorem jemně podbarví.
- **Proběhlá událost:** v záhlaví je vedle plné akce „Přidat dárek“ obrysové „Hotovo, smazat událost“. Smazání události je vždy stejné (i na stránce Lidé a události): smaže se s dárky, potvrzení vypíše nepředané, jde vrátit. U budoucí události je vedle „Přidat dárek“ tichý „Nový nápad“.
- **Odpočet:** kruh 148 px (na mobilu 68 px); rumělkový do 30 dní, inkoustový u vzdálenějších, vínový, když je vše koupené, šedý po termínu.
- **Značky stavů:** šipka (K nákupu), plný kruh (Koupeno), kruh s fajfkou (Předáno); tvar se liší i bez barvy.
- **Řádek dárku:** název je tlačítko pro úpravu, vpravo jedna textová akce dalšího stavu. Při změně se značka „otiskne“ a řádek přejede na nové místo.
- **Dělení události:** má-li dárky pro víc lidí, je sekce za každou osobu (jméno a kolik zbývá koupit a předat), uvnitř nekoupené, koupené a předané. Pro jednoho člověka zůstávají sekce podle stavu.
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
