// ============================================================
// NAMAZ HOCASI - Complete Prayer Data
// All 5 Daily Prayers with Detailed Steps
// ============================================================

import { Prayer, PrayerStep } from '../types';

// ─── SHARED STEPS (used across multiple prayers) ─────────────────────────────

const niyet: PrayerStep = {
  id: 'niyet',
  order: 1,
  title: 'Niyet',
  arabicText: 'نَوَيْتُ أَنْ أُصَلِّيَ',
  transliteration: 'Neveytu en usalliye...',
  translation: 'Namaz kılmaya niyet ettim...',
  description: 'Namaza başlamadan önce kalben niyet edilir',
  detailedDescription:
    'Niyet, kalp ile yapılır. Hangi namazı kılacağınızı, kaç rekat olduğunu ve farz/sünnet olduğunu kalbinizden geçirin. Dil ile söylemek sünnet, kalp ile niyet etmek farzdır. Kıbleye dönün, ayaklarınızı omuz genişliğinde açın ve elleri yanlara sarkıtın.',
  positionEmoji: '🧍',
  positionColor: '#4CAF50',
  duration: 10,
  audioKey: 'niyet',
  tips: [
    'Kıbleye (Kabe yönüne) dönün',
    'Ayaklarınızı omuz genişliğinde açın',
    'Hangi namazı kıldığınızı kalbinizden geçirin',
    'Huşu ile namaza hazırlanın',
  ],
  isKeyStep: true,
};

const iftitahTekbiri: PrayerStep = {
  id: 'iftitah_tekbiri',
  order: 2,
  title: 'İftitah Tekbiri',
  arabicText: 'اللَّهُ أَكْبَرُ',
  transliteration: 'Allahu Ekber',
  translation: 'Allah en büyüktür',
  description: 'Eller kulak hizasına kaldırılarak "Allahu Ekber" denir',
  detailedDescription:
    'Başparmaklar kulak memelerine değecek şekilde, avuç içleri kıbleye bakacak şekilde eller kaldırılır. Erkekler ellerini kulak hizasına, kadınlar omuz hizasına kaldırır. "Allahu Ekber" denilerek namaza girilir. Bu tekbir ile dünya işleri bırakılır ve Allah\'a yönelinir.',
  positionEmoji: '🙌',
  positionColor: '#2196F3',
  duration: 5,
  audioKey: 'iftitah_tekbiri',
  tips: [
    'Eller kulak hizasına kaldırılır (erkekler)',
    'Başparmaklar kulak memelerine değer',
    'Avuç içleri kıbleye bakar',
    'Tekbir alırken eller aşağı indirilir',
  ],
  isKeyStep: true,
};

const senaOkuma: PrayerStep = {
  id: 'sena',
  order: 3,
  title: 'Sena (Subhaneke)',
  arabicText:
    'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَلَا إِلَهَ غَيْرُكَ',
  transliteration:
    'Subhânekellâhümme ve bihamdike ve tebârekesmüke ve teâlâ ceddüke ve lâ ilâhe ğayrük',
  translation:
    'Allah\'ım! Seni her türlü noksanlıktan tenzih ederim. Sana hamd ederim. Senin adın mübarektir. Senin şanın yücedir. Senden başka ilah yoktur.',
  description: 'Kıyamda eller bağlanarak Sena duası okunur',
  detailedDescription:
    'İftitah tekbirinden sonra eller göbek altında bağlanır (erkekler sağ eli sol elin üzerine koyar, kadınlar göğüs üzerinde bağlar). Sessizce Subhaneke duası okunur. Bu dua, Allah\'ı tüm eksikliklerden tenzih etmek ve O\'na hamd etmek için okunur.',
  positionEmoji: '🧎',
  positionColor: '#9C27B0',
  duration: 15,
  audioKey: 'sena',
  tips: [
    'Eller göbek altında bağlanır (erkekler)',
    'Kadınlar elleri göğüs üzerinde bağlar',
    'Sessizce okunur',
    'Huşu ile Allah\'ı düşünerek okuyun',
  ],
  isKeyStep: false,
};

const euzu: PrayerStep = {
  id: 'euzu_besmele',
  order: 4,
  title: 'Eûzü - Besmele',
  arabicText: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ',
  transliteration: 'Eûzü billâhi mineşşeytânirracîm. Bismillâhirrahmânirrahîm.',
  translation:
    'Kovulmuş şeytandan Allah\'a sığınırım. Rahman ve Rahim olan Allah\'ın adıyla.',
  description: 'Eûzü ve Besmele okunur',
  detailedDescription:
    'Sena\'dan sonra sessizce "Eûzü billâhi mineşşeytânirracîm" okunur. Ardından "Bismillâhirrahmânirrahîm" okunur. Eûzü, şeytanın vesveselerinden Allah\'a sığınmak için; Besmele ise Allah\'ın adıyla başlamak için okunur. Sadece ilk rekatta okunur.',
  positionEmoji: '🧎',
  positionColor: '#9C27B0',
  duration: 10,
  audioKey: 'euzu_besmele',
  tips: [
    'Sadece ilk rekatta okunur',
    'Sessizce okunur',
    'Eûzü şeytandan korunma duasıdır',
    'Besmele her hayırlı işe başlarken okunur',
  ],
  isKeyStep: false,
};

