const QUESTIONS = [
  {
    "id": 1,
    "type": "choice",
    "stem": "Mi az enum (felsorolási típus) C#-ban a tananyag leírása szerint?",
    "options": [
      "Egy referencia típusú adatszerkezet, amely dinamikusan bővíthető objektumokat tárol a memóriában.",
      "Egy saját, érték típusú adattípus, amely előre meghatározott, névvel ellátott konstansokat tartalmaz.",
      "Egy speciális interfész, amely metódusok törzs nélküli deklarációit fogja össze egy közös név alatt.",
      "Egy absztrakt osztály, amelyből kizárólag egyetlen statikus példány hozható létre.",
      "Egy olyan kollekció típus, amely kulcs-érték párokat tárol futási időben a memóriában.",
      "Egy mutató típus, amely közvetlen memóriacímeket rendel a megadott szöveges konstansokhoz."
    ],
    "answer": [
      1
    ],
    "explanation": "Az enum saját, érték típusú adattípus, amely előre meghatározott konstansokat tartalmaz"
  },
  {
    "id": 2,
    "type": "choice",
    "stem": "Állítás: Ha egy osztályban egyetlen példánykonstruktort sem definiálunk, a fordító automatikusan létrehoz egy paraméter nélküli konstruktort.",
    "options": [
      "IGAZ",
      "HAMIS"
    ],
    "answer": [
      0
    ],
    "explanation": "Ha nem definiálunk egyetlen konstruktort sem, a fordító létrehozza az alapértelmezett paraméter nélküli konstruktort"
  },
  {
    "id": 3,
    "type": "choice",
    "stem": "Tekintsd az alábbi kód részletet, amely az enum mögötti érték ellenőrzését végzi a setterben:\nif (!Enum.[A](typeof(Meghajtas), value))\n{\n    throw new ArgumentException(\"Érvénytelen meghajtási típus!\");\n}\nMelyik szó/metódus hiányzik az [A] helyről?",
    "options": [
      "IsDefined",
      "TryParse",
      "GetName",
      "Exist",
      "IsEnum",
      "Contains"
    ],
    "answer": [
      0
    ],
    "explanation": "Az Enum.IsDefined ellenőrzi az enum érték létezését"
  },
  {
    "id": 4,
    "type": "order",
    "stem": "Rendezd helyes végrehajtási sorrendbe egy gyermekosztály (Gepjarmu) példányosításakor lefutó lépéseket a kód szerint!",
    "options": [
      "A gyermekosztály konstruktorának törzsében lefut a saját mezők/tulajdonságok értékeinek beállítása.",
      "A new operátor meghívja a gyermekosztály konstruktorát.",
      "A base(...) kulcsszó átadja a vezérlést a szülőosztály (Jarmu) konstruktorának.",
      "Lefut a szülőosztály konstruktorában lévő validálás a tulajdonság-settereken keresztül."
    ],
    "answer": [
      1,
      2,
      3,
      0
    ],
    "explanation": "A new meghívja a gyerek konstruktort -> a base átadja a hívást a szülőnek -> lefut a szülő validációja -> lefut a gyerek konstruktor törzse"
  },
  {
    "id": 5,
    "type": "choice",
    "stem": "Alapértelmezetten milyen típusú értékek találhatók az enum elemei mögött a C#-ban, és hánytól kezdődik a számozásuk, ha nem adunk meg kezdőértéket?",
    "options": [
      "string típusú értékek, és 1-től kezdődik a számozás.",
      "byte típusú értékek, és 0-tól kezdődik a számozás.",
      "int típusú értékek, és 0-tól kezdődik a számozás.",
      "int típusú értékek, és 1-től kezdődik a számozás.",
      "long típusú értékek, és -1-től kezdődik a számozás.",
      "short típusú értékek, és 0-tól kezdődik a számozás."
    ],
    "answer": [
      2
    ],
    "explanation": "Az enum mögött alapértelmezetten int áll, és 0-tól kezdődik a számozás"
  },
  {
    "id": 6,
    "type": "choice",
    "stem": "Állítás: A gyermekosztály automatikusan örökli a szülőosztály konstruktorait, így azokat nem kell újra megírni vagy a base kulcsszóval hívni.",
    "options": [
      "IGAZ",
      "HAMIS"
    ],
    "answer": [
      1
    ],
    "explanation": "A konstruktorokat nem örököljük, a gyermekosztály saját konstruktort kap"
  },
  {
    "id": 7,
    "type": "choice",
    "stem": "Mi a szerepe a value kulcsszónak egy tulajdonság (property) set blokkjában?",
    "options": [
      "A tulajdonság elmentett, korábbi értékét jelenti a memóriában.",
      "A tulajdonságnak beállítani kívánt új értéket képviseli.",
      "A szülőosztály konstruktorának átadott első paramétert jelöli.",
      "Az enum típus mögött álló legmagasabb egész számot adja vissza.",
      "A kivételkezelés során elkapott objektum referenciáját tartalmazza.",
      "Az aktuális tömb vagy lista elemeinek darabszámát adja meg."
    ],
    "answer": [
      1
    ],
    "explanation": "A set blokkban a value kulcsszó a beállítani kívánt új értéket jelenti"
  },
  {
    "id": 8,
    "type": "choice",
    "stem": "Tekintsd a szülőosztály konstruktorát meghívó gyermekosztály konstruktor fejlécét:\npublic Gepjarmu(string nev, int maxSebesseg, Meghajtas meghajtas, int kerekekSzama)\n    : [A](nev, maxSebesseg, meghajtas)\n{\n    this.KerekekSzama = kerekekSzama;\n}\nMelyik kulcsszó hiányzik az [A] helyről?",
    "options": [
      "this",
      "parent",
      "base",
      "super",
      "root",
      "Jarmu"
    ],
    "answer": [
      2
    ],
    "explanation": "A base kulcsszóval hívható meg a szülőosztály konstruktora"
  },
  {
    "id": 9,
    "type": "choice",
    "stem": "Mit jelent a protected hozzáférési módosító C#-ban?",
    "options": [
      "A tag csak az adott projekten belül érhető el, leszármazott osztályokból nem.",
      "A tag a deklaráló osztályon kívül sehol másol nem érhető el.",
      "A tag a deklaráló osztályban és annak leszármazott osztályaiban érhető el.",
      "A tag bárhonnan korlátozás nélkül elérhető és módosítható a kód elindulása után.",
      "A tag csak a Main metódusból hívható meg közvetlenül a program elindításakor.",
      "A tag csak az adott forrásfájlon belül érhető el, más fájlokból teljesen rejtve marad."
    ],
    "answer": [
      2
    ],
    "explanation": "A protected tag a deklaráló osztályban és leszármazottaiban érhető el"
  },
  {
    "id": 10,
    "type": "order",
    "stem": "Rendezd sorrendbe az alábbi kódblokk sorait úgy, hogy egy érvényes try-catch kivételkezelő szerkezetet kapjunk, amely egy érvénytelen sebességbeállítást kezel!",
    "options": [
      "auto.MaxSebesseg = -100;",
      "Console.WriteLine($\"Hiba: {ex.Message}\");",
      "try {",
      "} // catch blokk vége",
      "catch (ArgumentOutOfRangeException ex) {",
      "} // try blokk vége"
    ],
    "answer": [
      2,
      0,
      5,
      4,
      1,
      3
    ],
    "explanation": "A try és a catch blokkot külön-külön le kell zárni."
  },
  {
    "id": 11,
    "type": "choice",
    "stem": "Állítás: Az enum használata önmagában is 100%-ban garantálja, hogy egy tulajdonságba nem kerülhet érvénytelen érték, mert explicit típuskonverzióval (pl. (Meghajtas)99) sem hozható létre a felsorolásban nem létező érték.",
    "options": [
      "IGAZ",
      "HAMIS"
    ],
    "answer": [
      1
    ],
    "explanation": "Explicit cast-tal (pl. (Meghajtas)99) érvénytelen érték is létrehozható, ezért kell validálni"
  },
  {
    "id": 12,
    "type": "choice",
    "stem": "Milyen feltétel esetén ad true értéket a string.IsNullOrWhiteSpace(value) metódus a validálás során?",
    "options": [
      "Ha a szöveg null, üres, vagy kizárólag whitespace karakterekből áll.",
      "Kizárólag abban az esetben, ha a szöveg referenciája null.",
      "Ha a szöveg hossza pontosan 3 karakterből áll.",
      "Ha a szöveg speciális karaktereket vagy számjegyes adatokat tartalmaz.",
      "Kizárólag akkor, ha a szöveg hossza pontosan 0 karakter.",
      "Ha a szöveg nem konvertálható érvényes enum konstanssá."
    ],
    "answer": [
      0
    ],
    "explanation": "A string.IsNullOrWhiteSpace true-t ad null, üres string vagy szóközök esetén"
  },
  {
    "id": 13,
    "type": "choice",
    "stem": "Tekintsd a felülírható metódus deklarációját a szülőosztályban:\npublic [A] void Kiir()\n{\n    Elvalaszto();\n    Console.WriteLine($\"Név: {Nev}\");\n}\nMelyik kulcsszó hiányzik az [A] helyről, ha azt szeretnénk, hogy a leszármazottak felülírhassák?",
    "options": [
      "override",
      "abstract",
      "virtual",
      "new",
      "static",
      "sealed"
    ],
    "answer": [
      2
    ],
    "explanation": "A virtual kulcsszó teszi lehetővé a felülírást a leszármazottakban"
  },
  {
    "id": 14,
    "type": "choice",
    "stem": "Mit jelent az internal hozzáférési módosító C#-ban a tananyag leírása szerint?",
    "options": [
      "A tag csak a szülőosztályban és annak leszármazottaiban érhető el.",
      "Az adott assembly-n (kezdő konzolos programnál az adott projekten) belül érhető el.",
      "A tag csak privát metódusokon keresztül érhető el a névtéren belül.",
      "A tag az egész operációs rendszer számára publikus felületet biztosít.",
      "A tag kizárólag a statikus osztályok számára látható a memóriában.",
      "A tag csak a this kulcsszóval hivatkozva érhető el a gyermekosztályokban."
    ],
    "answer": [
      1
    ],
    "explanation": "Az internal az adott assembly-n (projekten) belül biztosít elérést"
  },
  {
    "id": 15,
    "type": "choice",
    "stem": "Állítás: A C# nyelv támogatja a többszörös osztályöröklődést, vagyis egy gyermekosztálynak közvetlenül több szülőosztálya is lehet a kettőspont (:) után felsorolva.",
    "options": [
      "IGAZ",
      "HAMIS"
    ],
    "answer": [
      1
    ],
    "explanation": "C#-ban egyszeres osztályöröklődés van, közvetlenül csak egy szülője lehet"
  },
  {
    "id": 16,
    "type": "order",
    "stem": "A Kiir() felülírása először a base.Kiir() hívást végzi, majd a típust és végül a saját adatokat írja ki. Rendezd a végrehajtási lépéseket!",
    "options": [
      "Az alosztály kiírja a saját egyedi adatait (pl. Kerekek száma: ...).",
      "A base.Kiir() meghívja a szülőosztály Kiir() metódusát.",
      "A szülőosztály kiírja a közös adatokat (Név, Max. sebesség, Meghajtás, Állapot).",
      "Az alosztály kiírja a saját típusmegnevezését (Típus: Gépjármű)."
    ],
    "answer": [
      1,
      2,
      3,
      0
    ],
    "explanation": "base.Kiir() lefut -> szülő kiírja a közös adatokat -> alosztály kiírja a típusát -> kiírja a saját adatait"
  },
  {
    "id": 17,
    "type": "choice",
    "stem": "Mi történik automatikus tulajdonság (auto-property) használatakor (pl. public JarmuAllapot Allapot { get; private set; })?",
    "options": [
      "A fordító letiltja a set blokk futtatását és konstanssá alakítja a tulajdonságot.",
      "A fordító automatikusan létrehozza a háttérben a szükséges privát mezőt.",
      "A fordító automatikusan kivételkezelő try-catch blokkot generál a háttérben.",
      "A fordító az összes osztálytagot publikus hozzáférési szintre emeli.",
      "A fordító törli a metódus felülírási képességét a gyermekosztályokban.",
      "A fordító kötelezővé teszi a virtual kulcsszó kiírását a tulajdonság elé."
    ],
    "answer": [
      1
    ],
    "explanation": "Automatikus tulajdonságnál a fordító hozza létre a háttérmezőt"
  },
  {
    "id": 18,
    "type": "choice",
    "stem": "Tekintsd az alábbi metódust a gyermekosztályban, amely felülírja a szülő metódusát:\npublic [A] void Kiir()\n{\n    base.Kiir();\n    Console.WriteLine(\"Típus: Gépjármű\");\n}\nMelyik kulcsszó hiányzik az [A] helyről?",
    "options": [
      "virtual",
      "new",
      "override",
      "shadows",
      "overload",
      "extend"
    ],
    "answer": [
      2
    ],
    "explanation": "Az override kulcsszóval írható felül a szülő virtual metódusa"
  },
  {
    "id": 19,
    "type": "choice",
    "stem": "Állítás: A this kulcsszó a konstruktorban arra használható, hogy az aktuális objektum tulajdonságára hivatkozzunk a paraméterként kapott változóval szemben (pl. this.Nev = nev;).",
    "options": [
      "IGAZ",
      "HAMIS"
    ],
    "answer": [
      0
    ],
    "explanation": "A this.Nev az objektum tulajdonságára, a nev a paraméterre hivatkozik"
  },
  {
    "id": 20,
    "type": "choice",
    "stem": "Melyik állítás IGAZ a C# konstruktorának formai és elméleti jellemzőire?",
    "options": [
      "A konstruktornak mindig void a visszatérési típusa.",
      "A konstruktor neve tetszőleges lehet, ha kisbetűvel kezdődik.",
      "A konstruktor neve megegyezik az osztály nevével, és nincs visszatérési típusa (még void sem).",
      "A konstruktor kizárólag paraméter nélkül definiálható az osztályban.",
      "A konstruktort a gyerekosztályok automatikusan öröklik a szülőtől.",
      "A konstruktor az objektum memóriából való törlésekor fut le."
    ],
    "answer": [
      2
    ],
    "explanation": "A konstruktor neve megegyezik az osztályéval és nincs visszatérési típusa (még void sem)"
  },
  {
    "id": 21,
    "type": "order",
    "stem": "A kétparaméteres konstruktor : this(nev, maxSebesseg, Meghajtas.Benzin) inicializálót használ. A háromparaméteres konstruktor előbb a tulajdonságokat, majd az állapotot állítja be. Rendezd a lépéseket!",
    "options": [
      "A háromparaméteres konstruktor beállítja az állapotot: Allapot = JarmuAllapot.All.",
      "A képaraméteres konstruktor a : this(...) segítségével továbbítja a hívást a háromparaméteres konstruktornak.",
      "A háromparaméteres konstruktor lefutatja a validációkat a tulajdonságokon keresztül (Nev, MaxSebesseg, MeghajtasTipusa).",
      "A képaraméteres konstruktor kiegészíti az adatot az alapértelmezezz Meghajtas.Benzin értékkel."
    ],
    "answer": [
      3,
      1,
      2,
      0
    ],
    "explanation": "Kiegészül az opciós paraméterrel -> : this(...) továbbítja a hívást -> lefut a validáció -> beáll a kezdőállapot"
  },
  {
    "id": 22,
    "type": "choice",
    "stem": "Tekintsd a konstruktor láncolást megvalósító kód részletet:\npublic Jarmu(string nev, int maxSebesseg)\n    : [A](nev, maxSebesseg, Meghajtas.Benzin)\n{\n}\nMelyik kulcsszó hiányzik az [A] helyről?",
    "options": [
      "base",
      "Jarmu",
      "this",
      "self",
      "construct",
      "init"
    ],
    "answer": [
      2
    ],
    "explanation": "A : this(...) hívja meg az osztály egy másik konstruktorát"
  },
  {
    "id": 23,
    "type": "choice",
    "stem": "Milyen kapcsolatot ír le az öröklődés az objektumorientált programozásban a tananyag szerint?",
    "options": [
      "HAS-A (rendelkezik egy) kapcsolatot.",
      "IS-A (egy / egyfajta) kapcsolatot.",
      "USES-A (használ egy) kapcsolatot.",
      "IMPLEMENTS (megvalósít) kapcsolatot.",
      "DEPENDS-ON (függ tőle) kapcsolatot.",
      "CREATES (létrehoz) kapcsolatot."
    ],
    "answer": [
      1
    ],
    "explanation": "Az öröklődés az IS-A (egy / egyfajta) kapcsolatot írja le"
  },
  {
    "id": 24,
    "type": "choice",
    "stem": "Állítás: A szülőosztály private mezői nem részei a gyermekosztály objektumállapotának, mert a gyermekosztály közvetlenül nem érheti el őket.",
    "options": [
      "IGAZ",
      "HAMIS"
    ],
    "answer": [
      1
    ],
    "explanation": "A privát mezők az objektum állapotának részei; a leszármazott közvetlenül nem fér hozzájuk, de a szülő hozzáférhető tagjain keresztül igen."
  },
  {
    "id": 25,
    "type": "choice",
    "stem": "Mi a polimorfizmus (többalakúság) lényege a tananyag 24. fejezete alapján?",
    "options": [
      "Lehetővé teszi, hogy egy osztály több különböző névtérben is megjelenjen.",
      "Lehetővé teszi, hogy különböző leszármazott objektumokat egy közös szülőtípuson keresztül kezeljünk.",
      "Automatikusan törli a memóriából a nem használt referencia típusokat.",
      "Átalakítja az érték típusokat referencia típusokká a fordítás során.",
      "Kényszeríti a fordítót, hogy minden metódust statikussá alakítson.",
      "Megakadályozza, hogy a gyermekosztály felülírhassa a szülő metódusait."
    ],
    "answer": [
      1
    ],
    "explanation": "A polimorfizmus lehetővé teszi a leszármazottak kezelését közös szülőtípuson keresztül"
  },
  {
    "id": 26,
    "type": "choice",
    "stem": "Tekintsd a dinamikus típusvizsgálatot és típusmintát (pattern matching) tartalmazó kódrészletet:\nforeach (Jarmu jarmu in jarmuvek)\n{\n    if (jarmu [A] Gepjarmu g)\n    {\n        g.Dudal();\n    }\n}\nMelyik kulcsszó hiányzik az [A] helyről?",
    "options": [
      "as",
      "equals",
      "is",
      "typeof",
      "in",
      "instanceof"
    ],
    "answer": [
      2
    ],
    "explanation": "Az is kulcsszó végzi a típusvizsgálatot és minta-illesztést (pattern matching)"
  },
  {
    "id": 27,
    "type": "choice",
    "stem": "Állítás: Egy szokásos void metódus nem ad vissza értéket; a return; utasítás kilépést kezdeményez a metódusból (az esetleges finally blokk még lefut).",
    "options": [
      "IGAZ",
      "HAMIS"
    ],
    "answer": [
      0
    ],
    "explanation": "A void visszatérés hiányát jelenti, a return befejezi a metódust"
  },
  {
    "id": 28,
    "type": "order",
    "stem": "A Nev setter először a null/üres/whitespace értéket utasítja el, majd a tisztított szöveg hosszát vizsgálja. Rendezd a sikeres út és a hosszellenőrzés lépéseit!",
    "options": [
      "A value.Trim() eltávolítja a szöveg elején és végén található üres karaktereket.",
      "A string.IsNullOrWhiteSpace(value) ellenőrzi, hogy a beállítani kívánt érték nem üres-e.",
      "Ha a hossz kisebb mint 3 karakter, a kód ArgumentException kivételt dob.",
      "Sikeres validálás után megtörténik az értékadás a privát nev mezőnek."
    ],
    "answer": [
      1,
      0,
      2,
      3
    ],
    "explanation": "IsNullOrWhiteSpace ellenőrzés -> Trim() tisztítás -> hosszvizsgálat -> értékadás"
  },
  {
    "id": 29,
    "type": "choice",
    "stem": "Mi történik futásidőben dinamikus metóduskötés esetén, ha egy List<Jarmu> listát bejárva meghívjuk a jarmu.Kiir() metódust?",
    "options": [
      "Mindig a Jarmu (ősosztály) eredeti Kiir() metódusa fut le.",
      "Hiba keletkezik, mert a lista nem tudja meghatározni a típust.",
      "A virtual és override miatt futásidőben a tényleges objektumhoz tartozó Kiir() metódus fut le.",
      "Csak a lista legutoljára hozzáadott elemének metódusa fut le.",
      "A program kihagyja a metódushívást és null referenciát ad vissza.",
      "A fordítóleáll hibával, ha a listában több mint 2 elem van."
    ],
    "answer": [
      2
    ],
    "explanation": "Virtual + override esetén futásidőben a tényleges objektum metódusa fut le (dinamikus kötés)"
  },
  {
    "id": 30,
    "type": "choice",
    "stem": "Állítás: A validálás és a kivételkezelés a tananyag szerint ugyanazt a fogalmat jelenti: mindkettő a try-catch blokkok alkalmazását jelenti a Main metódusban.",
    "options": [
      "IGAZ",
      "HAMIS"
    ],
    "answer": [
      1
    ],
    "explanation": "A validálás az adatok helyességének ellenőrzése, a kivételkezelés a bekövetkezett hibák kezelése"
  },
  {
    "id": 31,
    "type": "choice",
    "stem": "Tekintsd a kivétel kiváltásának szintaxisát a setterben:\nif (value <= 0)\n{\n    [A] new ArgumentOutOfRangeException(nameof(value), \"A sebesség legyen pozitív!\");\n}\nMelyik kulcsszó hiányzik az [A] helyről?",
    "options": [
      "raise",
      "catch",
      "throw",
      "error",
      "return",
      "dispatch"
    ],
    "answer": [
      2
    ],
    "explanation": "A throw kulcsszó váltja ki a kivételt"
  },
  {
    "id": 32,
    "type": "choice",
    "stem": "Melyik kivétel típust használja a forráskód a MaxSebesseg setterében, ha a megadott érték kisebb vagy egyenlő 0-val?",
    "options": [
      "ArgumentException",
      "NullReferenceException",
      "ArgumentOutOfRangeException",
      "IndexOutOfRangeException",
      "InvalidCastException",
      "OverflowException"
    ],
    "answer": [
      2
    ],
    "explanation": "Tartományon kívüli érték esetén ArgumentOutOfRangeException dobódik"
  },
  {
    "id": 33,
    "type": "choice",
    "stem": "Állítás: Ha a setter az értékadás előtt kivételt dob a validálás során, és addig nem módosította a mezőt, a mező korábbi értéke automatikusan null lesz.",
    "options": [
      "IGAZ",
      "HAMIS"
    ],
    "answer": [
      1
    ],
    "explanation": "A korábbi érvényes adat megmarad, mert a setter csak sikeres validáció után módosít"
  },
  {
    "id": 34,
    "type": "order",
    "stem": "Rendezd helyes sorrendbe a maximumkiválasztás tételének lépéseit a List<Jarmu> jarmuvek listán a leggyorsabb jármű megkeresésére!",
    "options": [
      "Nem üres listánál: Jarmu leggyorsabb = jarmuvek[0];",
      "Ha az aktuális jármű MaxSebesseg-e nagyobb, mint leggyorsabb.MaxSebesseg, frissítjük a leggyorsabb változót.",
      "Egy foreach ciklussal bejárjuk a jarmuvek lista elemeit.",
      "Kiírjuk a leggyorsabb jármű nevét és sebességét a konzolra."
    ],
    "answer": [
      0,
      2,
      1,
      3
    ],
    "explanation": "Első elem feltételezése -> ciklussal bejárás -> ha nagyobb, frissítés -> kiíratás"
  },
  {
    "id": 35,
    "type": "choice",
    "stem": "Mi a feladata a Trim() metódusnak a szöveges adatok tisztításakor a Nev setterében?",
    "options": [
      "Csupa nagybetűssé alakítja a megadott szöveget.",
      "Eltávolítja a szöveg elején és végén található üres karaktereket (szóközöket).",
      "Kicseréli a szóközöket alulvonás (_) karakterekre.",
      "Kiszűri a számjegyeket a megadott karaktersorozatból.",
      "Levágja a szöveg végét, ha az hosszabb 10 karakternél.",
      "Ellenőrzi, hogy a szöveg konvertálható-e egész számmá."
    ],
    "answer": [
      1
    ],
    "explanation": "A Trim() eltávolítja a kezdő és záró szóközöket"
  },
  {
    "id": 36,
    "type": "choice",
    "stem": "Tekintsd az enum értékek bejárását bemutató ciklust:\nforeach (Meghajtas tipus in Enum.[A](typeof(Meghajtas)))\n{\n    Console.WriteLine($\"{(int)tipus} - {tipus}\");\n}\nMelyik metódusnév hiányzik az [A] helyről?",
    "options": [
      "GetNames",
      "GetValues",
      "ToList",
      "GetElements",
      "Parse",
      "GetEnumValues"
    ],
    "answer": [
      1
    ],
    "explanation": "Az Enum.GetValues(typeof(...)) adja vissza az enum összes értékét"
  },
  {
    "id": 37,
    "type": "choice",
    "stem": "Állítás: A protected void Elvalaszto() metódus a Jarmu osztályban a Main metódusból közvetlenül is meghívható, például auto.Elvalaszto(); formában.",
    "options": [
      "IGAZ",
      "HAMIS"
    ],
    "answer": [
      1
    ],
    "explanation": "A protected metódus a Main-ből közvetlenül nem hívható meg"
  },
  {
    "id": 38,
    "type": "choice",
    "stem": "Hogyan kérdezhető le egy enum elem (pl. Meghajtas.Hibrid) mögött álló egész szám értéke C#-ban?",
    "options": [
      "Meghajtas.Hibrid.ToInt()",
      "Convert.EnumToInt(Meghajtas.Hibrid)",
      "(int)Meghajtas.Hibrid",
      "Meghajtas.Hibrid.Value",
      "Enum.GetValue(Meghajtas.Hibrid)",
      "Meghajtas.Hibrid.Index"
    ],
    "answer": [
      2
    ],
    "explanation": "Kifejezett típuskényszerítéssel (int)Meghajtas.Hibrid kérhető le az egész szám"
  },
  {
    "id": 39,
    "type": "order",
    "stem": "A Horgonyoz() metódus szükség esetén megállítja a mozgó hajót, majd kiírja a lehorgonyzást. Rendezd a lépéseket!",
    "options": [
      "Kiírjuk a konzolra: \"{Nev} lehorgonyzott.\".",
      "Ellenőrizzük a feltételt: if (Allapot == JarmuAllapot.Mozog).",
      "Ha a jármű mozgásban volt, meghívjuk az örökölt Megall() metódust."
    ],
    "answer": [
      1,
      2,
      0
    ],
    "explanation": "Állapotvizsgálat -> ha mozog Megall() hívása -> lehorgonyzás kiírása"
  },
  {
    "id": 40,
    "type": "choice",
    "stem": "Tekintsd a Menetido metódus paraméter-ellenőrzését:\nif (double.IsNaN(tavolsag) || double.[A](tavolsag) || tavolsag < 0)\n{\n    throw new ArgumentException(\"Érvénytelen távolság!\");\n}\nMelyik metódusnév hiányzik az [A] helyről?",
    "options": [
      "IsNegative",
      "IsInfinity",
      "IsNull",
      "IsMax",
      "IsUndefined",
      "IsZero"
    ],
    "answer": [
      1
    ],
    "explanation": "A double.IsInfinity ellenőrzi a végtelen értéket"
  },
  {
    "id": 41,
    "type": "choice",
    "stem": "Állítás: A konstruktorban ajánlott közvetlenül a privát mezőknek értéket adni a tulajdonságok helyett, mert így elkerülhető a validálási kód lefutása az inicializáláskor.",
    "options": [
      "IGAZ",
      "HAMIS"
    ],
    "answer": [
      1
    ],
    "explanation": "A konstruktorban is tulajdonságon keresztül adunk értéket, hogy a validálás lefusson"
  },
  {
    "id": 42,
    "type": "choice",
    "stem": "Melyik jelölést használja a C# nyelv az osztályok közötti öröklődés megadására?",
    "options": [
      "extends",
      "implements",
      ": (kettőspont)",
      "-> (nyíl)",
      "inherits",
      "using"
    ],
    "answer": [
      2
    ],
    "explanation": "C#-ban a kettőspont (:) az öröklődés jele"
  },
  {
    "id": 43,
    "type": "choice",
    "stem": "Tekintsd a gépjármű osztály deklarációját, amely a Jármű osztályból öröklődik:\npublic class Gepjarmu [A] Jarmu\n{\n    private int kerekekSzama;\n}\nMelyik szimbólum/kulcsszó hiányzik az [A] helyről?",
    "options": [
      "extends",
      ":",
      "->",
      "inherits",
      "base",
      "with"
    ],
    "answer": [
      1
    ],
    "explanation": "public class Gepjarmu : Jarmu"
  },
  {
    "id": 44,
    "type": "order",
    "stem": "Rendezd helyes sorrendbe a kivételkezelés lefutását, ha a felhasználó érvénytelen enum értéket ad meg (auto.MeghajtasTipusa = (Meghajtas)99;)!",
    "options": [
      "A program a catch blokkra ugrik, ahol a Console.WriteLine($\"Hiba: {ex.Message}\") kiírja a hibát.",
      "A vezérlés a MeghajtasTipusa setterébe lép.",
      "Az Enum.IsDefined hamis értéket ad vissza, ezért a kód ArgumentException-t dob (throw).",
      "A try blokkban megkíséreljük a beállítást."
    ],
    "answer": [
      3,
      1,
      2,
      0
    ],
    "explanation": "Try blokk végrehajtása -> setterbe lépés -> ellenőrzés és throw -> catch blokk elkapja"
  },
  {
    "id": 45,
    "type": "choice",
    "stem": "Mit jelent a kimenet formázásában az :F2 jelölés a Console.WriteLine($\"{jarmu.Nev}: {ido:F2} óra\") sorban?",
    "options": [
      "Hexadecimális formátumra alakítja a számot 2 karakter hosszúságban.",
      "Fixpontos számformátum 2 tizedesjegy pontossággal.",
      "Exponenciális tudományos jelölés 2 tizedesjeggyel.",
      "Pénznem formátumra alakítja az értéket 2 nullával a végén.",
      "A számot 2 karakteres szóköz eltolással írja ki balra igazítva.",
      "A lebegőpontos számot egész számmá kerekíti felfelé 2-vel."
    ],
    "answer": [
      1
    ],
    "explanation": "Az :F2 két tizedesjegyre formázott lebegőpontos számot jelent"
  },
  {
    "id": 46,
    "type": "choice",
    "stem": "Állítás: Az alábbi kódban álló állapot esetén meghívódik az Indul():\nif (Allapot == JarmuAllapot.All) Indul();",
    "options": [
      "IGAZ",
      "HAMIS"
    ],
    "answer": [
      0
    ],
    "explanation": "A Felszall() ellenőrzi az állapotot, és ha még áll, meghívja az Indul() metódust"
  },
  {
    "id": 47,
    "type": "choice",
    "stem": "Tekintsd a lista inicializálását és az objektum hozzáadását:\nList<Jarmu> jarmuvek = [A] List<Jarmu>();\njarmuvek.Add(auto);\nMelyik kulcsszó hiányzik az [A] helyről?",
    "options": [
      "create",
      "alloc",
      "new",
      "make",
      "build",
      "instance"
    ],
    "answer": [
      2
    ],
    "explanation": "A new List<Jarmu>() hozza létre az új listapéldányt"
  },
  {
    "id": 48,
    "type": "choice",
    "stem": "A Jarmu nem deklarál Dudal() metódust, a Gepjarmu viszont saját public void Dudal() metódust deklarál. Melyik állítás pontos?",
    "options": [
      "Örökölt metódus a Jarmu osztályból, amelyet felülírt az override kulcsszóval.",
      "Saját metódusa a Gepjarmu osztálynak, amelyet a Jarmu ősosztály nem tartalmaz.",
      "Statikus metódus, amelyet csak a Gepjarmu.Dudal() formában lehet meghívni.",
      "virtual metódus, amelyet a Main metódus automatikusan meghív minden másodpercben.",
      "Privát metódus, amely kizárólag a konstruktorból érhető el.",
      "Egy interfészből származó kötelezően megvalósítandó metódus."
    ],
    "answer": [
      1
    ],
    "explanation": "A Dudal() a Gepjarmu saját metódusa"
  },
  {
    "id": 49,
    "type": "order",
    "stem": "A Felszall() mozgó állapotban üzenettel kilép, különben elindítja a járművet és kiírja a felszállást. Rendezd a vezérlési lépéseket!",
    "options": [
      "Meghívjuk az örökölt Indul() metódust.",
      "Ellenőrizzük: if (Allapot == JarmuAllapot.Mozog).",
      "Kiírjuk a konzolra: \"{Nev} felszállt.\".",
      "Ha már mozog, kiírjuk hogy mozgásban van és a return-nel kilépünk."
    ],
    "answer": [
      1,
      3,
      0,
      2
    ],
    "explanation": "Állapotvizsgálat -> ha mozog kilépés -> Indul() hívása -> felszállás kiírása"
  },
  {
    "id": 50,
    "type": "choice",
    "stem": "Állítás: Egy C# osztályban nem lehet több konstruktor, mert a konstruktor-túlterhelés (overloading) fordítási hibát okoz.",
    "options": [
      "IGAZ",
      "HAMIS"
    ],
    "answer": [
      1
    ],
    "explanation": "Lehetséges a konstruktor-túlterhelés eltérő paraméterlistával"
  },
  {
    "id": 51,
    "type": "choice",
    "stem": "Tekintsd az alábbi adattag deklarációját az alosztályban:\n[A] int kerekekSzama;\nMelyik hozzáférési módosító szerepel a forráskódban a mező előtt az adatrejtés biztosítására?",
    "options": [
      "public",
      "protected",
      "private",
      "internal",
      "static",
      "readonly"
    ],
    "answer": [
      2
    ],
    "explanation": "A private int kerekekSzama; adatrejtést biztosít"
  },
  {
    "id": 52,
    "type": "choice",
    "stem": "Miért célszerű az enum használata a string típussal szemben, ha egy adat lehetséges értékeit előre ismerjük (pl. meghajtási típus)?",
    "options": [
      "Mert a string típus nem tárolható memóriában C#-ban.",
      "Mert elkerülhetők az elgépelések (pl. \"Benzin\", \"benzin\"), így a kód olvashatóbb és típusbiztosabb lesz.",
      "Mert az enum automatikusan titkosítja a tárolt értékeket a merevlemezen.",
      "Mert a string típus használata esetén a fordító leállítja a kivételkezelést.",
      "Mert az enum elemei dinamikusan módosíthatók a felhasználó által futás közben.",
      "Mert a string típus nem használható foreach ciklusokban."
    ],
    "answer": [
      1
    ],
    "explanation": "Típusbiztonságot nyújt és elkerülhetők az elgépelések a stringekkel szemben"
  },
  {
    "id": 53,
    "type": "choice",
    "stem": "Állítás: Az enum Meghajtas { Benzin, Dizel, Elektromos, Hibrid, Kerozin, EmberiEro, Szel } deklarációban az értékek rendre 0, 1, 2, 3, 4, 5, 6.",
    "options": [
      "IGAZ",
      "HAMIS"
    ],
    "answer": [
      0
    ],
    "explanation": "Explicit értékadás nélkül a számozás nullától egyesével nő."
  },
  {
    "id": 54,
    "type": "choice",
    "stem": "Tekintsd az alábbi kódrészletet a Main belépési pontjából:\ninternal class Program\n{\n    static void [A](string[] args)\n    {\n        // Program belépési pontja\n    }\n}\nMelyik metódusnév hiányzik az [A] helyről?",
    "options": [
      "Start",
      "Run",
      "Main",
      "Execute",
      "Init",
      "App"
    ],
    "answer": [
      2
    ],
    "explanation": "A belépési pont neve static void Main(string[] args)"
  },
  {
    "id": 55,
    "type": "order",
    "stem": "Rendezd a mezőket a következő típussorrend szerint: string, int, Meghajtas. (A deklarációk sorrendje önmagában nem C# követelmény.)",
    "options": [
      "private Meghajtas meghajtas;",
      "private string nev = \"\";",
      "private int maxSebesseg;"
    ],
    "answer": [
      1,
      2,
      0
    ],
    "explanation": "nev (string) -> maxSebesseg (int) -> meghajtas (Meghajtas)"
  },
  {
    "id": 56,
    "type": "choice",
    "stem": "Ha a Meghajtas enum deklarált értékei 0–6, mit eredményez a (Meghajtas)99 kifejezés?",
    "options": [
      "Fordítási hibát ad, mert a 99 nem szerepel az enum deklarációjában.",
      "Explicit típuskonverzióval létrehoz egy enum értéket, amely nincs benne a felsorolásban.",
      "Automatikusan kerekíti az értéket az enum legközelebbi érvényes elemére (Szel = 6).",
      "Null referenciát ad vissza és törli a változó tartalmát.",
      "Átalakítja a 99-es számot a \"99\" stringgél.",
      "Kivált egy StackOverflowException kivételt a memóriában."
    ],
    "answer": [
      1
    ],
    "explanation": "Kifejezett konverzióval olyan enum érték is létrejöhet, ami nincs a felsorolásban"
  },
  {
    "id": 57,
    "type": "choice",
    "stem": "Állítás: Ha a Jarmu saját Kiir() metódusa közönséges, nem virtual, nem abstract és nem override metódus, a leszármazott override kulcsszóval felülírhatja.",
    "options": [
      "IGAZ",
      "HAMIS"
    ],
    "answer": [
      1
    ],
    "explanation": "Felülíráshoz virtual, abstract vagy nem lezárt override alaptag szükséges."
  },
  {
    "id": 58,
    "type": "choice",
    "stem": "Tekintsd az alábbi kivétel elkapását és kiíratását:\ntry\n{\n    auto.Nev = \"  \";\n}\ncatch (ArgumentException [A])\n{\n    Console.WriteLine($\"Hiba: {[A].Message}\");\n}\nMelyik azonosító illik mindkét helyre, ha a kivételváltozó neve ex?",
    "options": [
      "e",
      "err",
      "ex",
      "exception",
      "msg",
      "error"
    ],
    "answer": [
      2
    ],
    "explanation": "Az azonosító szabadon választható, de mindkét helyen egyeznie kell."
  },
  {
    "id": 59,
    "type": "choice",
    "stem": "Melyik metódus segítségével állítható meg a konzolos alkalmazás bezáródása a Main metódus legvégén a forráskód szerint?",
    "options": [
      "Console.Stop()",
      "Console.Wait()",
      "Console.ReadKey()",
      "Thread.Sleep()",
      "Environment.Exit()",
      "Console.Pause()"
    ],
    "answer": [
      2
    ],
    "explanation": "A Console.ReadKey() vár egy gombnyomásra a program bezárása előtt"
  },
  {
    "id": 60,
    "type": "choice",
    "stem": "Állítás: Az alábbi feltétel a nem pozitív, NaN és végtelen merülési mélységet is kiszűri:\nif (value <= 0 || double.IsNaN(value) || double.IsInfinity(value)) throw new ArgumentException();",
    "options": [
      "IGAZ",
      "HAMIS"
    ],
    "answer": [
      0
    ],
    "explanation": "Mindhárom feltétel külön ellenőrzést végez."
  }
];