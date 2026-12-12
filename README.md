# Stadens vatten – vatten, avlopp och återvinning

Vatten, avlopp och återvinning som tekniska system: vattnets väg från sjö till kran och tillbaka via reningsverket, vad som händer med glas, papper och matavfall, och hur systemen förändrats från brunn och utedass till dagens sortering. 15 frågor i tre nivåer med förinspelad röst.

![Stadens vatten – vatten, avlopp och återvinning](public/kort.png)

**Spela:** https://stadensvatten.skolappar.org · **På Skolappar:** [skolappar.org/app/stadensvatten](https://www.skolappar.org/app/stadensvatten) · öppen källkod (MIT)

## Om appen

Stadens vatten är en frågespelapp för teknik åk 4–6 om de tekniska system som finns i en stad: vatten och avlopp, och återvinning.

Nivå 1, Vattnets väg: vattnet hämtas från en sjö eller från grundvattnet, renas i vattenverket och pumpas upp i vattentornet som håller trycket så att det når kranarna högt upp i husen. Det som spolas ner går genom avloppsröret till reningsverket, där smuts och bakterier tas bort innan vattnet släpps ut igen. Eleverna får också veta varför blöjor, våtservetter och matrester inte hör i toaletten.

Nivå 2, Återvinning: glas smälts om till nytt glas, papper blir nytt papper, matavfall rötas till biogas och näring, och farligt avfall som batterier, färg och mediciner lämnas på miljöstation. Varje svar förklaras med vad som händer med materialet.

Nivå 3, Förr och nu: hur man hämtade vatten i brunnen, vad utedasset var, varför städerna byggde ut vatten och avlopp när smutsigt vatten spred sjukdomar, vad man gjorde med sopor förr, och varför vi sorterar mer i dag. Det tränar kunskapskravets del om hur systemen förändrats över tid och varför.

Varje fråga har tre svarskort och läses upp med förinspelad röst (omni). Ett fel svar ger en ledtråd och en ny chans; efter två försök lyser rätt svar. Stjärnor per nivå, ingen timer och inga liv. All text står också skriven, så appen fungerar med ljudet avstängt. Inga konton, ingen reklam och inga länkar ut. Fakta bygger på Svenskt Vatten, Naturvårdsverket och Avfall Sverige.

## Läroplanen

Stadens vatten följer Lgr22 och tränar det här centrala innehållet:

- **Teknik, åk 4–6 – Teknik, människa, samhälle och miljö:** Några tekniska system och hur de påverkar människa och miljö, till exempel vatten- och avloppssystem och system för återvinning. Hur systemen har förändrats över tid och några orsaker till detta. (TK.4-6.1.1)

## Om Skolappar

Stadens vatten är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Stadens vatten körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

Det finns också en `Dockerfile` för att köra appen i en container.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