const fatihaSuresi: PrayerStep = {
  id: 'fatiha',
  order: 5,
  title: 'Fatiha Suresi',
  arabicText:
    'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ ﴿١﴾ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ﴿٢﴾ الرَّحْمَنِ الرَّحِيمِ ﴿٣﴾ مَالِكِ يَوْمِ الدِّينِ ﴿٤﴾ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ﴿٥﴾ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ﴿٦﴾ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ ﴿٧﴾',
  transliteration:
    'Bismillâhirrahmânirrahîm. Elhamdü lillâhi rabbil\'âlemîn. Errahmânirrahîm. Mâliki yevmiddîn. İyyâke na\'büdü ve iyyâke nesta\'în. İhdinessırâtel müstakîm. Sırâtallezîne en\'amte aleyhim ğayril mağdûbi aleyhim ve leddâllîn.',
  translation:
    'Rahman ve Rahim olan Allah\'ın adıyla. Hamd, âlemlerin Rabbi Allah\'a mahsustur. O, Rahman\'dır, Rahim\'dir. Din gününün sahibidir. Yalnız sana ibadet eder ve yalnız senden yardım dileriz. Bizi doğru yola ilet. Kendilerine nimet verdiklerinin yoluna; gazaba uğrayanların ve sapkınların yoluna değil.',
  description: 'Kur\'an\'ın özü olan Fatiha Suresi okunur',
  detailedDescription:
    'Her rekatta okunması farz olan Fatiha Suresi, Kur\'an\'ın özü ve anahtarıdır. 7 ayetten oluşur. Sessiz namazlarda (öğle, ikindi) sessizce, sesli namazlarda (sabah, akşam, yatsı) imam sesli okur, cemaat sessizce dinler. Fatiha\'dan sonra "Âmîn" denir.',
  positionEmoji: '🧎',
  positionColor: '#9C27B0',
  duration: 30,
  audioKey: 'fatiha',
  tips: [
    'Her rekatta okunması farzdır',
    'Sesli namazlarda imam okur, cemaat dinler',
    'Sessiz namazlarda herkes kendi okur',
    'Sonunda "Âmîn" denir',
    '7 ayetten oluşur',
  ],
  isKeyStep: true,
};

const zamSuresi: PrayerStep = {
  id: 'zam_sure',
  order: 6,
  title: 'Zam Sure (İhlas Suresi)',
  arabicText:
    'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ قُلْ هُوَ اللَّهُ أَحَدٌ ﴿١﴾ اللَّهُ الصَّمَدُ ﴿٢﴾ لَمْ يَلِدْ وَلَمْ يُولَدْ ﴿٣﴾ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ ﴿٤﴾',
  transliteration:
    'Bismillâhirrahmânirrahîm. Kul hüvallâhü ehad. Allâhüssamed. Lem yelid ve lem yûled. Ve lem yekün lehû küfüven ehad.',
  translation:
    'De ki: O Allah birdir. Allah Samed\'dir (her şey O\'na muhtaçtır, O hiçbir şeye muhtaç değildir). O doğurmamış ve doğurulmamıştır. Hiçbir şey O\'na denk ve benzer değildir.',
  description: 'Fatiha\'dan sonra bir sure veya ayet okunur',
  detailedDescription:
    'Fatiha\'dan sonra ilk iki rekatta bir sure veya en az 3 ayet okunur. İhlas Suresi, Allah\'ın birliğini ve eşsizliğini anlatan kısa ve önemli bir suredir. Peygamberimiz (s.a.v.) bu surenin Kur\'an\'ın üçte birine denk olduğunu bildirmiştir. Başka sureler de okunabilir.',
  positionEmoji: '🧎',
  positionColor: '#9C27B0',
  duration: 20,
  audioKey: 'ihlas',
  tips: [
    'İlk iki rekatta okunur',
    'En az 3 ayet veya bir sure okunmalı',
    'İhlas, Felak, Nas sureleri sık okunur',
    'Ezberlenmiş herhangi bir sure okunabilir',
  ],
  isKeyStep: false,
};

const ruku: PrayerStep = {
  id: 'ruku',
  order: 7,
  title: 'Rükû',
  arabicText: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ',
  transliteration: 'Sübhâne Rabbiyel Azîm',
  translation: 'Yüce Rabbimi tenzih ederim',
  description: '"Allahu Ekber" diyerek eğilip rükûya gidilir',
  detailedDescription:
    'Eller kulak hizasına kaldırılarak "Allahu Ekber" denir ve öne eğilir. Eller dizlere konur, sırt düz tutulur, baş sırt hizasında olur. Rükûda en az 3 kez "Sübhâne Rabbiyel Azîm" okunur. Erkekler dizleri kavrar, kadınlar elleri dizlerin üzerine koyar.',
  positionEmoji: '🙇',
  positionColor: '#FF9800',
  duration: 15,
  audioKey: 'ruku_tesbih',
  tips: [
    'Sırt düz, baş sırt hizasında olmalı',
    'Eller dizleri kavramalı (erkekler)',
    'En az 3 kez tesbih okunur',
    'Acele etmeden huşu ile yapın',
  ],
  isKeyStep: true,
};

