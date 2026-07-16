/* =========================================================
   VIŠNJA DEKORACIJE — shared data
   Zameni ph-labele stvarnim fotografijama (data-img / <img>)
   kada budu dostupne — trenutno su generisani placeholderi.
   ========================================================= */

const VD_CATEGORIES = [
  { id: 'prvi-rodjendan', label: 'Prvi rođendan' },
  { id: 'decji-rodjendan', label: 'Dečiji rođendani' },
  { id: 'punoletstvo', label: '18. rođendan' },
  { id: 'krstenje', label: 'Krštenje' },
  { id: 'privatna-proslava', label: 'Privatne proslave' },
  { id: 'rental', label: 'Rental elementi' },
];

const VD_PRODUCTS = [
  {
    id: 'p1',
    name: 'Bajka za prve godine',
    cat: 'prvi-rodjendan',
    price: 25000,
    priceLabel: 'od 25.000 din',
    short: 'Organski balonski luk u pastelnim tonovima sa personalizovanim brojem.',
    long: 'Kompletna scena za prvi rođendan — organski balonski luk u pastelnim tonovima, personalizovan broj „1“ i dekorativni elementi birani prema temi slavlja. Idealno za fotografisanje najranijih uspomena.',
  },
  {
    id: 'p2',
    name: 'Oblak od balona',
    cat: 'prvi-rodjendan',
    price: 18000,
    priceLabel: 'od 18.000 din',
    short: 'Minimalistički beli i nude balonski oblak za elegantan photo corner.',
    long: 'Mekan, minimalistički dizajn u beloj i nude paleti — balonski „oblak“ iznad postolja sa imenom slavljenika. Za roditelje koji žele suptilnu, premium estetiku bez previše boja.',
  },
  {
    id: 'p3',
    name: 'Safari avantura',
    cat: 'decji-rodjendan',
    price: 30000,
    priceLabel: 'od 30.000 din',
    short: 'Tematska dekoracija sa 3D figurama životinja i zelenim garlandama.',
    long: 'Cela scena pretvorena u malu džunglu — balonske garlande u zemljanim tonovima, 3D figure životinja i personalizovani natpis. Deca (i roditelji) ostaju bez teksta.',
  },
  {
    id: 'p4',
    name: 'Princeza iz bajke',
    cat: 'decji-rodjendan',
    price: 28000,
    priceLabel: 'od 28.000 din',
    short: 'Roze i zlatna kombinacija sa baldahinom i cvetnim detaljima.',
    long: 'Roze i zlatna paleta, baldahin, veštačko cveće i balonske garlande — scena kao iz bajke, dizajnirana za svaku malu princezu i njen photo corner.',
  },
  {
    id: 'p5',
    name: 'Zlatna noć',
    cat: 'punoletstvo',
    price: 35000,
    priceLabel: 'od 35.000 din',
    short: 'LED brojevi (1m), crno-zlatna paleta i elegantan photo corner.',
    long: 'Moderna proslava punoletstva — LED brojevi visine oko 1m, crno-zlatna balonska kompozicija i cilindrični stalci. Napravljeno da dominira svakom Instagram objavom.',
  },
  {
    id: 'p6',
    name: 'Neon Dreams',
    cat: 'punoletstvo',
    price: 32000,
    priceLabel: 'od 32.000 din',
    short: 'Personalizovan neon natpis sa balonskim garlandama i rasvetom.',
    long: 'Personalizovan neon natpis (ime ili poruka po želji), balonske garlande u smelim bojama i atmosferska rasveta — za one koji žele nešto upečatljivo i moderno.',
  },
  {
    id: 'p7',
    name: 'Nebeski trenutak',
    cat: 'krstenje',
    price: 27000,
    priceLabel: 'od 27.000 din',
    short: 'Belo-plavo-zlatna dekoracija sa oblacima od balona.',
    long: 'Nežna belo-plavo-zlatna paleta sa „oblacima“ od balona i suptilnim zlatnim detaljima — dekoracija koja prati svečanost trenutka krštenja.',
  },
  {
    id: 'p8',
    name: 'Anđeoska scena',
    cat: 'krstenje',
    price: 29000,
    priceLabel: 'od 29.000 din',
    short: 'Draperije, veštačko cveće i balonske kompozicije u pastelu.',
    long: 'Draperije, veštačko cveće i pastelne balonske kompozicije oko postolja — kompletna, mekana scena za fotografije koje ostaju zauvek.',
  },
  {
    id: 'p9',
    name: 'Elegantna večer',
    cat: 'privatna-proslava',
    price: 40000,
    priceLabel: 'od 40.000 din',
    short: 'Cilindrični stalci, veštačko cveće i minimalna, luksuzna paleta.',
    long: 'Za privatne proslave koje traže suptilan luksuz — cilindrični stalci različitih visina, veštačko cveće i pažljivo biran osvetljen ambijent.',
  },
  {
    id: 'p10',
    name: 'Romantični kutak',
    cat: 'privatna-proslava',
    price: 22000,
    priceLabel: 'od 22.000 din',
    short: 'Kompaktan photo corner sa balonskom girlandom i rasvetom.',
    long: 'Kompaktna, ali upečatljiva photo zona — balonska girlanda, toplo osvetljenje i personalizovan natpis, spremni za svaku privatnu proslavu.',
  },
  {
    id: 'p11',
    name: 'LED broj (1m)',
    cat: 'rental',
    price: 4000,
    priceLabel: '4.000 din / kom',
    short: 'Iznajmljivanje LED broja visine oko 1m, uz mogućnost dekoracije balonima.',
    long: 'LED broj visine oko 1m, dostupan za iznajmljivanje samostalno ili kao deo veće kompozicije, uz opciju dodatne balonske dekoracije oko broja.',
  },
  {
    id: 'p12',
    name: 'Neon natpis (personalizovan)',
    cat: 'rental',
    price: 6500,
    priceLabel: 'od 6.500 din',
    short: 'Personalizovan neonski natpis po želji — ime, datum ili poruka.',
    long: 'Neonski natpis izrađen po meri — ime slavljenika, datum ili kratka poruka, u boji koja se uklapa u odabranu paletu proslave.',
  },
];

