// What each place page says. Rules for editing:
// - Every religious statement carries its source. Hadith come from Bukhari and Muslim (or Ibn Majah where the
//   narration is graded sahih). Retell a hadith in plain words; do not copy a published translation.
// - `ar` must be the exact Uthmani text from quran.com. `meaning` is a plain-English meaning, not a translation to quote.
// - Where a site is known only from the books of seerah or from local tradition, say so in `known`.
// - Nothing here may suggest that visiting a site is a rite of Umrah when it is not. No Hajj packages, no prices.
// - Museums: only what the museum or an official Saudi source says. No opening hours (they change).

export interface Para {
  text: string
  /** e.g. 'Bukhari 3364', 'Muslim 450', 'Ibn Majah 1412' */
  refs?: string[]
}

export interface Story {
  story: Para[]
  /** `part` when only some of the ayah is quoted. */
  ayah?: { ar: string; meaning: string; ref: string; part?: boolean }
  /** How we know this is the place, when the hadith collections do not name it. */
  known?: string
  visit: string
  /** Official or source page (museums). */
  link?: { href: string; label: string }
  /** Words for Google Maps. */
  map: string
  /** What the second photo shows, when /discover/<slug>-2.webp exists. */
  secondAlt?: string
}

export const stories: Record<string, Story> = {
  // ------------------------------------------------------------------ Makkah
  'masjid-al-haram': {
    story: [
      { text: 'Ibrahim and his son Ismail, peace be upon them, raised the Kaaba together. Ismail brought the stones and Ibrahim built, and as they worked they asked Allah to accept it from them.', refs: ['Bukhari 3364'] },
      { text: 'Abu Dharr once asked which mosque was the first on earth. The Prophet ﷺ said Masjid al-Haram, then Masjid al-Aqsa, with forty years between them.', refs: ['Bukhari 3366'] },
      { text: 'When the Prophet ﷺ came back to Makkah at the conquest, 360 idols stood around the Kaaba. He struck them with a stick, reciting that the truth had come and falsehood had vanished.', refs: ['Bukhari 2478', 'Qur’an 17:81'] },
    ],
    ayah: { ar: 'إِنَّ أَوَّلَ بَيْتٍ وُضِعَ لِلنَّاسِ لَلَّذِى بِبَكَّةَ مُبَارَكًا وَهُدًى لِّلْعَـٰلَمِينَ', meaning: 'The first House set up for people is the one at Bakkah: blessed, and a guidance for all the worlds.', ref: 'Qur’an 3:96' },
    visit: 'This is where you make tawaf and complete your Umrah. Book your Umrah permit in the Nusuk app before you arrive.',
    map: 'Masjid al-Haram, Makkah',
  },
  'safa-and-marwah': {
    story: [
      { text: 'Hajar was in an empty valley with her baby, Ismail, and their water had run out. She climbed Safa and looked for anyone who could help. She ran through the valley, climbed Marwah and looked again. She did this seven times. The Prophet ﷺ said that this is why people walk between them.', refs: ['Bukhari 3364'] },
      { text: 'Safa is also where the Prophet ﷺ called the clans of Quraysh together and warned them openly. He asked if they would believe him if he told them an army was in the valley. They said yes, because they had only ever known him to tell the truth.', refs: ['Bukhari 4770'] },
    ],
    ayah: { ar: 'إِنَّ ٱلصَّفَا وَٱلْمَرْوَةَ مِن شَعَآئِرِ ٱللَّهِ', meaning: 'Safa and Marwah are among the symbols of Allah.', ref: 'Qur’an 2:158', part: true },
    visit: 'Both hills are now inside Masjid al-Haram. Walking between them seven times, from Safa to Marwah, is the sa’i of every Umrah. Part of the rock of Safa can still be seen where you begin.',
    map: 'Safa and Marwah, Masjid al-Haram, Makkah',
    secondAlt: 'The bare rock of Safa, kept in view inside the mosque',
  },
  zamzam: {
    story: [
      { text: 'Hajar ran between Safa and Marwah seven times, looking for help for her thirsty baby. After the last time she heard a voice, and at the place of Zamzam she saw an angel digging the earth until water flowed. She cupped it with her hands and filled her water-skin. The Prophet ﷺ prayed for mercy on her and said that if she had let it run, Zamzam would have been a flowing stream.', refs: ['Bukhari 3364'] },
      { text: 'Jibril washed the chest of the Prophet ﷺ with Zamzam before taking him up through the heavens.', refs: ['Bukhari 349'] },
      { text: 'When Abu Dharr came to Makkah looking for the Prophet ﷺ, he lived on Zamzam alone for thirty days. The Prophet ﷺ told him that it is blessed, and that it serves as food.', refs: ['Muslim 2473'] },
    ],
    ayah: { ar: 'رَّبَّنَآ إِنِّىٓ أَسْكَنتُ مِن ذُرِّيَّتِى بِوَادٍ غَيْرِ ذِى زَرْعٍ عِندَ بَيْتِكَ ٱلْمُحَرَّمِ', meaning: 'Ibrahim prayed: our Lord, I have settled some of my family in a valley with no crops, beside Your Sacred House.', ref: 'Qur’an 14:37', part: true },
    visit: 'You drink Zamzam from the taps and coolers throughout the mosque. The well itself is not open to visitors. The old well-head in this photo is in the Two Holy Mosques Architecture Exhibition.',
    map: 'Masjid al-Haram, Makkah',
  },
  'maqam-ibrahim': {
    story: [
      { text: 'When the walls of the Kaaba grew high, Ismail brought this stone for his father. Ibrahim stood on it and kept building while Ismail handed him the stones.', refs: ['Bukhari 3364'] },
      { text: 'Umar told the Prophet ﷺ that he wished they could take the station of Ibrahim as a place of prayer, and Allah revealed the verse below.', refs: ['Bukhari 402'] },
      { text: 'On his Farewell Hajj, the Prophet ﷺ finished his tawaf, recited that verse and prayed two rak’ahs with the Maqam between him and the Kaaba.', refs: ['Muslim 1218'] },
    ],
    ayah: { ar: 'وَٱتَّخِذُوا۟ مِن مَّقَامِ إِبْرَٰهِـۧمَ مُصَلًّى', meaning: 'Take the station of Ibrahim as a place of prayer.', ref: 'Qur’an 2:125', part: true },
    visit: 'Pray your two rak’ahs after tawaf behind it if there is room, or anywhere in the mosque if there is not. The Sunnah here is to pray, not to touch or kiss the case.',
    map: 'Maqam Ibrahim, Masjid al-Haram, Makkah',
  },
  'cave-of-hira': {
    story: [
      { text: 'Before revelation, the Prophet ﷺ came to love being alone. He would take food to this cave, worship for many nights, then go home to Khadijah and take more.', refs: ['Bukhari 3'] },
      { text: 'Then the angel came to him here and told him to read. He said he could not read. The angel pressed him tightly three times, then recited the first verses of Surah al-Alaq. He went home with his heart pounding and asked to be covered. Khadijah told him that Allah would never disgrace him, because he kept family ties, helped the poor and looked after his guests.', refs: ['Bukhari 3'] },
    ],
    ayah: { ar: 'ٱقْرَأْ بِٱسْمِ رَبِّكَ ٱلَّذِى خَلَقَ ۝ خَلَقَ ٱلْإِنسَـٰنَ مِنْ عَلَقٍ ۝ ٱقْرَأْ وَرَبُّكَ ٱلْأَكْرَمُ ۝ ٱلَّذِى عَلَّمَ بِٱلْقَلَمِ ۝ عَلَّمَ ٱلْإِنسَـٰنَ مَا لَمْ يَعْلَمْ', meaning: 'Read, in the name of your Lord who created. He created man from a clinging clot. Read, and your Lord is the Most Generous, who taught by the pen. He taught man what he did not know.', ref: 'Qur’an 96:1-5' },
    visit: 'The cave is near the top of Jabal al-Nour and the climb is steep, so go early, wear good shoes and carry water. Climbing it is not part of Umrah, and no special prayer is taught for it. Hira Cultural District, at the foot of the mountain, tells the story without the climb.',
    map: 'Cave of Hira, Jabal al-Nour, Makkah',
    secondAlt: 'Visitors at the narrow entrance of the Cave of Hira',
  },
  'cave-of-thawr': {
    story: [
      { text: 'When they left Makkah for Madinah, the Prophet ﷺ and Abu Bakr stayed in a cave on this mountain for three nights. Abu Bakr’s son Abdullah spent his days among Quraysh and brought them the news after dark. Amir ibn Fuhayrah brought his sheep at night so that they had fresh milk.', refs: ['Bukhari 3905'] },
      { text: 'The people hunting them came so close that Abu Bakr said one look down would give them away. The Prophet ﷺ asked him what he thought of two people whose third is Allah.', refs: ['Bukhari 3653'] },
    ],
    ayah: { ar: 'إِذْ يَقُولُ لِصَـٰحِبِهِۦ لَا تَحْزَنْ إِنَّ ٱللَّهَ مَعَنَا', meaning: 'He said to his companion: do not grieve, Allah is with us.', ref: 'Qur’an 9:40', part: true },
    known: 'The well-known story of the spider’s web and the doves is not found in Bukhari or Muslim, so we have left it out.',
    visit: 'The climb is long and steep, and most groups see the mountain from the road below. Climbing it is not part of Umrah.',
    map: 'Jabal Thawr, Makkah',
  },
  hudaybiyah: {
    story: [
      { text: 'The Prophet ﷺ set out from Madinah for Umrah with around 1,400 Companions, and Quraysh stopped them here. When the well ran dry, he made wudu and poured the water back in, and there was enough for everyone and their animals.', refs: ['Bukhari 4150', 'Bukhari 2731'] },
      { text: 'Under a tree, the Companions gave him their pledge. He told them that they were the best people on earth.', refs: ['Bukhari 4154'] },
      { text: 'The treaty that followed sent them home without their Umrah that year. The Companions later said that this pledge, more than the conquest of Makkah, was the real victory.', refs: ['Bukhari 4150'] },
    ],
    ayah: { ar: 'لَّقَدْ رَضِىَ ٱللَّهُ عَنِ ٱلْمُؤْمِنِينَ إِذْ يُبَايِعُونَكَ تَحْتَ ٱلشَّجَرَةِ', meaning: 'Allah was pleased with the believers when they gave you their pledge under the tree.', ref: 'Qur’an 48:18', part: true },
    known: 'Nobody can point to the tree. One of the Companions who pledged under it said that when they came back a year later, they could not find it (Bukhari 4163).',
    visit: 'Hudaybiyah is west of Makkah, on the old road to Jeddah. The stone walls in the photo are the ruins of an old mosque.',
    map: 'Hudaybiyah Mosque, Makkah',
  },
  arafat: {
    story: [
      { text: 'On his Farewell Hajj, the Prophet ﷺ spoke to the people in the valley here. He told them that their lives and property were sacred, ended the blood feuds and interest of the days before Islam, and told them to fear Allah in how they treat women.', refs: ['Muslim 1218'] },
      { text: 'It was at Arafat, on a Friday, that Allah revealed that this religion was complete. A Jewish man told Umar that his people would have made that day a festival. Umar said he knew the day it was revealed, and the place.', refs: ['Bukhari 45'] },
    ],
    ayah: { ar: 'ٱلْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِى وَرَضِيتُ لَكُمُ ٱلْإِسْلَـٰمَ دِينًا', meaning: 'Today I have perfected your religion for you, completed My favour upon you, and chosen Islam as your religion.', ref: 'Qur’an 5:3', part: true },
    visit: 'Standing at Arafat belongs to Hajj, so at Umrah time there is no rite to perform here. The hill in the photo is Jabal al-Rahmah.',
    map: 'Mount Arafat, Makkah',
  },
  'masjid-al-bayah': {
    story: [
      { text: 'By night, at Aqabah in Mina, a group from Madinah pledged themselves to the Prophet ﷺ. Ubadah ibn al-Samit was there. They promised to worship Allah alone, not to steal, commit adultery, kill their children or slander, and not to disobey him in what is good.', refs: ['Bukhari 3892'] },
      { text: 'Ka’b ibn Malik was there too. He said he would not swap that night for having been at Badr, even though Badr is the one people talk about more.', refs: ['Bukhari 3889'] },
    ],
    ayah: { ar: 'وَٱلسَّـٰبِقُونَ ٱلْأَوَّلُونَ مِنَ ٱلْمُهَـٰجِرِينَ وَٱلْأَنصَارِ وَٱلَّذِينَ ٱتَّبَعُوهُم بِإِحْسَـٰنٍ رَّضِىَ ٱللَّهُ عَنْهُمْ وَرَضُوا۟ عَنْهُ', meaning: 'The first to lead the way, of the Muhajirun and the Ansar, and those who followed them in goodness: Allah is pleased with them and they are pleased with Him.', ref: 'Qur’an 9:100', part: true },
    known: 'The mosque came later, to mark the pledge. The sign at the site dates it to 144 AH (761 CE), under the caliph Abu Ja’far al-Mansur.',
    visit: 'The mosque stands near the Jamarat in Mina. It is a small, open building, so a short stop is enough.',
    map: 'Masjid al-Bayah, Mina, Makkah',
    secondAlt: 'The old mihrab of Masjid al-Bay’ah under a wide arch',
  },
  'masjid-al-jinn': {
    story: [
      { text: 'One night the Companions lost sight of the Prophet ﷺ and searched the valleys for him until morning. At dawn they saw him coming from the direction of Hira. He told them that a caller from the jinn had come to him, and that he had gone and recited the Qur’an to them. Then he showed them the traces of their fires.', refs: ['Muslim 450'] },
      { text: 'Another time a group of jinn heard him reciting at Fajr in Nakhlah. They went back to their people as believers, and Surah al-Jinn opens with their words.', refs: ['Bukhari 4921'] },
    ],
    ayah: { ar: 'إِنَّا سَمِعْنَا قُرْءَانًا عَجَبًا ۝ يَهْدِىٓ إِلَى ٱلرُّشْدِ فَـَٔامَنَّا بِهِۦ', meaning: 'We have heard an astonishing recitation. It guides to what is right, so we have believed in it.', ref: 'Qur’an 72:1-2', part: true },
    known: 'The hadith does not name this spot. The mosque marks it by local tradition.',
    visit: 'The mosque is in the city, close to al-Mu’alla cemetery, so the two are easy to see together.',
    map: 'Masjid al-Jinn, Makkah',
  },
  'al-mualla': {
    story: [
      { text: 'Khadijah was the wife who comforted the Prophet ﷺ on the first night of revelation. Jibril once told him to greet her from her Lord and from himself, and to give her the good news of a palace in Paradise with no noise in it and no tiredness.', refs: ['Bukhari 3820'] },
      { text: 'Aishah never met her, yet said she was more jealous of Khadijah than of any other wife, because the Prophet ﷺ spoke of her so often. When he slaughtered a sheep, he would send some of it to Khadijah’s friends.', refs: ['Bukhari 3818'] },
    ],
    known: 'That Khadijah is buried here comes from the books of seerah, not from Bukhari or Muslim.',
    visit: 'The Prophet ﷺ allowed us to visit graves (Muslim 977). Give salam to the people buried here and ask Allah to forgive them. We ask Allah for them, and we never ask them for anything.',
    map: 'Jannat al-Mualla, Makkah',
  },
  jiranah: {
    story: [
      { text: 'After the battle of Hunayn, the Prophet ﷺ stopped at Ji’ranah and shared out what had been gained. From here he made Umrah.', refs: ['Bukhari 1778'] },
      { text: 'It was one of four in his life: Hudaybiyah, when he was turned back, the Umrah of the following year, this one, and the one he made with his Hajj.', refs: ['Bukhari 1780'] },
    ],
    ayah: { ar: 'لَقَدْ نَصَرَكُمُ ٱللَّهُ فِى مَوَاطِنَ كَثِيرَةٍ ۙ وَيَوْمَ حُنَيْنٍ', meaning: 'Allah has helped you on many battlefields, and on the day of Hunayn.', ref: 'Qur’an 9:25', part: true },
    visit: 'Ji’ranah is outside the sacred boundary, north-east of the city. Pilgrims still enter ihram at the mosque here.',
    map: 'Masjid al-Jiranah, Makkah',
  },
  tanim: {
    story: [
      { text: 'Aishah came with the Prophet ﷺ on his Farewell Hajj, but her menses had begun and she could not make tawaf when everyone else did. When the Hajj was over, he sent her with her brother Abd al-Rahman to Tan’im. She made her Umrah from there, and he told her that it was in place of the one she had missed.', refs: ['Bukhari 1556', 'Bukhari 1784'] },
    ],
    ayah: { ar: 'وَأَتِمُّوا۟ ٱلْحَجَّ وَٱلْعُمْرَةَ لِلَّهِ', meaning: 'Complete the Hajj and the Umrah for Allah.', ref: 'Qur’an 2:196', part: true },
    visit: 'Tan’im is just outside the sacred boundary. People already in Makkah come here to enter ihram. If you are thinking of a second Umrah, ask the Shaykh with your group first.',
    map: 'Masjid Aisha, Tanim, Makkah',
  },
  'hira-cultural-district': {
    story: [
      { text: 'The district sits at the foot of Jabal al-Nour, below the cave where revelation began. Its Revelation Exhibition tells the story of the cave.' },
      { text: 'The Holy Quran Museum shows manuscripts from different eras and regions, with films and displays on how the Qur’an has been written down, taught and protected.' },
    ],
    ayah: { ar: 'إِنَّا نَحْنُ نَزَّلْنَا ٱلذِّكْرَ وَإِنَّا لَهُۥ لَحَـٰفِظُونَ', meaning: 'It is We who sent down the Reminder, and it is We who will guard it.', ref: 'Qur’an 15:9' },
    visit: 'The path up to the Cave of Hira starts here, so you can see both in one trip. Check the opening times before you go.',
    link: { href: 'https://hiradistrict.com/en/', label: 'Hira Cultural District' },
    map: 'Hira Cultural District, Makkah',
  },
  'two-holy-mosques-exhibition': {
    story: [
      { text: 'Seven halls hold pieces that were once part of the two mosques. There is a teak staircase for the Kaaba from about 1825, a gold-covered rain spout from 1857, and the Kaaba door ordered by King Abdulaziz in 1944.' },
      { text: 'One wooden pillar comes from the Kaaba as Abdullah ibn al-Zubayr rebuilt it in 685 CE. The Zamzam hall keeps the top of the old well, its pulley and a copper bucket.' },
      { text: 'There are also handwritten copies of the Qur’an from the libraries of both mosques, and photographs of Makkah and Madinah from 1881.' },
    ],
    ayah: { ar: 'إِنَّمَا يَعْمُرُ مَسَـٰجِدَ ٱللَّهِ مَنْ ءَامَنَ بِٱللَّهِ وَٱلْيَوْمِ ٱلْـَٔاخِرِ', meaning: 'The mosques of Allah are cared for by those who believe in Allah and the Last Day.', ref: 'Qur’an 9:18', part: true },
    visit: 'The exhibition is away from the Haram, so arrange transport and check the opening times before you go.',
    link: { href: 'https://saudipedia.com/en/exhibition-of-the-two-holy-mosques-architecture', label: 'Saudipedia' },
    map: 'Exhibition of the Two Holy Mosques Architecture, Makkah',
    secondAlt: 'A golden rain spout from the Kaaba in a glass case, with an old door behind it',
  },
  'clock-tower-museum': {
    story: [
      { text: 'The museum fills four floors of the Makkah clock tower. It starts with how the great clock was built, then shows how people have measured time, from water clocks to pocket watches.' },
      { text: 'The upper floors cover the sun, the earth and the moon, then the stars and galaxies. The visit ends on a terrace that looks down over Masjid al-Haram.' },
    ],
    ayah: { ar: 'يَسْـَٔلُونَكَ عَنِ ٱلْأَهِلَّةِ ۖ قُلْ هِىَ مَوَٰقِيتُ لِلنَّاسِ وَٱلْحَجِّ', meaning: 'They ask you about the new moons. Say: they mark times for people, and for Hajj.', ref: 'Qur’an 2:189', part: true },
    visit: 'The tower stands beside Masjid al-Haram. Plan your visit between prayers and check the opening times first.',
    link: { href: 'https://www.nusuk.sa/en/discover/makkah/1108/', label: 'Nusuk' },
    map: 'Clock Tower Museum, Makkah',
  },

  // ------------------------------------------------------------------ Madinah
  'masjid-an-nabawi': {
    story: [
      { text: 'When the Prophet ﷺ reached Madinah, his camel knelt on a yard where dates were dried. It belonged to two orphan boys, Suhail and Sahl. He asked them its price. The mosque was built there, and he carried the bricks along with everyone else.', refs: ['Bukhari 3906'] },
      { text: 'He used to give his sermons beside the trunk of a palm tree. When a pulpit was made for him, the trunk cried, and he went to it and passed his hand over it.', refs: ['Bukhari 3583'] },
      { text: 'He said that one prayer in this mosque is better than a thousand in any other, except Masjid al-Haram.', refs: ['Bukhari 1190'] },
      { text: 'When he was asked which mosque the verse below describes, he said: this mosque of yours.', refs: ['Muslim 1398'] },
    ],
    ayah: { ar: 'لَّمَسْجِدٌ أُسِّسَ عَلَى ٱلتَّقْوَىٰ مِنْ أَوَّلِ يَوْمٍ أَحَقُّ أَن تَقُومَ فِيهِ', meaning: 'A mosque founded on piety from its first day is more worthy for you to stand in.', ref: 'Qur’an 9:108', part: true },
    visit: 'Visiting Madinah is not a condition of Umrah, but few pilgrims would miss it. Arrive early for the prayers and spend as many of them here as you can.',
    map: 'Al Masjid an Nabawi, Madinah',
  },
  'masjid-quba': {
    story: [
      { text: 'Before going on to the centre of Madinah, the Prophet ﷺ stayed in Quba with Banu Amr ibn Awf and founded this mosque.', refs: ['Bukhari 3906'] },
      { text: 'He came back every Saturday, sometimes walking and sometimes riding, and prayed two rak’ahs.', refs: ['Bukhari 1193', 'Bukhari 1194'] },
      { text: 'He said that whoever purifies himself at home, then comes to Quba and prays in it, has a reward like that of an Umrah.', refs: ['Ibn Majah 1412'] },
    ],
    ayah: { ar: 'فِيهِ رِجَالٌ يُحِبُّونَ أَن يَتَطَهَّرُوا۟ ۚ وَٱللَّهُ يُحِبُّ ٱلْمُطَّهِّرِينَ', meaning: 'In it are people who love to purify themselves, and Allah loves those who purify themselves.', ref: 'Qur’an 9:108', part: true },
    visit: 'Make wudu at your hotel before you leave, so that you follow the hadith. Saturday morning is the day the Prophet ﷺ chose.',
    map: 'Quba Mosque, Madinah',
    secondAlt: 'Shade cloths over the courtyard of Masjid Quba, with a minaret behind',
  },
  rawdah: {
    story: [
      { text: 'The Prophet ﷺ said that the space between his house and his pulpit is a garden from the gardens of Paradise, and that his pulpit is upon his Basin.', refs: ['Bukhari 1196'] },
      { text: 'His house was the room of Aishah, beside the mosque. He died there and was buried there.', refs: ['Bukhari 1389'] },
      { text: 'Abu Bakr was buried beside him. Aishah had hoped to keep the last place for herself, but when Umar was dying and asked for it, she gave it to him.', refs: ['Bukhari 1392'] },
    ],
    ayah: { ar: 'إِنَّ ٱللَّهَ وَمَلَـٰٓئِكَتَهُۥ يُصَلُّونَ عَلَى ٱلنَّبِىِّ ۚ يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ صَلُّوا۟ عَلَيْهِ وَسَلِّمُوا۟ تَسْلِيمًا', meaning: 'Allah and His angels send blessings on the Prophet. You who believe, send blessings on him, and give him greetings of peace.', ref: 'Qur’an 33:56' },
    visit: 'You need a permit from the Nusuk app, and men and women have separate times. Stay calm in the queue, give salam to the Prophet ﷺ and his two Companions, and make your dua to Allah alone. The green dome in the photo stands over the room where they are buried.',
    map: 'Al Rawdah, Al Masjid an Nabawi, Madinah',
  },
  'al-baqi': {
    story: [
      { text: 'Aishah said that on her nights, the Prophet ﷺ would go out to al-Baqi in the last part of the night. He gave salam to the believers buried here and asked Allah to forgive them.', refs: ['Muslim 974a'] },
      { text: 'One night she followed him quietly. She saw him stand here for a long time and raise his hands three times. He told her that Jibril had come with a command from Allah to go to the people of al-Baqi and ask forgiveness for them. Then he taught her what to say to them.', refs: ['Muslim 974b'] },
    ],
    visit: 'Al-Baqi is right beside the Prophet’s Mosque. Opening times change, so ask your group leader. Give salam, ask Allah to forgive the people buried here, and do not ask them for anything.',
    map: 'Al Baqi Cemetery, Madinah',
  },
  'mount-uhud': {
    story: [
      { text: 'The Prophet ﷺ looked at Uhud and said that it is a mountain that loves us, and that we love it.', refs: ['Muslim 1393', 'Bukhari 4083'] },
      { text: 'When Quraysh came to fight here, he placed fifty archers under Abdullah ibn Jubayr and told them not to leave their post, whatever they saw. The enemy fled, and most of the archers ran down for the spoils. The battle turned, and seventy Muslims were killed.', refs: ['Bukhari 3039', 'Bukhari 4043'] },
      { text: 'Hamza, the uncle of the Prophet ﷺ, was one of them.', refs: ['Bukhari 4072'] },
    ],
    ayah: { ar: 'وَلَا تَحْسَبَنَّ ٱلَّذِينَ قُتِلُوا۟ فِى سَبِيلِ ٱللَّهِ أَمْوَٰتًۢا ۚ بَلْ أَحْيَآءٌ عِندَ رَبِّهِمْ يُرْزَقُونَ', meaning: 'Do not think of those killed in the way of Allah as dead. They are alive with their Lord, and provided for.', ref: 'Qur’an 3:169' },
    visit: 'The graves of the martyrs are inside a walled enclosure at the foot of the mountain, next to the small hill known as the archers’ hill. Give salam to them and make dua for them.',
    map: 'Uhud Martyrs Cemetery, Madinah',
    secondAlt: 'The open ground below Mount Uhud, seen from the archers’ hill',
  },
  'masjid-al-qiblatayn': {
    story: [
      { text: 'For sixteen or seventeen months in Madinah, the Prophet ﷺ prayed towards Jerusalem, while longing to face the Kaaba. Then Allah gave him the qiblah he loved.', refs: ['Bukhari 399'] },
      { text: 'A man who had prayed Asr with him passed some of the Ansar who were still praying towards Jerusalem. He told them what had happened, and they turned to the Kaaba in the middle of their prayer.', refs: ['Bukhari 399', 'Bukhari 40'] },
      { text: 'The news reached the people of Quba during Fajr, and they turned where they stood as well.', refs: ['Bukhari 403'] },
    ],
    ayah: { ar: 'فَوَلِّ وَجْهَكَ شَطْرَ ٱلْمَسْجِدِ ٱلْحَرَامِ', meaning: 'Turn your face towards Masjid al-Haram.', ref: 'Qur’an 2:144', part: true },
    known: 'Bukhari does not name the mosque where they turned. That it was this one comes from the books of seerah.',
    visit: 'The name means the mosque of the two qiblahs. It is a normal stop on a ziyarah morning in Madinah.',
    map: 'Masjid al-Qiblatayn, Madinah',
  },
  'dhul-hulayfah': {
    story: [
      { text: 'The Prophet ﷺ set Dhul-Hulayfah as the place where the people of Madinah enter ihram.', refs: ['Bukhari 1525'] },
      { text: 'He stopped his camel here and prayed, and Abdullah ibn Umar used to do the same.', refs: ['Bukhari 1532'] },
      { text: 'In this valley, al-Aqiq, he said that a messenger had come to him from his Lord in the night and told him to pray in this blessed valley.', refs: ['Bukhari 1534'] },
    ],
    ayah: { ar: 'وَأَتِمُّوا۟ ٱلْحَجَّ وَٱلْعُمْرَةَ لِلَّهِ', meaning: 'Complete the Hajj and the Umrah for Allah.', ref: 'Qur’an 2:196', part: true },
    visit: 'It is also called Abyar Ali. If you travel from Madinah to Makkah for Umrah, this is where you enter ihram and make your intention. There are showers, but it is easier to wash and change at your hotel.',
    map: 'Masjid Dhul Hulayfah, Madinah',
    secondAlt: 'White arches inside the mosque of Dhul-Hulayfah, framing the hills',
  },
  badr: {
    story: [
      { text: 'On the day of Badr the Muslims were a little over 300, and the army in front of them was a thousand. The Prophet ﷺ faced the qiblah, raised his hands and kept asking Allah for the help He had promised, until his cloak slipped from his shoulders. Abu Bakr put it back and held him.', refs: ['Muslim 1763', 'Bukhari 3957'] },
      { text: 'Allah sent angels to help them. Jibril later asked the Prophet ﷺ how he saw the people who fought at Badr. He said they were among the best of the Muslims. Jibril said the angels who were there are seen the same way.', refs: ['Muslim 1763', 'Bukhari 3992'] },
    ],
    ayah: { ar: 'وَلَقَدْ نَصَرَكُمُ ٱللَّهُ بِبَدْرٍ وَأَنتُمْ أَذِلَّةٌ', meaning: 'Allah helped you at Badr when you were weak.', ref: 'Qur’an 3:123', part: true },
    visit: 'Badr is a town of its own, well outside Madinah, so it needs most of a day. The martyrs are buried here. Give salam to them and make dua for them.',
    map: 'Badr, Al Madinah Province',
    secondAlt: 'A sand-covered mountain at Badr',
  },
  'masjid-al-ghamamah': {
    story: [
      { text: 'On the two Eids the Prophet ﷺ went out to the open prayer ground, the Musalla. He prayed first, then stood facing the people in their rows and spoke to them.', refs: ['Bukhari 956'] },
      { text: 'When the Najashi, the king of Abyssinia, died, the Prophet ﷺ told everyone the same day. He went out to the Musalla, lined them up in rows and prayed the funeral prayer for him.', refs: ['Bukhari 1245'] },
    ],
    known: 'That this mosque stands on part of that prayer ground comes from the historians of Madinah.',
    visit: 'It is a short walk from the Prophet’s Mosque, on the south-west side, and is at its best in the evening when the stone is lit.',
    map: 'Masjid al-Ghamamah, Madinah',
  },
  'the-trench': {
    story: [
      { text: 'When the tribes marched on Madinah, the Muslims dug a trench to defend it. The Prophet ﷺ came out on a cold morning, saw how tired and hungry the Muhajirun and the Ansar were, and prayed for them.', refs: ['Bukhari 4099'] },
      { text: 'A rock stopped the digging. He came down with a stone tied to his stomach from hunger, struck the rock, and it turned to sand. Jabir saw the state he was in and went home to cook a little barley and a young goat. The Prophet ﷺ invited all of them, and every one of them ate until he was full.', refs: ['Bukhari 4101'] },
      { text: 'Hudhayfah remembered one night of the siege for its violent wind and bitter cold.', refs: ['Muslim 1788'] },
    ],
    ayah: { ar: 'ٱذْكُرُوا۟ نِعْمَةَ ٱللَّهِ عَلَيْكُمْ إِذْ جَآءَتْكُمْ جُنُودٌ فَأَرْسَلْنَا عَلَيْهِمْ رِيحًا وَجُنُودًا لَّمْ تَرَوْهَا', meaning: 'Remember Allah’s favour to you, when armies came against you and We sent against them a wind, and forces you could not see.', ref: 'Qur’an 33:9', part: true },
    known: 'The trench can no longer be seen. The small mosques here, known as the Seven Mosques, were built later. Nothing in Bukhari or Muslim tells us to pray in each of them.',
    visit: 'Most groups stop here on the same morning as Quba, Qiblatayn and Uhud. The steps in the photo lead up to one of the small mosques.',
    map: 'The Seven Mosques, Madinah',
    secondAlt: 'The Mosque of Salman al-Farisi, built of dark stone, at the Seven Mosques',
  },
  'masjid-al-jumuah': {
    story: [
      { text: 'The Prophet ﷺ stayed in Quba when he first arrived, then rode on towards the place that became his mosque, with the people around him.', refs: ['Bukhari 3906'] },
      { text: 'The books of seerah say that he left on a Friday, and that the time for Jumu’ah came while he was with Banu Salim ibn Awf. He stopped and prayed it with them. The mosque marks that place.' },
    ],
    ayah: { ar: 'إِذَا نُودِىَ لِلصَّلَوٰةِ مِن يَوْمِ ٱلْجُمُعَةِ فَٱسْعَوْا۟ إِلَىٰ ذِكْرِ ٱللَّهِ وَذَرُوا۟ ٱلْبَيْعَ', meaning: 'When the call is made for the Friday prayer, go to the remembrance of Allah and leave your trading.', ref: 'Qur’an 62:9', part: true },
    known: 'The Jumu’ah itself is told in the books of seerah, not in Bukhari or Muslim.',
    visit: 'The mosque is close to Quba, so the two are easy to see together.',
    map: 'Masjid al-Jumuah, Madinah',
  },
  'masjid-al-ijabah': {
    story: [
      { text: 'The Prophet ﷺ passed the mosque of Banu Mu’awiyah, went in and prayed two rak’ahs, then made a long dua. He told his Companions that he had asked his Lord for three things. He asked that his ummah not be destroyed by famine, and that it not be destroyed by drowning. Both were granted. He asked that they not fight one another, and that was not granted.', refs: ['Muslim 2890'] },
    ],
    known: 'The mosque of Banu Mu’awiyah is the one known today as Masjid al-Ijabah, the mosque of the answered prayer.',
    visit: 'It is a working neighbourhood mosque, north of al-Baqi and not far from the Prophet’s Mosque.',
    map: 'Masjid al-Ijabah, Madinah',
  },
  'prophets-biography-museum': {
    story: [
      { text: 'The International Fair and Museum of the Prophet’s Biography opened in 2021 on the south side of the Prophet’s Mosque. It is run by the Muslim World League.' },
      { text: 'Models follow the route of his ﷺ migration from Makkah, and show how the two cities looked in his time. There are films in a cinema hall and more than 500 historical pieces. English is one of its languages.' },
    ],
    ayah: { ar: 'لَّقَدْ كَانَ لَكُمْ فِى رَسُولِ ٱللَّهِ أُسْوَةٌ حَسَنَةٌ', meaning: 'In the Messenger of Allah you have a beautiful example.', ref: 'Qur’an 33:21', part: true },
    visit: 'Good for a morning between prayers, and for families with older children. Check the opening times and book before you go.',
    link: { href: 'https://saudipedia.com/en/the-international-fair-and-museum-of-the-prophet%E2%80%99s-biography-and-islamic-civilization', label: 'Saudipedia' },
    map: 'International Fair and Museum of the Prophet’s Biography, Madinah',
  },
  'prophets-mosque-exhibition': {
    story: [
      { text: 'Models show the mosque as it was in the time of the Prophet ﷺ, then under the Rightly Guided Caliphs, and through each expansion since.' },
      { text: 'You can also see old pieces from the building, early photographs and drawings, and how its pulpit, mihrab, doors, domes and minarets were made. The exhibition is run by the authority that looks after the two mosques.' },
    ],
    ayah: { ar: 'فِى بُيُوتٍ أَذِنَ ٱللَّهُ أَن تُرْفَعَ وَيُذْكَرَ فِيهَا ٱسْمُهُۥ', meaning: 'In houses that Allah has allowed to be raised, and where His name is remembered.', ref: 'Qur’an 24:36', part: true },
    visit: 'It is just south of the Prophet’s Mosque. See it early in your stay, and you will notice far more each time you walk in to pray.',
    link: { href: 'https://www.spa.gov.sa/en/N2532705', label: 'Saudi Press Agency' },
    map: 'Prophet’s Mosque Architecture Exhibition, Madinah',
  },
  'dar-al-madinah-museum': {
    story: [
      { text: 'Dr Abdulaziz Kaki, a researcher born in Madinah, spent years recording the old city as it was rebuilt around the Prophet’s Mosque. His museum opened in 2011.' },
      { text: 'Its models show the houses around the mosque, the battles of Uhud and the Trench, and one large model of the whole city. If you want to picture the seerah on the ground, start here.' },
    ],
    ayah: { ar: 'وَٱلَّذِينَ تَبَوَّءُو ٱلدَّارَ وَٱلْإِيمَـٰنَ مِن قَبْلِهِمْ يُحِبُّونَ مَنْ هَاجَرَ إِلَيْهِمْ', meaning: 'Those who were already settled in the city, and in faith, love the people who come to them as migrants.', ref: 'Qur’an 59:9', part: true },
    visit: 'The museum is in Knowledge Economic City, in the east of Madinah near the Haramain train station. You will need transport, so confirm the opening times first.',
    link: { href: 'https://hajjumrahplanner.com/dar-al-madinah-museum/', label: 'Hajj and Umrah Planner' },
    map: 'Dar Al Madinah Museum, Madinah',
  },
  'as-safiyyah-museum': {
    story: [
      { text: 'As Safiyyah is a museum set in gardens, south of the Prophet’s Mosque on the way to Bab al-Salam. Its exhibitions are digital, and there is space outside to sit and rest.' },
      { text: 'There are places to eat here too, so it works well as a slow hour between prayers.' },
    ],
    visit: 'You can walk over from the mosque. Check the opening times first. The photo shows the courtyard of the Prophet’s Mosque, close to the museum.',
    link: { href: 'https://visitmadinahsa.com/en/destinations/as-safiyyah-museum-park', label: 'Visit Madinah' },
    map: 'As Safiyyah Museum and Park, Madinah',
  },
}

/** Where a source reference opens. */
export function refHref(ref: string): string {
  const [, book, n] = ref.match(/^(Bukhari|Muslim|Ibn Majah|Qur’an) (.+)$/) ?? []
  if (book === 'Qur’an') {
    const [surah, ayah] = n.split(':')
    return `https://quran.com/${surah}/${ayah}`
  }
  const slug = { Bukhari: 'bukhari', Muslim: 'muslim', 'Ibn Majah': 'ibnmajah' }[book]
  return `https://sunnah.com/${slug}:${n}`
}