const kavme: PrayerStep = {
  id: 'kavme',
  order: 8,
  title: 'Kavme (Rükûdan Kalkış)',
  arabicText: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ - رَبَّنَا لَكَ الْحَمْدُ',
  transliteration: 'Semi\'allâhü limen hamideh - Rabbenâ lekel hamd',
  translation: 'Allah, kendisine hamd edeni işitir - Rabbimiz! Hamd sanadır',
  description: '"Semi\'allahü limen hamideh" diyerek doğrulunur',
  detailedDescription:
    'Rükûdan kalkarken "Semi\'allâhü limen hamideh" denir. Tam doğrulduktan sonra "Rabbenâ lekel hamd" denir. Bu pozisyona "kavme" denir. Kısa bir süre bu pozisyonda durulur. Cemaatle kılınırken imam "Semi\'allahü..." der, cemaat "Rabbenâ lekel hamd" der.',
  positionEmoji: '🧍',
  positionColor: '#4CAF50',
  duration: 5,
  audioKey: 'kavme',
  tips: [
    'Tam olarak doğrulun',
    'Kısa bir süre bu pozisyonda durun',
    'İmam "Semi\'allahü..." der, cemaat "Rabbenâ..." der',
    'Acele etmeyin',
  ],
  isKeyStep: false,
};

const secde: PrayerStep = {
  id: 'secde',
  order: 9,
  title: 'Secde',
  arabicText: 'سُبْحَانَ رَبِّيَ الْأَعْلَى',
  transliteration: 'Sübhâne Rabbiyel A\'lâ',
  translation: 'En Yüce Rabbimi tenzih ederim',
  description: '"Allahu Ekber" diyerek secdeye gidilir',
  detailedDescription:
    'Kavmeden sonra "Allahu Ekber" diyerek secdeye gidilir. Önce dizler, sonra eller, sonra alın ve burun yere konur. Alın ve burun yere değmeli, eller omuz hizasında açık olmalı, dirsekler yerden kaldırılmalı. En az 3 kez "Sübhâne Rabbiyel A\'lâ" okunur. Secde, Allah\'a en yakın olunan andır.',
  positionEmoji: '🙏',
  positionColor: '#F44336',
  duration: 15,
  audioKey: 'secde_tesbih',
  tips: [
    'Alın ve burun yere değmeli',
    'Eller omuz hizasında açık olmalı',
    'Dirsekler yerden kaldırılmalı',
    'En az 3 kez tesbih okunur',
    'Secde Allah\'a en yakın olduğumuz andır',
  ],
  isKeyStep: true,
};

const celse: PrayerStep = {
  id: 'celse',
  order: 10,
  title: 'Celse (İki Secde Arası)',
  arabicText: 'رَبِّ اغْفِرْ لِي',
  transliteration: 'Rabbigfir lî',
  translation: 'Rabbim! Beni bağışla',
  description: 'İki secde arasında oturulur',
  detailedDescription:
    'Birinci secdeden sonra "Allahu Ekber" diyerek kalkılır ve kısa süre oturulur. Bu oturuşa "celse" denir. Erkekler sol ayağı yatırıp üzerine oturur, sağ ayağı dik tutar. Kadınlar her iki ayağı da sağa yatırarak oturur. "Rabbigfir lî" denir ve ikinci secdeye gidilir.',
  positionEmoji: '🧘',
  positionColor: '#607D8B',
  duration: 5,
  audioKey: 'celse',
  tips: [
    'İki secde arasında kısa oturuş',
    'Sol ayak yatırılır, sağ ayak dik tutulur (erkekler)',
    'Acele etmeden oturun',
    'İkinci secde de aynı şekilde yapılır',
  ],
  isKeyStep: false,
};

