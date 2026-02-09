import { Book } from './types';

export const books: Book[] = [
  {
    id: '1',
    title: 'TABLE OF CONTENTS',
    fileName: '01 AA READ ME FIRST TABLE OF CONTENTS.pdf',
    category: 'Reference',
    tags: ['index', 'reference'],
    description: 'Table of contents for the collection'
  },
  {
    id: '2',
    title: '30 Lessons For Those Who Fast',
    fileName: '30 Lessons For Those Who Fast.pdf',
    category: 'Fiqh',
    subcategory: 'Fasting',
    tags: ['ramadan', 'fasting', 'ibadah'],
    description: 'Essential lessons on the rulings and etiquettes of fasting'
  },
  {
    id: '3',
    title: '33 Lessons For Every Muslim',
    fileName: '33 lessons for every muslim.pdf',
    category: 'General Islamic Knowledge',
    tags: ['basics', 'fundamentals', 'education'],
    description: 'Essential lessons every Muslim should know'
  },
  {
    id: '4',
    title: '80 Percent of Quranic Words',
    fileName: '80 percent of Quranic Words.pdf',
    category: 'Quran Studies',
    subcategory: 'Arabic Learning',
    tags: ['quran', 'arabic', 'vocabulary'],
    description: 'Learn the most common words in the Quran'
  },
  {
    id: '5',
    title: '100 Fabricated Hadith',
    fileName: '100 Fabricated Hadith.pdf',
    category: 'Hadith Sciences',
    tags: ['hadith', 'fabrications', 'weak narrations'],
    description: 'Awareness of commonly circulated fabricated hadiths'
  },
  {
    id: '6',
    title: '200 Hadith Benefits from Shaykh Sulayman al-Alwan',
    fileName: '200 Hadith Benefits from Shaykh Sulayman Ibn Nasir al-\'Alwan.pdf',
    category: 'Hadith Sciences',
    author: 'Shaykh Sulayman Ibn Nasir al-Alwan',
    tags: ['hadith', 'benefits', 'lessons'],
    description: 'Beneficial insights from 200 prophetic traditions'
  },
  {
    id: '7',
    title: 'A Brief Illustrated Guide to Understanding Islam',
    fileName: 'A brief illustratd guide to understanding islam.pdf',
    category: 'Dawah',
    tags: ['basics', 'introduction', 'illustrated'],
    description: 'An illustrated introduction to Islam for beginners'
  },
  {
    id: '8',
    title: 'A Call to Migrate from the Lands of the Disbelievers',
    fileName: 'a call to migrate from the lands of the disbelievers to the lands of the muslims.pdf',
    category: 'Fiqh',
    subcategory: 'Hijrah',
    tags: ['hijrah', 'migration', 'living in muslim lands'],
    description: 'Rulings on migration and living in Muslim lands'
  },
  {
    id: '9',
    title: 'A Concise Children\'s Encyclopedia on Islam',
    fileName: 'A concise Children_s Encyclopedia on Islam.pdf',
    category: 'Children\'s Education',
    tags: ['children', 'education', 'encyclopedia'],
    description: 'Islamic knowledge presented for young learners'
  },
  {
    id: '10',
    title: 'A Critical Analysis of the Modernists and Hadith Rejecters',
    fileName: 'a critical analysis of the Modernists And Hadith Rejecters.pdf',
    category: 'Aqeedah',
    subcategory: 'Refutations',
    tags: ['aqeedah', 'hadith', 'modernists', 'refutations'],
    description: 'Refuting those who reject authentic hadiths'
  },
  {
    id: '11',
    title: 'Adab Al-Mufrad',
    fileName: 'Adab Al-Mufrad - Imam Bukhari.pdf',
    category: 'Hadith Collections',
    author: 'Imam Bukhari',
    tags: ['hadith', 'manners', 'adab', 'bukhari'],
    description: 'Imam Bukhari\'s collection on Islamic manners and etiquette'
  },
  {
    id: '12',
    title: 'A Day in the House of the Messenger of Allah',
    fileName: 'A Day in the House of the Messenger of Allaah.pdf',
    category: 'Seerah',
    tags: ['prophet', 'seerah', 'daily life', 'sunnah'],
    description: 'The daily life and routine of Prophet Muhammad'
  },
  {
    id: '13',
    title: 'Adorning Knowledge with Actions',
    fileName: 'Adorning Knowledge with Actions.pdf',
    category: 'Seeking Knowledge',
    tags: ['knowledge', 'actions', 'implementation'],
    description: 'The importance of acting upon Islamic knowledge'
  },
  {
    id: '14',
    title: 'Advice for the Seeker of Knowledge',
    fileName: 'Advice for the Seeker of Knowledge.pdf',
    category: 'Seeking Knowledge',
    tags: ['knowledge', 'students', 'advice'],
    description: 'Guidance for those seeking Islamic knowledge'
  },
  {
    id: '15',
    title: 'Advice on Establishing an Islamic Home',
    fileName: 'Advice on Establishing an Islamic Home.pdf',
    category: 'Family & Marriage',
    tags: ['family', 'marriage', 'home', 'parenting'],
    description: 'Building a righteous Muslim household'
  },
  {
    id: '16',
    title: 'A Gift for the Barelwiyah',
    fileName: 'a gift for the bralwiyah.pdf',
    category: 'Aqeedah',
    subcategory: 'Refutations',
    tags: ['aqeedah', 'refutations', 'deviant sects'],
    description: 'Addressing the beliefs of the Barelwi sect'
  },
  {
    id: '17',
    title: 'A Guide for the New Muslim',
    fileName: 'A guide for the new Muslim.pdf',
    category: 'Dawah',
    tags: ['converts', 'new muslims', 'basics'],
    description: 'Essential guidance for new converts to Islam'
  },
  {
    id: '18',
    title: 'A Hand Through the Door for My New Sister',
    fileName: 'a hand through the door for my new sister.pdf',
    category: 'Dawah',
    tags: ['new muslims', 'women', 'converts'],
    description: 'Support and guidance for new Muslim women'
  },
  {
    id: '19',
    title: 'Ahmad Musa Jibril Twitter Gems',
    fileName: 'ahmad musa jibril twitter gems.pdf',
    category: 'General Islamic Knowledge',
    author: 'Ahmad Musa Jibril',
    tags: ['reminders', 'wisdom', 'contemporary'],
    description: 'Collection of beneficial Islamic reminders'
  },
  {
    id: '20',
    title: 'Al-Fawaid: A Collection of Wise Sayings',
    fileName: 'Al-FAWAID- Acollection of Wise sayings .pdf',
    category: 'Spirituality',
    author: 'Ibn al-Qayyim',
    tags: ['wisdom', 'spirituality', 'ibn al-qayyim'],
    description: 'Profound wisdom and insights from Ibn al-Qayyim'
  },
  {
    id: '21',
    title: 'Al-Hasan ibn Ali Biography',
    fileName: 'Al-Hasan ibn Ali Biography.pdf',
    category: 'Biographies',
    subcategory: 'Companions',
    tags: ['companions', 'sahaba', 'al-hasan'],
    description: 'Life of Al-Hasan ibn Ali, grandson of the Prophet'
  },
  {
    id: '22',
    title: 'Ali Ibn Abi Talib Volume 1',
    fileName: 'Ali-Ibn-Abi-Talib-Volume-1.pdf',
    category: 'Biographies',
    subcategory: 'Companions',
    tags: ['companions', 'sahaba', 'ali', 'caliphs'],
    description: 'Biography of Ali ibn Abi Talib - Part 1'
  },
  {
    id: '23',
    title: 'Ali Ibn Abi Talib Volume 2',
    fileName: 'Ali-Ibn-Abi-Talib-Volume-2.pdf',
    category: 'Biographies',
    subcategory: 'Companions',
    tags: ['companions', 'sahaba', 'ali', 'caliphs'],
    description: 'Biography of Ali ibn Abi Talib - Part 2'
  },
  {
    id: '24',
    title: 'Al Jannah Wa Naar (Paradise and Hellfire)',
    fileName: 'Al Jannah Wa Naar Dr Umar Sulaiman Al Ashqar.pdf',
    category: 'Aqeedah',
    subcategory: 'Hereafter',
    author: 'Dr. Umar Sulaiman Al-Ashqar',
    tags: ['paradise', 'hellfire', 'hereafter', 'aqeedah'],
    description: 'Detailed study of Paradise and Hellfire'
  },
  {
    id: '25',
    title: 'Allah\'s Governance on Earth',
    fileName: 'Allah Governance on Earth.pdf',
    category: 'Islamic Politics',
    tags: ['governance', 'politics', 'shariah'],
    description: 'Islamic perspective on governance and politics'
  },
  {
    id: '26',
    title: 'Alliance and Disavowal',
    fileName: 'alliance and disavowal.pdf',
    category: 'Aqeedah',
    tags: ['al-wala wal-bara', 'loyalty', 'aqeedah'],
    description: 'The Islamic concept of loyalty and disavowal'
  },
  {
    id: '27',
    title: 'Al-Tawfiq',
    fileName: 'al-tawfiq.pdf',
    category: 'Spirituality',
    tags: ['spirituality', 'success', 'tawfiq'],
    description: 'Attaining divine success and guidance'
  },
  {
    id: '28',
    title: 'Al Wala Wal Bara Part 1',
    fileName: 'Al Wala Wal Bara Part 1.pdf',
    category: 'Aqeedah',
    tags: ['al-wala wal-bara', 'loyalty', 'aqeedah'],
    description: 'Loyalty and disavowal in Islam - Part 1'
  },
  {
    id: '29',
    title: 'Al Wala Wal Bara Part 2',
    fileName: 'Al Wala wal Bara Part 2.pdf',
    category: 'Aqeedah',
    tags: ['al-wala wal-bara', 'loyalty', 'aqeedah'],
    description: 'Loyalty and disavowal in Islam - Part 2'
  },
  {
    id: '30',
    title: 'Al Wala Wal Bara Part 3',
    fileName: 'Al Wala Wal Bara Part 3.pdf',
    category: 'Aqeedah',
    tags: ['al-wala wal-bara', 'loyalty', 'aqeedah'],
    description: 'Loyalty and disavowal in Islam - Part 3'
  },
  {
    id: '31',
    title: 'A Message To Every Youth',
    fileName: 'A Message To Every Youth.pdf',
    category: 'General Islamic Knowledge',
    tags: ['youth', 'advice', 'guidance'],
    description: 'Islamic guidance specifically for young Muslims'
  },
  {
    id: '32',
    title: 'An Explanation of Riyadh al-Saliheen',
    fileName: 'An Explanation of Riyadh al-Saliheen.pdf',
    category: 'Hadith Collections',
    tags: ['hadith', 'riyadh al-saliheen', 'commentary'],
    description: 'Commentary on the Gardens of the Righteous'
  },
  {
    id: '33',
    title: 'An Introduction to Tajweed',
    fileName: 'an introduction to tajweed.pdf',
    category: 'Quran Studies',
    subcategory: 'Tajweed',
    tags: ['quran', 'tajweed', 'recitation'],
    description: 'Basics of proper Quranic recitation'
  },
  {
    id: '34',
    title: 'Appeal to Sense of Shame',
    fileName: 'Appeal to Sense of Shame.pdf',
    category: 'Spirituality',
    tags: ['spirituality', 'morality', 'heart'],
    description: 'Reviving modesty and shame in the heart'
  },
  {
    id: '35',
    title: 'Are We Forced or Do We Have Free Will',
    fileName: 'Are We Forced or do we have Free will.pdf',
    category: 'Aqeedah',
    subcategory: 'Qadr',
    tags: ['qadr', 'free will', 'predestination'],
    description: 'Understanding divine decree and human responsibility'
  },
  {
    id: '36',
    title: 'Ask Those Who Know',
    fileName: 'Ask Those Who Know.pdf',
    category: 'Seeking Knowledge',
    tags: ['knowledge', 'scholars', 'questions'],
    description: 'The importance of seeking knowledge from qualified scholars'
  },
  {
    id: '37',
    title: 'A Summary of Islamic Jurisprudence Volume 1',
    fileName: 'a-summary-of-islamic-jurisprudence-volume-1.pdf',
    category: 'Fiqh',
    tags: ['fiqh', 'jurisprudence', 'rulings'],
    description: 'Comprehensive summary of Islamic jurisprudence - Part 1'
  },
  {
    id: '38',
    title: 'A Summary of Islamic Jurisprudence Volume 2',
    fileName: 'a-summary-of-islamic-jurisprudence-volume-2.pdf',
    category: 'Fiqh',
    tags: ['fiqh', 'jurisprudence', 'rulings'],
    description: 'Comprehensive summary of Islamic jurisprudence - Part 2'
  },
  {
    id: '39',
    title: 'Atlas of the Islamic Conquests',
    fileName: 'Atlas of the islamic Conquests From the caliphate of Abu Bakr to the height of the Ottoman caliphate.pdf',
    category: 'Islamic History',
    tags: ['history', 'conquests', 'atlas', 'maps'],
    description: 'Historical atlas of Islamic conquests and expansion'
  },
  {
    id: '40',
    title: 'Atlas of The Quran: Places, Nations, Landmarks',
    fileName: 'Atlas of The Quran_ Places, Nations, Landmarks .pdf',
    category: 'Quran Studies',
    tags: ['quran', 'geography', 'atlas', 'maps'],
    description: 'Geographic reference for places mentioned in the Quran'
  },
  {
    id: '41',
    title: 'Authentic Interpretation of Dreams',
    fileName: 'Authentic Interpretation of the Dreams.pdf',
    category: 'General Islamic Knowledge',
    tags: ['dreams', 'interpretation', 'sleep'],
    description: 'Islamic perspective on dream interpretation'
  },
  {
    id: '42',
    title: 'Avoiding The Satanic Intellect',
    fileName: 'Avoiding The Satanic intellect.pdf',
    category: 'Spirituality',
    tags: ['spirituality', 'shaytan', 'intellect'],
    description: 'Protecting oneself from satanic whispers and deception'
  },
  {
    id: '43',
    title: 'Awakening from the Sleep of Heedlessness',
    fileName: 'Awakening from the Sleep of Headlessness.pdf',
    category: 'Spirituality',
    tags: ['spirituality', 'awakening', 'heedlessness'],
    description: 'Reviving spiritual awareness and consciousness'
  },
  {
    id: '44',
    title: 'Backbiting and Its Adverse Effects',
    fileName: 'Backbiting and Its Adverse Effects.pdf',
    category: 'Manners & Ethics',
    tags: ['manners', 'backbiting', 'gheebah', 'sins'],
    description: 'The prohibition and dangers of backbiting'
  },
  {
    id: '45',
    title: 'Beautiful Patience (Tafsir of Surah Yusuf) Part 1',
    fileName: 'Beautiful patience (Tafsir of Surah yusuf) Part 1.pdf',
    category: 'Quran Studies',
    subcategory: 'Tafsir',
    tags: ['tafsir', 'surah yusuf', 'patience'],
    description: 'Tafsir of Surah Yusuf focusing on patience - Part 1'
  },
  {
    id: '46',
    title: 'Beautiful Patience (Tafsir of Surah Yusuf) Part 2',
    fileName: 'Beautiful patience (Tafsir of Surah yusuf) Part 2.pdf',
    category: 'Quran Studies',
    subcategory: 'Tafsir',
    tags: ['tafsir', 'surah yusuf', 'patience'],
    description: 'Tafsir of Surah Yusuf focusing on patience - Part 2'
  },
  {
    id: '47',
    title: 'Belief in Allah',
    fileName: 'Belief in Allah In the Light of the Quran and Sunnah.pdf',
    category: 'Aqeedah',
    tags: ['aqeedah', 'tawheed', 'belief in allah'],
    description: 'Understanding belief in Allah from Quran and Sunnah'
  },
  {
    id: '48',
    title: 'Beneficial Knowledge',
    fileName: 'Beneficial Knowledge.pdf',
    category: 'Seeking Knowledge',
    tags: ['knowledge', 'benefit', 'implementation'],
    description: 'What constitutes truly beneficial Islamic knowledge'
  },
  {
    id: '49',
    title: 'Benefiting From Knowledge',
    fileName: 'Benefiting From Knowledge.pdf',
    category: 'Seeking Knowledge',
    tags: ['knowledge', 'benefit', 'implementation'],
    description: 'How to properly benefit from Islamic knowledge'
  },
  {
    id: '50',
    title: 'Be Patient - Paradise Will Be Yours',
    fileName: 'Be Patient _ Paradise Will Be Yours.pdf',
    category: 'Spirituality',
    tags: ['patience', 'paradise', 'sabr'],
    description: 'The virtues and rewards of patience'
  },
  {
    id: '51',
    title: 'Beware of Takfir',
    fileName: 'Beware of takfir.pdf',
    category: 'Aqeedah',
    tags: ['takfir', 'aqeedah', 'extremism'],
    description: 'Warning against hastiness in declaring others as disbelievers'
  },
  {
    id: '52',
    title: 'Bidah (Innovation)',
    fileName: 'Bidah (Innovation).pdf',
    category: 'Aqeedah',
    tags: ['bidah', 'innovation', 'sunnah'],
    description: 'Understanding and avoiding religious innovations'
  },
  {
    id: '53',
    title: 'Being True with Allah',
    fileName: 'Bieng True with Allah.pdf',
    category: 'Spirituality',
    tags: ['spirituality', 'sincerity', 'truthfulness'],
    description: 'Sincerity and truthfulness in worship'
  },
  {
    id: '54',
    title: 'Biographies of the Rightly-Guided Caliphs',
    fileName: 'Biographies of the Rightly-Guided Caliphs.pdf',
    category: 'Biographies',
    subcategory: 'Caliphs',
    tags: ['companions', 'caliphs', 'sahaba', 'history'],
    description: 'Lives of the four rightly-guided caliphs'
  },
  {
    id: '55',
    title: 'Biographies of the Companions',
    fileName: 'Biographies on the Companions of the Prophet.pdf',
    category: 'Biographies',
    subcategory: 'Companions',
    tags: ['companions', 'sahaba', 'history'],
    description: 'Life stories of the companions of Prophet Muhammad'
  },
  {
    id: '56',
    title: 'Biography of Abdullah ibn Umar',
    fileName: 'Biography of Abdullah ibn Umar .pdf',
    category: 'Biographies',
    subcategory: 'Companions',
    tags: ['companions', 'sahaba', 'abdullah ibn umar'],
    description: 'Life of Abdullah ibn Umar, a prominent companion'
  },
  {
    id: '57',
    title: 'Blind Following of Madhabs',
    fileName: 'Blind Following of Madhabs.pdf',
    category: 'Fiqh',
    tags: ['madhabs', 'taqleed', 'following'],
    description: 'Understanding proper following vs blind following'
  },
  {
    id: '58',
    title: 'Book of Knowledge',
    fileName: 'Book of knowledge.pdf',
    category: 'Seeking Knowledge',
    tags: ['knowledge', 'ilm', 'education'],
    description: 'Comprehensive guide to Islamic knowledge'
  },
  {
    id: '59',
    title: 'Book of Manners',
    fileName: 'Book of Manners.pdf',
    category: 'Manners & Ethics',
    tags: ['manners', 'adab', 'ethics'],
    description: 'Islamic manners and etiquette'
  },
  {
    id: '60',
    title: 'Book of The End',
    fileName: 'Book Of The End.pdf',
    category: 'Aqeedah',
    subcategory: 'Hereafter',
    tags: ['hereafter', 'day of judgment', 'end times'],
    description: 'Events of the end times and hereafter'
  },
  {
    id: '61',
    title: 'Call to Migrate from the Land of Disbelievers',
    fileName: 'call_migratefromthelandofthedisbelievers.pdf',
    category: 'Fiqh',
    subcategory: 'Hijrah',
    tags: ['hijrah', 'migration', 'living in muslim lands'],
    description: 'Rulings on migration and living in Muslim lands'
  },
  {
    id: '62',
    title: 'Causes Behind the Increase and Decrease of Eemaan',
    fileName: 'Causes Behind the Increase and Decrease of Eemaan.pdf',
    category: 'Aqeedah',
    tags: ['iman', 'faith', 'increase', 'decrease'],
    description: 'Understanding how faith increases and decreases'
  },
  {
    id: '63',
    title: 'Causes of Provision',
    fileName: 'Causes Of Provision.pdf',
    category: 'Spirituality',
    tags: ['provision', 'rizq', 'sustenance'],
    description: 'Spiritual and practical causes for increase in provision'
  },
  {
    id: '64',
    title: 'Celebrating Valentine\'s Day',
    fileName: 'Celebrating Valentines day.pdf',
    category: 'Fiqh',
    subcategory: 'Innovations',
    tags: ['celebrations', 'bidah', 'valentines'],
    description: 'Islamic ruling on celebrating Valentine\'s Day'
  },
  {
    id: '65',
    title: 'Censure of Ignorance',
    fileName: 'Censure Of Ignorance.pdf',
    category: 'Seeking Knowledge',
    tags: ['knowledge', 'ignorance', 'warning'],
    description: 'The dangers and censure of ignorance in religion'
  },
  {
    id: '66',
    title: 'Characteristics of the Hypocrites',
    fileName: 'Characteristics of the Hypocrites.pdf',
    category: 'Aqeedah',
    tags: ['hypocrisy', 'hypocrites', 'characteristics'],
    description: 'Identifying and avoiding traits of hypocrisy'
  },
  {
    id: '67',
    title: 'Characteristics of the Victorious Party',
    fileName: 'Characteristics of the victorious party in the foundation of the state of the believers (land of ash-sham).pdf',
    category: 'General Islamic Knowledge',
    tags: ['victory', 'believers', 'characteristics'],
    description: 'Traits of the successful Muslim community'
  },
  {
    id: '68',
    title: 'Child Education in Islam',
    fileName: 'Child Education in Islam.pdf',
    category: 'Children\'s Education',
    tags: ['children', 'education', 'parenting', 'tarbiyah'],
    description: 'Islamic approach to raising and educating children'
  },
  {
    id: '69',
    title: 'Closer than a Garment - Marital Intimacy',
    fileName: 'Closer than a Garment - Marital Intimacy According to Pure Sunnah .pdf',
    category: 'Family & Marriage',
    tags: ['marriage', 'intimacy', 'relationships'],
    description: 'Islamic perspective on marital intimacy'
  },
  {
    id: '70',
    title: 'Collection of Ilm',
    fileName: 'CollectionOfIlm.pdf',
    category: 'Seeking Knowledge',
    tags: ['knowledge', 'ilm', 'collection'],
    description: 'Collection of beneficial Islamic knowledge'
  },
  {
    id: '71',
    title: 'Collection of Knowledge and Wisdom',
    fileName: 'collection of knowledge and wisdom.pdf',
    category: 'Seeking Knowledge',
    tags: ['knowledge', 'wisdom', 'collection'],
    description: 'Compilation of knowledge and wisdom'
  },
  {
    id: '72',
    title: 'Commanders of the Muslim Army',
    fileName: 'Commanders of the Muslim Army.pdf',
    category: 'Biographies',
    subcategory: 'Military Leaders',
    tags: ['commanders', 'military', 'history', 'jihad'],
    description: 'Biographies of notable Muslim military commanders'
  },
  {
    id: '73',
    title: 'Commentary on the Forty Hadith of Al-Nawawi Part 1',
    fileName: 'Commentary on the Forty Hadith of Al-Nawawi Part 1.pdf',
    category: 'Hadith Collections',
    tags: ['hadith', 'forty hadith', 'nawawi', 'commentary'],
    description: 'Commentary on Imam Nawawi\'s Forty Hadith - Part 1'
  },
  {
    id: '74',
    title: 'Commentary on the Forty Hadith of Al-Nawawi Part 2',
    fileName: 'Commentary on the Forty Hadith of Al-Nawawi Part 2.pdf',
    category: 'Hadith Collections',
    tags: ['hadith', 'forty hadith', 'nawawi', 'commentary'],
    description: 'Commentary on Imam Nawawi\'s Forty Hadith - Part 2'
  },
  {
    id: '75',
    title: 'Concerning Celebration of Mawlid',
    fileName: 'Concerning celebration of mawlid .pdf',
    category: 'Fiqh',
    subcategory: 'Innovations',
    tags: ['mawlid', 'bidah', 'celebrations'],
    description: 'Islamic ruling on celebrating the Prophet\'s birthday'
  },
  {
    id: '76',
    title: 'Conflict Among People Is A Fact',
    fileName: 'Conflict Among People Is A Fact.pdf',
    category: 'General Islamic Knowledge',
    tags: ['conflict', 'society', 'people'],
    description: 'Understanding and dealing with human conflict'
  },
  {
    id: '77',
    title: 'Congregational Prayer',
    fileName: 'Congregational Prayer.pdf',
    category: 'Fiqh',
    subcategory: 'Salah',
    tags: ['prayer', 'salah', 'congregation', 'jamaah'],
    description: 'Rulings and virtues of praying in congregation'
  },
  {
    id: '78',
    title: 'Dajjal - The False Messiah',
    fileName: 'Dajjal-the-False-Messiah-by-Imam-Ibn-Kathir.pdf',
    category: 'Aqeedah',
    subcategory: 'End Times',
    author: 'Imam Ibn Kathir',
    tags: ['dajjal', 'end times', 'signs'],
    description: 'Detailed account of the Dajjal from Islamic sources'
  },
  {
    id: '79',
    title: 'Dawah Training',
    fileName: 'DAwah training.pdf',
    category: 'Dawah',
    tags: ['dawah', 'calling to islam', 'training'],
    description: 'Training guide for calling people to Islam'
  },
  {
    id: '80',
    title: 'Day of Wrath',
    fileName: 'Day of Wrath.pdf',
    category: 'Aqeedah',
    subcategory: 'Hereafter',
    tags: ['day of judgment', 'hereafter', 'accountability'],
    description: 'The Day of Judgment and its events'
  },
  {
    id: '81',
    title: 'Dealing With Lust And Greed',
    fileName: 'Dealing With Lust And Greed.pdf',
    category: 'Spirituality',
    tags: ['spirituality', 'desires', 'purification'],
    description: 'Controlling desires and greed through Islamic guidance'
  },
  {
    id: '82',
    title: 'Death',
    fileName: 'Death.pdf',
    category: 'Aqeedah',
    subcategory: 'Hereafter',
    tags: ['death', 'hereafter', 'grave'],
    description: 'Islamic perspective on death and what follows'
  },
  {
    id: '83',
    title: 'Debate: The Sword Vs. The Pen',
    fileName: 'Debate The Sword Vs. The Pen.pdf',
    category: 'General Islamic Knowledge',
    tags: ['debate', 'knowledge', 'methodology'],
    description: 'Discussion on the role of knowledge vs. force'
  },
  {
    id: '84',
    title: 'Defense of the Muslim Lands',
    fileName: 'Defense of the Muslim Lands.pdf',
    category: 'Fiqh',
    subcategory: 'Jihad',
    tags: ['jihad', 'defense', 'muslim lands'],
    description: 'Rulings on defending Muslim territories'
  },
  {
    id: '85',
    title: 'Democracy',
    fileName: 'Democracy.pdf',
    category: 'Islamic Politics',
    tags: ['democracy', 'politics', 'governance'],
    description: 'Islamic perspective on democracy'
  },
  {
    id: '86',
    title: 'Description of Paradise',
    fileName: 'Description Of Paradise.pdf',
    category: 'Aqeedah',
    subcategory: 'Hereafter',
    tags: ['paradise', 'jannah', 'hereafter'],
    description: 'Detailed description of Paradise from Islamic sources'
  },
  {
    id: '87',
    title: 'Description of the Prophet\'s Prayer',
    fileName: 'Description of the Prophet (peace be upon him) Prayer.pdf',
    category: 'Fiqh',
    subcategory: 'Salah',
    tags: ['prayer', 'salah', 'sunnah', 'prophet'],
    description: 'How the Prophet Muhammad performed prayer'
  },
  {
    id: '88',
    title: 'Description of the Wudhu of the Prophet',
    fileName: 'Description of the Wudho of the prophet.pdf',
    category: 'Fiqh',
    subcategory: 'Purification',
    tags: ['wudhu', 'ablution', 'purification', 'sunnah'],
    description: 'How the Prophet Muhammad performed ablution'
  },
  {
    id: '89',
    title: 'Devil\'s Deception',
    fileName: 'Devils Deception by Ibn al-Jawzi.pdf',
    category: 'Spirituality',
    author: 'Ibn al-Jawzi',
    tags: ['shaytan', 'deception', 'spirituality'],
    description: 'How Satan deceives people - by Ibn al-Jawzi'
  },
  {
    id: '90',
    title: 'Differences of Opinion Amongst the Scholars',
    fileName: 'Differences of Opinion Amongst the Scholars [their Cases and our position towards them ].pdf',
    category: 'Fiqh',
    tags: ['scholars', 'differences', 'fiqh', 'disagreement'],
    description: 'Understanding scholarly differences and how to deal with them'
  },
  {
    id: '91',
    title: 'Disciplining The Soul',
    fileName: 'Disciplining The Soul.pdf',
    category: 'Spirituality',
    tags: ['spirituality', 'soul', 'purification', 'tazkiyah'],
    description: 'Purifying and training the soul'
  },
  {
    id: '92',
    title: 'Discover Islam',
    fileName: 'Discover Islam.pdf',
    category: 'Dawah',
    tags: ['introduction', 'basics', 'dawah'],
    description: 'Introduction to Islam for non-Muslims'
  },
  {
    id: '93',
    title: 'Diseases Of The Hearts And Their Cures',
    fileName: 'Diseases Of The Hearts And Their Cures.pdf',
    category: 'Spirituality',
    tags: ['heart', 'diseases', 'purification', 'cure'],
    description: 'Spiritual diseases and their remedies'
  },
  {
    id: '94',
    title: 'Disturber of the Hearts',
    fileName: 'Disturber of the Hearts.pdf',
    category: 'Spirituality',
    tags: ['heart', 'spirituality', 'remembrance'],
    description: 'What disturbs the heart and how to protect it'
  },
  {
    id: '95',
    title: 'Divine Will and Predestination',
    fileName: 'Divine Will and Predestination.pdf',
    category: 'Aqeedah',
    subcategory: 'Qadr',
    tags: ['qadr', 'predestination', 'divine will'],
    description: 'Understanding Allah\'s decree and predestination'
  },
  {
    id: '96',
    title: 'Do Not Become Angry',
    fileName: 'Do Not Become Angry.pdf',
    category: 'Manners & Ethics',
    tags: ['anger', 'manners', 'control'],
    description: 'Controlling anger in light of Islamic teachings'
  },
  {
    id: '97',
    title: 'Do Not Be Envious',
    fileName: 'Do Not Be Envious.pdf',
    category: 'Manners & Ethics',
    tags: ['envy', 'jealousy', 'manners'],
    description: 'Avoiding and curing envy'
  },
  {
    id: '98',
    title: 'Don\'t Be Sad',
    fileName: 'Dont Be Sad.pdf',
    category: 'Spirituality',
    tags: ['sadness', 'happiness', 'contentment'],
    description: 'Finding peace and happiness through Islam'
  },
  {
    id: '99',
    title: 'Dua: The Weapon Of The Believer',
    fileName: 'Dua The Weapon Of The Believer.pdf',
    category: 'Fiqh',
    subcategory: 'Dua',
    tags: ['dua', 'supplication', 'prayer'],
    description: 'The power and etiquettes of supplication'
  },
  {
    id: '100',
    title: 'Dutifulness to Parents',
    fileName: 'Dutifulness to Parents.pdf',
    category: 'Manners & Ethics',
    tags: ['parents', 'birr al-walidayn', 'family'],
    description: 'Rights of parents and being dutiful to them'
  },
  {
    id: '101',
    title: 'Early Days - Stories of the Beginning',
    fileName: 'Early days((Stories of the beginning of creation to Prophlet from Adam to Yunus).pdf',
    category: 'Islamic History',
    subcategory: 'Prophets',
    tags: ['prophets', 'stories', 'history'],
    description: 'Stories of prophets from Adam to Yunus'
  },
  {
    id: '102',
    title: 'Economic Role of State',
    fileName: 'Economic role of state.pdf',
    category: 'Islamic Economics',
    tags: ['economics', 'state', 'governance'],
    description: 'The state\'s role in Islamic economics'
  },
  {
    id: '103',
    title: 'Economic Thoughts of Ibn Taymiyyah',
    fileName: 'Economic thoughts of ibn taymiyyah.pdf',
    category: 'Islamic Economics',
    author: 'Ibn Taymiyyah',
    tags: ['economics', 'ibn taymiyyah', 'finance'],
    description: 'Ibn Taymiyyah\'s views on economics'
  },
  {
    id: '104',
    title: 'Eid Etiquette and Rulings',
    fileName: 'EID and ETTIQUITE AND RULINGS +SALEH+AL+MUNAJJID.pdf',
    category: 'Fiqh',
    subcategory: 'Celebrations',
    tags: ['eid', 'celebrations', 'rulings', 'etiquette'],
    description: 'Islamic rulings and etiquettes for Eid'
  },
  {
    id: '105',
    title: 'Encyclopedia of Islamic Jurisprudence for Women Vol I',
    fileName: 'Encyclopedia of Islamic Jurisprudence Concerning Muslim Women (Volume I) A4 Edition (Original).pdf',
    category: 'Fiqh',
    subcategory: 'Women',
    tags: ['women', 'fiqh', 'encyclopedia'],
    description: 'Comprehensive fiqh rulings for Muslim women - Volume 1'
  },
  {
    id: '106',
    title: 'Encyclopedia of Islamic Jurisprudence for Women Vol II',
    fileName: 'Encyclopedia of Islamic Jurisprudence Concerning Muslim Women (Volume II) A4 Edition (Original).pdf',
    category: 'Fiqh',
    subcategory: 'Women',
    tags: ['women', 'fiqh', 'encyclopedia'],
    description: 'Comprehensive fiqh rulings for Muslim women - Volume 2'
  },
  {
    id: '107',
    title: 'Encyclopedia of Islamic Jurisprudence for Women Vol III',
    fileName: 'Encyclopedia of Islamic Jurisprudence Concerning Muslim Women (Volume III) A4 Edition (Original).pdf',
    category: 'Fiqh',
    subcategory: 'Women',
    tags: ['women', 'fiqh', 'encyclopedia'],
    description: 'Comprehensive fiqh rulings for Muslim women - Volume 3'
  },
  {
    id: '108',
    title: 'Four Principles of Shirk',
    fileName: 'English_Four_Principles_of_Shirk.pdf',
    category: 'Aqeedah',
    tags: ['shirk', 'tawheed', 'aqeedah'],
    description: 'Understanding and avoiding the four principles of shirk'
  },
  {
    id: '109',
    title: 'Enjoining Right and Forbidding Wrong',
    fileName: 'Enjoining Right and forbidding wrong.pdf',
    category: 'Manners & Ethics',
    tags: ['amr bil maroof', 'dawah', 'commanding good'],
    description: 'The obligation of enjoining good and forbidding evil'
  },
  {
    id: '110',
    title: 'Enjoy Your Life',
    fileName: 'Enjoy Your Life.pdf',
    category: 'General Islamic Knowledge',
    tags: ['happiness', 'life', 'dealings'],
    description: 'Living a fulfilling life through Islamic teachings'
  },
  {
    id: '111',
    title: 'Essay on the Heart',
    fileName: 'Essay on the Heart.pdf',
    category: 'Spirituality',
    tags: ['heart', 'spirituality', 'purification'],
    description: 'Deep discussion on the spiritual heart'
  },
  {
    id: '112',
    title: 'Etiquettes of a Muslim on Friday',
    fileName: 'Etiquettes of a Muslim on Friday.pdf',
    category: 'Fiqh',
    subcategory: 'Friday',
    tags: ['friday', 'jumah', 'etiquette'],
    description: 'Islamic etiquettes and rulings for Friday'
  },
  {
    id: '113',
    title: 'Etiquette with the Quran',
    fileName: 'Etiquette with the Quran.pdf',
    category: 'Quran Studies',
    tags: ['quran', 'etiquette', 'adab'],
    description: 'Proper etiquettes when dealing with the Quran'
  },
  {
    id: '114',
    title: 'Evolution Of Fiqh',
    fileName: 'Evolution Of Fiqh.pdf',
    category: 'Fiqh',
    tags: ['fiqh', 'history', 'development'],
    description: 'Historical development of Islamic jurisprudence'
  },
  {
    id: '115',
    title: 'Excellence Of Knowledge',
    fileName: 'Excellence Of Knowledge.pdf',
    category: 'Seeking Knowledge',
    tags: ['knowledge', 'virtue', 'excellence'],
    description: 'The virtue and excellence of seeking knowledge'
  },
  {
    id: '116',
    title: 'Excellence Of Knowledge (Salaf over Khalaf)',
    fileName: 'Excellence Of Knowledge (the virtue of the salaf over the khalaf).pdf',
    category: 'Seeking Knowledge',
    tags: ['knowledge', 'salaf', 'predecessors'],
    description: 'The superiority of early scholars over later ones'
  },
  {
    id: '117',
    title: 'Excellent Qualities of the Quran',
    fileName: 'Excellent Qualities of the Quran .pdf',
    category: 'Quran Studies',
    tags: ['quran', 'virtues', 'excellence'],
    description: 'The virtues and excellence of the Noble Quran'
  },
  {
    id: '118',
    title: 'Explanation of Aqeedat Hamawiyyah',
    fileName: 'Explanation_of_a_Summary_of_Aqeedat_Hamawiyyah.pdf',
    category: 'Aqeedah',
    tags: ['aqeedah', 'hamawiyyah', 'ibn taymiyyah'],
    description: 'Explanation of Ibn Taymiyyah\'s Aqeedat Hamawiyyah'
  },
  {
    id: '119',
    title: 'Explanation of Kitab al-Tawheed',
    fileName: 'Explanation of Kitab al tawheed.pdf',
    category: 'Aqeedah',
    tags: ['tawheed', 'aqeedah', 'monotheism'],
    description: 'Commentary on the Book of Monotheism'
  },
  {
    id: '120',
    title: 'Explanation of the Nullifiers of Islam',
    fileName: 'Explanation of the Nullifiers of Islam.pdf',
    category: 'Aqeedah',
    tags: ['aqeedah', 'nullifiers', 'islam'],
    description: 'Things that nullify one\'s Islam'
  },
  {
    id: '121',
    title: 'Explanation of the Three Fundamental Principles',
    fileName: 'Explanation of the Three Fundamental Principles of Islaam.pdf',
    category: 'Aqeedah',
    tags: ['aqeedah', 'fundamentals', 'usool ath-thalatha'],
    description: 'Explanation of the Three Fundamental Principles of Islam'
  },
  {
    id: '122',
    title: 'Explanation of the Beautiful Names of Allah',
    fileName: 'Explanation to the Beautiful and Perfect Names of Allah.pdf',
    category: 'Aqeedah',
    tags: ['names of allah', 'asma al-husna', 'aqeedah'],
    description: 'Understanding Allah\'s Beautiful Names'
  },
  {
    id: '123',
    title: 'Exposing Shaytan',
    fileName: 'Exposing Shaytan.pdf',
    category: 'Spirituality',
    tags: ['shaytan', 'satan', 'evil'],
    description: 'Understanding Satan\'s plots and how to avoid them'
  },
  {
    id: '124',
    title: 'Expounds on Islam',
    fileName: 'Expounds_on_Islam (selected writings on islamic faith, life, and  society).pdf',
    category: 'General Islamic Knowledge',
    tags: ['islam', 'faith', 'society', 'life'],
    description: 'Selected writings on Islamic faith, life, and society'
  },
  {
    id: '125',
    title: 'Exquisite Pearl',
    fileName: 'Exquisite Pearl(the journey to allah and the home of the hereafter ).pdf',
    category: 'Spirituality',
    tags: ['spirituality', 'journey', 'hereafter'],
    description: 'The spiritual journey to Allah and the hereafter'
  },
  {
    id: '126',
    title: 'Faith and Progress',
    fileName: 'Faith and Progress.pdf',
    category: 'General Islamic Knowledge',
    tags: ['faith', 'progress', 'development'],
    description: 'Islam\'s perspective on faith and worldly progress'
  },
  {
    id: '127',
    title: 'Faith and Progress (Duplicate)',
    fileName: 'Faith_and_Progress.pdf',
    category: 'General Islamic Knowledge',
    tags: ['faith', 'progress', 'development'],
    description: 'Islam\'s perspective on faith and worldly progress'
  },
  {
    id: '128',
    title: 'Fatawa Regarding Tobacco and Cigarettes',
    fileName: 'fatawa regarding Tobacco Cigarettes.pdf',
    category: 'Fiqh',
    subcategory: 'Contemporary Issues',
    tags: ['fatawa', 'tobacco', 'cigarettes', 'smoking'],
    description: 'Islamic rulings on smoking and tobacco'
  }
];

// Extract unique categories
export const categories = Array.from(new Set(books.map(book => book.category))).sort();

// Extract all unique tags
export const allTags = Array.from(new Set(books.flatMap(book => book.tags))).sort();
