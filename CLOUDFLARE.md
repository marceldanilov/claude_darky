# Dárky na Cloudflare

- `public/` je web, `worker.js` server synchronizace, `wrangler.jsonc` nastavení.
- Soubory v kořeni (`darky.html`, `index.html`, `sw.js`…) jsou stará verze na GitHub Pages. Do dokončení přesunu se nemění.

## 1. Účet a nasazení

1. Založit účet na https://dash.cloudflare.com/sign-up.
2. Otevřít **Workers & Pages → Create application → GitHub** a povolit přístup jen k repozitáři `claude_darky`.
3. Vybrat repozitář a nastavit:
   - název: `darky` (musí být stejný jako v `wrangler.jsonc`)
   - větev: `main`
   - Build command: prázdné
   - Deploy command: `npx wrangler deploy`
4. **Save and Deploy**. Databáze se vytvoří sama. Adresa bude `https://darky.<vaše-jméno>.workers.dev`.
5. Hned potom udělat krok 2. Synchronizaci zakládá první zařízení, které zadá heslo.

Každý další push do `main` web nasadí znovu.

## 2. První zařízení

1. Na staré adrese: **Záloha a kurzy → Synchronizovat teď**, potom **Stáhnout zálohu**.
2. Na nové adrese: **Záloha a kurzy → Nahrát zálohu ze souboru**.
3. Tamtéž zadat nové heslo (aspoň 12 znaků) dvakrát a **Propojit**. Heslo si uložit do správce hesel.

## 3. Ostatní zařízení

1. Na staré adrese dát **Synchronizovat teď**, dřív než se na prvním zařízení stáhne záloha. Změny, které zůstaly jen tady, by se jinak nepřenesly.
2. Otevřít novou adresu, zadat stejné heslo a **Propojit**. Zálohu už nenahrávat.
3. Starou nainstalovanou appku odebrat a nainstalovat novou.

## 4. Úklid, až vše funguje

1. Stará adresa se změní na přesměrování a soubory v kořeni se odstraní. Upraví se i `PRODUCT.md` a `DESIGN.md`.
2. Na GitHubu smazat Gist „Dárky – šifrovaná synchronizace“ a token „Darky“.

## Když se něco pokazí

- **Zapomenuté heslo:** data zůstávají v zařízeních. V administraci u databáze spustit v konzoli `DELETE FROM vault;`, na všech zařízeních dát **Odpojit toto zařízení** a založit synchronizaci s novým heslem.
- **Starší verze dat:** nejjednodušší je nahrát zálohu. Databázi jde vrátit až o 7 dní, ale jen příkazem `wrangler d1 time-travel restore`.