const kaade: PrayerStep = {
  id: 'kaade',
  order: 11,
  title: 'Ka\'de (Oturuş)',
  arabicText: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
  transliteration:
    'Ettehiyyâtü lillâhi vesselevâtü vettayyibât. Esselâmü aleyke eyyühennebiyyü ve rahmetullâhi ve berekâtüh. Esselâmü aleynâ ve alâ ibâdillâhissâlihîn. Eşhedü en lâ ilâhe illallâh ve eşhedü enne Muhammeden abdühû ve resûlüh.',
  translation:
    'Bütün dualar, ibadetler ve güzel övgüler Allah\'a mahsustur. Ey Peygamber! Allah\'ın selamı, rahmeti ve bereketi üzerine olsun. Selam bizim üzerimize ve Allah\'ın salih kullarının üzerine olsun. Allah\'tan başka ilah olmadığına şehadet ederim ve Muhammed\'in O\'nun kulu ve elçisi olduğuna şehadet ederim.',
  description: 'İkinci rekatta oturularak Tahiyyat okunur',
  detailedDescription:
    'İkinci rekatın ikinci secdesinden sonra oturulur. Bu oturuşa "ka\'de" denir. Tahiyyat duası okunur. "Eşhedü en lâ ilâhe..." kısmında şehadet parmağı kaldırılır. Son ka\'dede Tahiyyat\'tan sonra Salli-Barik duaları ve Rabbena duası da okunur.',
  positionEmoji: '🧘',
  positionColor: '#3F51B5',
  duration: 30,
  audioKey: 'tahiyyat',
  tips: [
    'Sol ayak yatırılır, sağ ayak dik tutulur (erkekler)',
    '"Eşhedü..." kısmında şehadet parmağı kaldırılır',
    'Son ka\'dede Salli-Barik de okunur',
    'Huşu ile okunur',
  ],
  isKeyStep: true,
};

const salliBarak: PrayerStep = {
  id: 'salli_barak',
  order: 12,
  title: 'Salli - Barik Duaları',
  arabicText:
    'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
  transliteration:
    'Allâhümme salli alâ Muhammedin ve alâ âli Muhammed. Kemâ salleyte alâ İbrâhîme ve alâ âli İbrâhîm. İnneke hamîdün mecîd. Allâhümme bârik alâ Muhammedin ve alâ âli Muhammed. Kemâ bârekte alâ İbrâhîme ve alâ âli İbrâhîm. İnneke hamîdün mecîd.',
  translation:
    'Allah\'ım! İbrahim\'e ve İbrahim\'in ailesine salat ettiğin gibi Muhammed\'e ve Muhammed\'in ailesine de salat et. Şüphesiz sen Hamid ve Mecid\'sin. Allah\'ım! İbrahim\'e ve İbrahim\'in ailesine bereket verdiğin gibi Muhammed\'e ve Muhammed\'in ailesine de bereket ver. Şüphesiz sen Hamid ve Mecid\'sin.',
  description: 'Son ka\'dede Tahiyyat\'tan sonra Salli ve Barik okunur',
  detailedDescription:
    'Son oturuşta Tahiyyat\'tan sonra Salli ve Barik duaları okunur. Bu dualar, Hz. Peygamber\'e (s.a.v.) salat ve selam getirmek için okunur. Peygamberimize salat getirmek, Müslümanların en önemli görevlerinden biridir. Ardından Rabbena duası okunur.',
  positionEmoji: '🧘',
  positionColor: '#3F51B5',
  duration: 25,
  audioKey: 'salli_barak',
  tips: [
    'Sadece son ka\'dede okunur',
    'Tahiyyat\'tan hemen sonra okunur',
    'Peygamberimize saygı ve sevginin ifadesidir',
    'Ardından Rabbena duası okunur',
  ],
  isKeyStep: false,
};

const rabbenaDuasi: PrayerStep = {
  id: 'rabbena',
  order: 13,
  title: 'Rabbena Duası',
  arabicText:
    'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
  transliteration:
    'Rabbenâ âtinâ fiddünyâ haseneten ve fil âhirati haseneten ve kınâ azâbennâr.',
  translation:
    'Rabbimiz! Bize dünyada iyilik ver, ahirette de iyilik ver ve bizi cehennem azabından koru.',
  description: 'Salli-Barik\'ten sonra Rabbena duası okunur',
  detailedDescription:
    'Salli ve Barik dualarından sonra Rabbena duası okunur. Bu dua, Kur\'an\'da geçen ve Peygamberimizin sık okuduğu bir duadır. Hem dünya hem ahiret için hayır istemektedir. Bu duadan sonra selam verilir.',
  positionEmoji: '🧘',
  positionColor: '#3F51B5',
  duration: 10,
  audioKey: 'rabbena',
  tips: [
    'Salli-Barik\'ten sonra okunur',
    'Kur\'an\'da geçen bir duadır',
    'Hem dünya hem ahiret için hayır istenir',
    'Bu duadan sonra selam verilir',
  ],
  isKeyStep: false,
};

const selam: PrayerStep = {
  id: 'selam',
  order: 14,
  title: 'Selam',
  arabicText: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
  transliteration: 'Esselâmü aleyküm ve rahmetullâh',
  translation: 'Allah\'ın rahmeti ve selamı üzerinize olsun',
  description: 'Önce sağa, sonra sola selam verilerek namaz bitirilir',
  detailedDescription:
    'Namazın sonunda önce sağ omuz üzerinden sağa, sonra sol omuz üzerinden sola "Esselâmü aleyküm ve rahmetullâh" diyerek selam verilir. Bu selam ile namaz tamamlanmış olur. Selam verirken meleklere ve yanımızdaki Müslümanlara selam verildiği düşünülür.',
  positionEmoji: '↩️',
  positionColor: '#009688',
  duration: 10,
  audioKey: 'selam',
  tips: [
    'Önce sağa, sonra sola selam verilir',
    'Her iki tarafa da selam verilmesi gerekir',
    'Selam ile namaz tamamlanır',
    'Selamdan sonra dua edilebilir',
  ],
  isKeyStep: true,
};

