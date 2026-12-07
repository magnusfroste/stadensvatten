/* Stadens vatten – data och ALL text appen säger, inklusive ihopsatta meningar.
   mp3.py läser filen med node och plockar ut exakt samma strängar som appen
   talar, så varje mening får en mp3-fil. Lgr22 TK.4-6.1.1. */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;

  var nivaer = [
    {
      namn: 'Vattnets väg',
      scen: 'vatten',
      intro: 'Nivå 1. Vattnets väg. Vattnet i kranen har rest genom staden. Vilket svar stämmer?',
      fel1: 'Inte riktigt. Tänk på att vattnet renas innan det kommer till kranen, och att det som spolas ner går tillbaka till reningsverket.',
      uppgifter: [
        { q: 'Vart kommer vattnet i kranen ifrån?',
          svar: ['Från ett vattenverk som renar vatten från en sjö eller från marken', 'Direkt från havet utan att renas', 'Från avloppsröret i källaren'], ratt: 0,
          bra: 'Rätt! Vattenverket tar vatten från en sjö eller från grundvattnet, renar det och skickar ut det i rören under gatan. Först då kommer det ur kranen.',
          fel2: 'Vattnet kommer från ett vattenverk, som renar vatten från en sjö eller från marken.' },
        { q: 'Varför finns det ett högt vattentorn i staden?',
          svar: ['Det håller trycket så att vattnet når upp i husen', 'Det värmer vattnet på vintern', 'Det samlar upp regnvatten till alla gator'], ratt: 0,
          bra: 'Rätt! Vattnet pumpas upp i tornet och trycket från höjden gör att det orkar fram till kranar högt upp i husen, även när pumpen står stilla.',
          fel2: 'Tornet håller trycket. Vattnet ligger högt och trycker på så att det når upp i husen.' },
        { q: 'Vart tar vattnet vägen när du spolar i toaletten?',
          svar: ['Genom avloppsröret till ett reningsverk', 'Rakt ut i närmaste sjö utan rening', 'Tillbaka upp i vattentornet'], ratt: 0,
          bra: 'Rätt! Avloppsvattnet rinner i rör till stadens reningsverk. Där tas smuts och bakterier bort innan vattnet släpps ut i en sjö eller ett vattendrag.',
          fel2: 'Det går genom avloppsröret till reningsverket, som tar bort smuts och bakterier.' },
        { q: 'Vad gör reningsverket med avloppsvattnet?',
          svar: ['Tar bort smuts och bakterier innan vattnet släpps ut', 'Färgar vattnet blått så att man ser att det är rent', 'Kokar allt vatten till dricksvatten igen'], ratt: 0,
          bra: 'Rätt! Reningsverket silar, låter partiklar sjunka och använder bakterier som äter rester. Vattnet som lämnar verket är mycket renare än det som kom in.',
          fel2: 'Verket tar bort smuts och bakterier, och först då släpps vattnet ut i naturen.' },
        { q: 'Varför ska man inte spola ner blöjor, våtservetter och matrester i toaletten?',
          svar: ['Det kan täppa igen rören och störa reningen', 'Det gör vattnet för varmt', 'Det gör att toaletten spolar långsammare för alltid'], ratt: 0,
          bra: 'Rätt! Rören är byggda för vatten, papper och det som kroppen lämnar. Annat fastnar, täpper igen och kan behöva grävas upp. Resten hör i soporna eller i matavfallet.',
          fel2: 'Det som inte hör hemma i toaletten täpper igen rören. Blöjor och matrester hör i soporna.' }
      ]
    },
    {
      namn: 'Återvinning',
      scen: 'atervinning',
      intro: 'Nivå 2. Återvinning. Sakerna vi lämnar kan bli nya saker. Vilket svar stämmer?',
      fel1: 'Inte riktigt. Tänk på att materialet kan smältas om eller rötas, och att farligt avfall aldrig hör i soppåsen.',
      uppgifter: [
        { q: 'Vad händer med glasflaskan du lämnar till återvinning?',
          svar: ['Glasket smälts och blir nytt glas', 'Den läggs på tipp och blir jord efter ett år', 'Den blir mat till djuren på bondgården'], ratt: 0,
          bra: 'Rätt! Glasket krossas och smälts om i ugnen och blir nya burkar och flaskor. Det går att göra om och om igen utan att glaset blir sämre.',
          fel2: 'Glaset smälts om och blir nytt glas. Det kan återvinnas hur många gånger som helst.' },
        { q: 'Vad gör man med matavfallet som sorteras?',
          svar: ['Det rötas och blir biogas och näring till åkern', 'Det läggs i en sjö för att bli fiskmat', 'Det eldas upp utan att någon använder energin'], ratt: 0,
          bra: 'Rätt! I en rötkammare bryter bakterier ner matresterna utan syre. Då bildas biogas som kan bli bränsle och el, och resten blir näring som bönderna använder.',
          fel2: 'Matavfallet rötas till biogas och näring. Ingenting behöver gå förlorat.' },
        { q: 'Varför sorterar vi papper för sig?',
          svar: ['Papperet blir nytt papper, och då behöver färre träd fällas', 'Papper måste ligga i frysen för att inte mögla', 'Papper får bara slängas på soptippen'], ratt: 0,
          bra: 'Rätt! Papperet löses upp till massa och pressas till nytt papper. Varje gång vi återvinner papper sparas träd, vatten och energi.',
          fel2: 'Papper blir nytt papper. Då behöver vi fälla färre träd.' },
        { q: 'Var ska gamla batterier, färgburkar och mediciner lämnas?',
          svar: ['På en miljöstation eller i butikens farliga avfall', 'I soppåsen tillsammans med matresterna', 'I toaletten så att de spolas bort'], ratt: 0,
          bra: 'Rätt! Farligt avfall innehåller ämnen som skadar mark, vatten och människor. Det lämnas på en miljöstation, och batterier kan lämnas i butiken.',
          fel2: 'Farligt avfall lämnas på en miljöstation. Det får aldrig hamna i soppåsen eller i toaletten.' },
        { q: 'Vad menas med att återvinna?',
          svar: ['Att materialet används igen till nya saker', 'Att man gräver ner soporna så att de försvinner', 'Att man köper nya saker i stället för gamla'], ratt: 0,
          bra: 'Rätt! Återvinning betyder att materialet tas till vara och blir till nya produkter, i stället för att grävas ner eller brännas.',
          fel2: 'Att återvinna är att materialet blir nya saker igen.' }
      ]
    },
    {
      namn: 'Förr och nu',
      scen: 'tid',
      intro: 'Nivå 3. Förr och nu. Vatten, avlopp och sopor har inte alltid fungerat som i dag. Vilket svar stämmer?',
      fel1: 'Inte riktigt. Tänk på hur det var för hundra år sedan, och varför städerna byggde ut vatten och avlopp.',
      uppgifter: [
        { q: 'Hur fick man vatten förr i tiden, innan det fanns vattenledningar i husen?',
          svar: ['Man hämtade vatten i en brunn eller i ett vattendrag', 'Man köpte vatten på flaska i affären', 'Man tog vatten ur kylskåpet'], ratt: 0,
          bra: 'Rätt! Vattnet bars hem från en brunn på gården eller från en pump på gatan. Det var tungt arbete, och vattnet var inte alltid rent.',
          fel2: 'Man hämtade vatten i en brunn eller i ett vattendrag och bar hem det.' },
        { q: 'Vad fanns i stället för toalett inomhus förr i tiden?',
          svar: ['Ett utedass som tömdes med jämna mellanrum', 'En tunna som man spolade i toaletten med', 'Ingenting – man gick alltid ut i skogen'], ratt: 0,
          bra: 'Rätt! Utedasset stod på gården. Under det fanns en tunna som tömdes, och det luktade och drog till sig flugor. I städerna kunde avfallet hamna i rännstenen.',
          fel2: 'Det fanns ett utedass på gården, och tunnan under det tömdes då och då.' },
        { q: 'Varför byggde städerna ut vatten och avlopp för ungefär hundra år sedan?',
          svar: ['Smutsigt vatten spred sjukdomar, och rören räddade liv', 'Man ville att gatorna skulle se finare ut på vykort', 'Vattnet behövdes för att driva bilarna'], ratt: 0,
          bra: 'Rätt! Kolera och tyfus spreds genom vatten som blandades med avlopp. När rent vatten kom i rör och avloppet försvann under jorden blev människor mycket friskare.',
          fel2: 'Sjukdomar spreds genom smutsigt vatten. Därför byggdes vattenledningar och avlopp.' },
        { q: 'Vad gjorde man med sopor förr, innan återvinningen fanns?',
          svar: ['Man grävde ner dem eller brände dem på en öppen tipp', 'Man skickade dem till rymden', 'Man komposterade allt i källaren'], ratt: 0,
          bra: 'Rätt! Soporna hamnade på en soptipp där de grävdes ner eller brann i öppen eld. Det gav dålig luft, dåligt vatten och skadedjur.',
          fel2: 'Soporna grävdes ner eller brann på en öppen tipp. Det skadade miljön.' },
        { q: 'Varför återvinner vi mer i dag än förr?',
          svar: ['Vi är fler människor som gör mer avfall, och vi vet att materialet tar slut', 'Därför att sopor har blivit dyra att titta på', 'Därför att återvinning gör att man aldrig behöver handla'], ratt: 0,
          bra: 'Rätt! Fler människor och mer förpackningar ger mycket mer avfall. Samtidigt vet vi att material och energi inte räcker för evigt, och att tippar skadar miljön. Därför sorterar vi.',
          fel2: 'Vi är fler som gör mer avfall, och vi vet att materialen tar slut. Därför sorterar vi.' }
      ]
    }
  ];

  var FRASER = {
    start: 'Stadens vatten. Vatten, avlopp och återvinning är tekniska system som vi använder varje dag. Läs frågan och tryck på svaret som stämmer. Du får en ledtråd om du väljer fel.',
    klarniva: 'Snyggt! Nu går vi vidare till nästa nivå.',
    klar: 'Alla nivåer är klara! Nu vet du hur vattnet kommer till kranen, vart det tar vägen och vad som händer med det vi lämnar till återvinning.'
  };

  G.LF = { nivaer: nivaer, FRASER: FRASER, ANTAL: 15 };
})();