const VD_TESTIMONIALS = [
  { text: 'Prevazišli su svaku moju zamisao — prostor je izgledao kao iz časopisa, a slike su nestvarne.', who: 'Jelena, mama slavljenice (1. rođendan)' },
  { text: 'Profesionalizam od prvog dogovora do montaže. Sve stiglo na vreme, sve savršeno postavljeno.', who: 'Marko, 18. rođendan' },
  { text: 'Tim koji zaista sluša želje klijenta i pretvori ih u nešto mnogo lepše nego što sam zamišljala.', who: 'Ana, krštenje' },
  { text: 'Detalji, boje, kvalitet materijala — sve je bilo na nivou koji smo tražili za privatnu proslavu.', who: 'Nikola, privatna proslava' },
];

const VD_PROCESS = [
  { title: 'Ideja i konsultacija', text: 'Upoznajemo se sa vašom idejom, prostorom i datumom, i predlažemo pravac koji joj najbolje odgovara.' },
  { title: 'Dizajn dekoracije', text: 'Kreiramo predlog dizajna usklađen sa temom, bojama i uzrastom slavljenika.' },
  { title: 'Izrada elemenata', text: 'Ručno izrađujemo svaki element — od balonskih kompozicija do personalizovanih natpisa.' },
  { title: 'Montaža na lokaciji', text: 'Naš tim postavlja kompletnu scenu na dogovorenoj lokaciji, precizno i na vreme.' },
  { title: 'Savršen trenutak za fotografije', text: 'Prostor je spreman — ostaje samo da uživate i zabeležite uspomene koje traju.' },
];

const VD_WHATSAPP_NUMBER = '381600000000'; // TODO: unesite pravi broj u WhatsApp formatu (bez +)