// ─── SABAH NAMAZI ─────────────────────────────────────────────────────────────

export const sabahNamezi: Prayer = {
  id: 'sabah',
  name: 'Sabah Namazı',
  arabicName: 'صَلَاةُ الْفَجْرِ',
  time: 'Fecr (Şafak)',
  timeRange: 'Tan yeri ağarmasından güneş doğumuna kadar',
  rakats: [
    { type: 'sunnet', count: 2, label: '2 Rekat Sünnet' },
    { type: 'farz', count: 2, label: '2 Rekat Farz' },
  ],
  totalRakats: 4,
  description:
    'Günün ilk namazı. Fecr vaktinde kılınır. 2 rekat sünnet, 2 rekat farzdır.',
  color: '#667eea',
  gradientColors: ['#667eea', '#764ba2'],
  icon: '🌅',
  importance:
    'Sabah namazı, günün en bereketli namazıdır. Peygamberimiz (s.a.v.) "Sabah namazının iki rekatlık sünneti, dünya ve içindekilerden daha hayırlıdır" buyurmuştur.',
  virtues: [
    'Günün en bereketli namazıdır',
    'Melekler sabah namazında hazır bulunur',
    'Sabah namazını kılan Allah\'ın himayesindedir',
    'Cehennemden koruma kalkanıdır',
  ],
  steps: [
    { ...niyet, id: 'sabah_niyet', title: 'Sabah Namazına Niyet', arabicText: 'نَوَيْتُ أَنْ أُصَلِّيَ صَلَاةَ الصُّبْحِ', transliteration: 'Neveytu en usalliye salâtes-subhi...', translation: 'Sabah namazını kılmaya niyet ettim...' },
    { ...iftitahTekbiri, id: 'sabah_iftitah' },
    { ...senaOkuma, id: 'sabah_sena' },
    { ...euzu, id: 'sabah_euzu' },
    { ...fatihaSuresi, id: 'sabah_fatiha' },
    { ...zamSuresi, id: 'sabah_zam' },
    { ...ruku, id: 'sabah_ruku' },
    { ...kavme, id: 'sabah_kavme' },
    { ...secde, id: 'sabah_secde1', title: 'Birinci Secde' },
    { ...celse, id: 'sabah_celse' },
    { ...secde, id: 'sabah_secde2', title: 'İkinci Secde', order: 10 },
    {
      id: 'sabah_2rekat',
      order: 11,
      title: 'İkinci Rekat',
      description: 'Birinci rekattan sonra ayağa kalkılır',
      detailedDescription: 'İkinci secdenin ardından "Allahu Ekber" diyerek ayağa kalkılır. İkinci rekatta Besmele ile başlanır, Fatiha ve zam sure okunur. Rükû ve secdeler yapılır.',
      positionEmoji: '🧍',
      positionColor: '#4CAF50',
      duration: 5,
      tips: ['Ayağa kalkarken "Allahu Ekber" denir', 'İkinci rekatta Eûzü okunmaz', 'Besmele ile başlanır'],
      isKeyStep: false,
    },
    { ...kaade, id: 'sabah_kaade', order: 12 },
    { ...salliBarak, id: 'sabah_salli', order: 13 },
    { ...rabbenaDuasi, id: 'sabah_rabbena', order: 14 },
    { ...selam, id: 'sabah_selam', order: 15 },
  ],
};

// ─── ÖĞLE NAMAZI ─────────────────────────────────────────────────────────────

