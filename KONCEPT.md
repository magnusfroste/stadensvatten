# Stadens vatten — koncept

**Mål (en sak):** att eleven kan beskriva vatten- och avloppssystemet och återvinningssystemet, hur de
påverkar människa och miljö, och hur de förändrats över tid. Lgr22 TK.4-6.1.1.

**Målgrupp:** teknik åk 4–6 (9–12 år). Läskunnig, men texten hålls kort och varje fråga läses upp.

**Kärnmekanik (touch först):** en fråga i taget, tre svarskort i full bredd, ett tryck. Fel svar ger en
ledtråd och ny chans; efter två försök lyser rätt svar. Ingen timer, inga liv.

**Session:** 15 uppgifter i tre nivåer om fem — Vattnets väg, Återvinning, Förr och nu. Cirka 5 minuter.

**Belöning barnet kan berätta om:** stjärnor per nivå och en avslutande rad om hela resan: sjö →
vattenverk → vattentorn → kran → avlopp → reningsverk → sjö igen, plus att glas, papper och matavfall
blir nya saker.

**Vad barnet lär:** vattenverkets rening, vattentornets tryck, avloppets väg och reningsverkets roll;
att glas smälts om, att papper blir nytt papper, att matavfall rötas till biogas och näring, var farligt
avfall lämnas; samt brunnen, utedasset och soptippen förr och varför städerna byggde ut vatten och avlopp.

**Lgr22:** TK.4-6.1.1 (Teknik, människa, samhälle och miljö).

**Varför iPad:** allt ryms på en skärm, inga scroll, 44 px+ träffytor, förinspelad röst (omni) och all
text även skriven så att appen fungerar med ljudet avstängt, canvas-bilder ritade i kod.

**Testplan:** scrollHeight-innerHeight = 0 och scrollWidth-innerWidth = 0 vid 1024×768, 768×1024,
390×844 och 1440×900; en hel runda spelad med touch-events; varje fråga har exakt tre unika svar och
rätt svar först i facit; `verify.cjs` 0 fel; ingen `speechSynthesis`; mp3 för alla 54 repliker.