export const ogleNamezi: Prayer = {
  id: 'ogle',
  name: 'Öğle Namazı',
  arabicName: 'صَلَاةُ الظُّهْرِ',
  time: 'Zuhr (Öğle)',
  timeRange: 'Güneşin tepe noktasından ikindi vaktine kadar',
  rakats: [
    { type: 'sunnet', count: 4, label: '4 Rekat İlk Sünnet' },
    { type: 'farz', count: 4, label: '4 Rekat Farz' },
    { type: 'sunnet', count: 2, label: '2 Rekat Son Sünnet' },
  ],
  totalRakats: 10,
  description:
    'Günün ortasında kılınan namaz. 4 rekat sünnet, 4 rekat farz, 2 rekat sünnetten oluşur.',
  color: '#f093fb',
  gradientColors: ['#f093fb', '#f5576c'],
  icon: '☀️',
  importance:
    'Öğle namazı, günün en yoğun saatinde Allah\'ı hatırlamak için kılınır. Hz. Peygamber öğle namazına büyük önem vermiştir.',
  virtues: [
    'Günün ortasında Allah\'ı hatırlatır',
    'İş hayatında manevi denge sağlar',
    'Günahların affına vesile olur',
    'Bereket kapılarını açar',
  ],
  steps: [
    { ...niyet, id: 'ogle_niyet', title: 'Öğle Namazına Niyet' },
    { ...iftitahTekbiri, id: 'ogle_iftitah' },
    { ...senaOkuma, id: 'ogle_sena' },
    { ...euzu, id: 'ogle_euzu' },
    { ...fatihaSuresi, id: 'ogle_fatiha' },
    { ...zamSuresi, id: 'ogle_zam' },
    { ...ruku, id: 'ogle_ruku' },
    { ...kavme, id: 'ogle_kavme' },
    { ...secde, id: 'ogle_secde1', title: 'Birinci Secde' },
    { ...celse, id: 'ogle_celse' },
    { ...secde, id: 'ogle_secde2', title: 'İkinci Secde', order: 10 },
    {
      id: 'ogle_kaade_evvel',
      order: 11,
      title: 'Birinci Ka\'de (Tahiyyat)',
      arabicText: kaade.arabicText,
      transliteration: kaade.transliteration,
      translation: kaade.translation,
      description: 'İkinci rekattan sonra oturularak Tahiyyat okunur',
      detailedDescription: '4 rekatlı namazlarda ikinci rekattan sonra oturulur ve sadece Tahiyyat okunur. Salli-Barik okunmaz. Ardından 3. rekate kalkılır.',
      positionEmoji: '🧘',
      positionColor: '#3F51B5',
      duration: 20,
      tips: ['Sadece Tahiyyat okunur', 'Salli-Barik okunmaz', 'Ardından 3. rekate kalkılır'],
      isKeyStep: true,
    },
    {
      id: 'ogle_3_4_rekat',
      order: 12,
      title: '3. ve 4. Rekat',
      description: '3. ve 4. rekatlarda sadece Fatiha okunur',
      detailedDescription: '3. ve 4. rekatlarda Besmele ile Fatiha okunur, zam sure okunmaz. Rükû ve secdeler yapılır. Son rekattan sonra son ka\'deye oturulur.',
      positionEmoji: '🧍',
      positionColor: '#4CAF50',
      duration: 60,
      tips: ['3. ve 4. rekatlarda zam sure okunmaz', 'Sadece Fatiha okunur', 'Rükû ve secdeler aynı şekilde yapılır'],
      isKeyStep: false,
    },
    { ...kaade, id: 'ogle_kaade_ahir', order: 13, title: 'Son Ka\'de (Tahiyyat)' },
    { ...salliBarak, id: 'ogle_salli', order: 14 },
    { ...rabbenaDuasi, id: 'ogle_rabbena', order: 15 },
    { ...selam, id: 'ogle_selam', order: 16 },
  ],
};

// ─── İKİNDİ NAMAZI ───────────────────────────────────────────────────────────

export const ikindiNamezi: Prayer = {
  id: 'ikindi',
  name: 'İkindi Namazı',
  arabicName: 'صَلَاةُ الْعَصْرِ',
  time: 'Asr (İkindi)',
  timeRange: 'Öğleden sonra gölge uzayınca güneş batımına kadar',
  rakats: [
    { type: 'sunnet', count: 4, label: '4 Rekat Sünnet' },
    { type: 'farz', count: 4, label: '4 Rekat Farz' },
  ],
  totalRakats: 8,
  description:
    'Öğleden sonra kılınan namaz. 4 rekat sünnet, 4 rekat farzdır.',
  color: '#4facfe',
  gradientColors: ['#4facfe', '#00f2fe'],
  icon: '🌤️',
  importance:
    'İkindi namazı, Kur\'an\'da özellikle vurgulanan "orta namaz"dır. Allah Teala "Namazlara ve orta namaza devam edin" buyurmuştur.',
  virtues: [
    'Kur\'an\'da özellikle vurgulanan "orta namaz"dır',
    'Melekler ikindi namazında toplanır',
    'Kaçırılmaması için özellikle dikkat edilmeli',
    'Günün ikinci yarısını bereketlendirir',
  ],
  steps: [
    { ...niyet, id: 'ikindi_niyet', title: 'İkindi Namazına Niyet' },
    { ...iftitahTekbiri, id: 'ikindi_iftitah' },
    { ...senaOkuma, id: 'ikindi_sena' },
    { ...euzu, id: 'ikindi_euzu' },
    { ...fatihaSuresi, id: 'ikindi_fatiha' },
    { ...zamSuresi, id: 'ikindi_zam' },
    { ...ruku, id: 'ikindi_ruku' },
    { ...kavme, id: 'ikindi_kavme' },
    { ...secde, id: 'ikindi_secde1', title: 'Birinci Secde' },
    { ...celse, id: 'ikindi_celse' },
    { ...secde, id: 'ikindi_secde2', title: 'İkinci Secde', order: 10 },
    {
      id: 'ikindi_kaade_evvel',
      order: 11,
      title: 'Birinci Ka\'de',
      description: 'İkinci rekattan sonra Tahiyyat okunur',
      detailedDescription: 'İkinci rekattan sonra oturulur ve Tahiyyat okunur. Ardından 3. rekate kalkılır.',
      positionEmoji: '🧘',
      positionColor: '#3F51B5',
      duration: 20,
      tips: ['Sadece Tahiyyat okunur', '3. rekate kalkılır'],
      isKeyStep: false,
    },
    {
      id: 'ikindi_3_4_rekat',
      order: 12,
      title: '3. ve 4. Rekat',
      description: '3. ve 4. rekatlarda sadece Fatiha okunur',
      detailedDescription: '3. ve 4. rekatlarda sadece Fatiha okunur. Rükû ve secdeler yapılır.',
      positionEmoji: '🧍',
      positionColor: '#4CAF50',
      duration: 60,
      tips: ['Zam sure okunmaz', 'Sadece Fatiha okunur'],
      isKeyStep: false,
    },
    { ...kaade, id: 'ikindi_kaade_ahir', order: 13, title: 'Son Ka\'de' },
    { ...salliBarak, id: 'ikindi_salli', order: 14 },
    { ...rabbenaDuasi, id: 'ikindi_rabbena', order: 15 },
    { ...selam, id: 'ikindi_selam', order: 16 },
  ],
};

// ─── AKŞAM NAMAZI ─────────────────────────────────────────────────────────────

export const aksamNamezi: Prayer = {
  id: 'aksam',
  name: 'Akşam Namazı',
  arabicName: 'صَلَاةُ الْمَغْرِبِ',
  time: 'Mağrib (Akşam)',
  timeRange: 'Güneş battıktan sonra şafak kaybolana kadar',
  rakats: [
    { type: 'farz', count: 3, label: '3 Rekat Farz' },
    { type: 'sunnet', count: 2, label: '2 Rekat Sünnet' },
  ],
  totalRakats: 5,
  description:
    'Güneş battıktan sonra kılınan namaz. 3 rekat farz, 2 rekat sünnetten oluşur.',
  color: '#fa709a',
  gradientColors: ['#fa709a', '#fee140'],
  icon: '🌇',
  importance:
    'Akşam namazı, günün kapanışında Allah\'a şükür namazıdır. Vakti kısa olduğu için dikkat edilmesi gereken bir namazdır.',
  virtues: [
    'Günün kapanışında Allah\'a şükür',
    'Vakti kısa olduğu için özen gösterilmeli',
    'Aile ile birlikte kılınması tavsiye edilir',
    'Akşam bereketinin anahtarıdır',
  ],
  steps: [
    { ...niyet, id: 'aksam_niyet', title: 'Akşam Namazına Niyet' },
    { ...iftitahTekbiri, id: 'aksam_iftitah' },
    { ...senaOkuma, id: 'aksam_sena' },
    { ...euzu, id: 'aksam_euzu' },
    { ...fatihaSuresi, id: 'aksam_fatiha' },
    { ...zamSuresi, id: 'aksam_zam' },
    { ...ruku, id: 'aksam_ruku' },
    { ...kavme, id: 'aksam_kavme' },
    { ...secde, id: 'aksam_secde1', title: 'Birinci Secde' },
    { ...celse, id: 'aksam_celse' },
    { ...secde, id: 'aksam_secde2', title: 'İkinci Secde', order: 10 },
    {
      id: 'aksam_kaade_evvel',
      order: 11,
      title: 'Birinci Ka\'de',
      description: 'İkinci rekattan sonra Tahiyyat okunur',
      detailedDescription: 'Akşam namazı 3 rekatlı olduğu için ikinci rekattan sonra oturulur ve Tahiyyat okunur. Ardından 3. rekate kalkılır.',
      positionEmoji: '🧘',
      positionColor: '#3F51B5',
      duration: 20,
      tips: ['Sadece Tahiyyat okunur', '3. rekate kalkılır'],
      isKeyStep: false,
    },
    {
      id: 'aksam_3rekat',
      order: 12,
      title: '3. Rekat',
      description: '3. rekatta sadece Fatiha okunur',
      detailedDescription: '3. rekatta Besmele ile Fatiha okunur, zam sure okunmaz. Rükû ve secdeler yapılır. Ardından son ka\'deye oturulur.',
      positionEmoji: '🧍',
      positionColor: '#4CAF50',
      duration: 30,
      tips: ['Zam sure okunmaz', 'Sadece Fatiha okunur'],
      isKeyStep: false,
    },
    { ...kaade, id: 'aksam_kaade_ahir', order: 13, title: 'Son Ka\'de' },
    { ...salliBarak, id: 'aksam_salli', order: 14 },
    { ...rabbenaDuasi, id: 'aksam_rabbena', order: 15 },
    { ...selam, id: 'aksam_selam', order: 16 },
  ],
};

// ─── YATSI NAMAZI ─────────────────────────────────────────────────────────────

export const yatsiNamezi: Prayer = {
  id: 'yatsi',
  name: 'Yatsı Namazı',
  arabicName: 'صَلَاةُ الْعِشَاءِ',
  time: 'İşa (Yatsı)',
  timeRange: 'Akşam şafağı kaybolunca sabah namazına kadar',
  rakats: [
    { type: 'sunnet', count: 4, label: '4 Rekat İlk Sünnet' },
    { type: 'farz', count: 4, label: '4 Rekat Farz' },
    { type: 'sunnet', count: 2, label: '2 Rekat Son Sünnet' },
    { type: 'vitir', count: 3, label: '3 Rekat Vitir' },
  ],
  totalRakats: 13,
  description:
    'Günün son namazı. 4 rekat sünnet, 4 rekat farz, 2 rekat sünnet ve 3 rekat vitirden oluşur.',
  color: '#30cfd0',
  gradientColors: ['#30cfd0', '#330867'],
  icon: '🌙',
  importance:
    'Yatsı namazı, günün son namazıdır. Vitir namazı yatsıdan sonra kılınır ve vaciptir. Peygamberimiz vitiri hiç terk etmemiştir.',
  virtues: [
    'Günün son namazıdır',
    'Vitir namazı vaciptir',
    'Gece ibadetinin başlangıcıdır',
    'Günahların affına büyük vesile',
  ],
  steps: [
    { ...niyet, id: 'yatsi_niyet', title: 'Yatsı Namazına Niyet' },
    { ...iftitahTekbiri, id: 'yatsi_iftitah' },
    { ...senaOkuma, id: 'yatsi_sena' },
    { ...euzu, id: 'yatsi_euzu' },
    { ...fatihaSuresi, id: 'yatsi_fatiha' },
    { ...zamSuresi, id: 'yatsi_zam' },
    { ...ruku, id: 'yatsi_ruku' },
    { ...kavme, id: 'yatsi_kavme' },
    { ...secde, id: 'yatsi_secde1', title: 'Birinci Secde' },
    { ...celse, id: 'yatsi_celse' },
    { ...secde, id: 'yatsi_secde2', title: 'İkinci Secde', order: 10 },
    {
      id: 'yatsi_kaade_evvel',
      order: 11,
      title: 'Birinci Ka\'de',
      description: 'İkinci rekattan sonra Tahiyyat okunur',
      detailedDescription: 'İkinci rekattan sonra oturulur ve Tahiyyat okunur. Ardından 3. rekate kalkılır.',
      positionEmoji: '🧘',
      positionColor: '#3F51B5',
      duration: 20,
      tips: ['Sadece Tahiyyat okunur', '3. rekate kalkılır'],
      isKeyStep: false,
    },
    {
      id: 'yatsi_3_4_rekat',
      order: 12,
      title: '3. ve 4. Rekat',
      description: '3. ve 4. rekatlarda sadece Fatiha okunur',
      detailedDescription: '3. ve 4. rekatlarda sadece Fatiha okunur. Rükû ve secdeler yapılır.',
      positionEmoji: '🧍',
      positionColor: '#4CAF50',
      duration: 60,
      tips: ['Zam sure okunmaz', 'Sadece Fatiha okunur'],
      isKeyStep: false,
    },
    { ...kaade, id: 'yatsi_kaade_ahir', order: 13, title: 'Son Ka\'de' },
    { ...salliBarak, id: 'yatsi_salli', order: 14 },
    { ...rabbenaDuasi, id: 'yatsi_rabbena', order: 15 },
    { ...selam, id: 'yatsi_selam', order: 16 },
    {
      id: 'vitir_bilgi',
      order: 17,
      title: 'Vitir Namazı',
      arabicText: 'صَلَاةُ الْوِتْرِ',
      transliteration: 'Salâtü\'l-Vitr',
      translation: 'Vitir Namazı',
      description: 'Yatsıdan sonra 3 rekat vitir namazı kılınır',
      detailedDescription: 'Vitir namazı vaciptir. 3 rekattır. İlk iki rekat normal kılınır. 3. rekatta Fatiha ve zam sureden sonra eller kulak hizasına kaldırılarak "Allahu Ekber" denir ve Kunut duası okunur. Ardından rükû ve secdeler yapılır.',
      positionEmoji: '🌙',
      positionColor: '#330867',
      duration: 120,
      tips: ['Vitir vaciptir, terk edilmemeli', '3. rekatta Kunut duası okunur', 'Kunut bilmeyenler "Rabbena" okuyabilir'],
      isKeyStep: true,
    },
  ],
};

// ─── ALL PRAYERS EXPORT ───────────────────────────────────────────────────────

export const ALL_PRAYERS: Prayer[] = [
  sabahNamezi,
  ogleNamezi,
  ikindiNamezi,
  aksamNamezi,
  yatsiNamezi,
];

export const getPrayerById = (id: string): Prayer | undefined => {
  return ALL_PRAYERS.find((p) => p.id === id);
};

export const getPrayerColor = (id: string): string => {
  const prayer = getPrayerById(id);
  return prayer?.color ?? '#4CAF50';
};

export const getPrayerGradient = (id: string): [string, string] => {
  const prayer = getPrayerById(id);
  return prayer?.gradientColors ?? ['#4CAF50', '#2E7D32'];
};