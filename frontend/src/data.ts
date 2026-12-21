import type { L } from './i18n'
export const nav: { to: string; label: L }[] = [
  { to: '/', label: { hi: 'मुख्य पृष्ठ', en: 'Home' } },
  { to: '/about-us', label: { hi: 'हमारे बारे में', en: 'About Us' } },
  { to: '/temples', label: { hi: 'हमारे मंदिर', en: 'Temples' } },
  { to: '/kamdar', label: { hi: 'कामदार परंपरा', en: 'Kamdar Lineage' } },
  { to: '/gallery', label: { hi: 'चित्र', en: 'Gallery' } },
  { to: '/donate', label: { hi: 'सेवा / दान', en: 'Donate' } },
  { to: '/contact', label: { hi: 'संपर्क', en: 'Contact' } },
  { to: '/site-pages', label: { hi: 'अन्य जानकारी', en: 'More information' } },
]
export const aarti: { n: L; time: L }[] = [
  { n: { hi: 'मंगल आरती', en: 'Mangal Aarti' }, time: { hi: 'प्रातः 06:00', en: '6:00 AM' } },
  { n: { hi: 'शृंगार आरती', en: 'Shringar Aarti' }, time: { hi: 'प्रातः 09:00', en: '9:00 AM' } },
  { n: { hi: 'थालभोग आरती', en: 'Thalbhog Aarti' }, time: { hi: 'दोपहर 11:00', en: '11:00 AM' } },
  { n: { hi: 'संध्या आरती', en: 'Sandhya Aarti' }, time: { hi: 'सायं 07:00', en: '7:00 PM' } },
  { n: { hi: 'शयन आरती', en: 'Shayan Aarti' }, time: { hi: 'रात्रि 09:00', en: '9:00 PM' } },
]
export const darshan = {
  morning: { hi: 'प्रातः 6:00 से 12:00 बजे तक', en: '6:00 AM – 12:00 noon' },
  evening: { hi: 'सायं 7:00 से 10:30 बजे तक', en: '7:00 PM – 10:30 PM' },
  note: { hi: 'त्योहारों व उत्सवों में यह समय सारिणी प्रभावी नहीं होगी।', en: 'Timings change during festivals and special occasions.' },
}
export const intro: L = {
  hi: 'पन्ना केन नदी के निकट विंध्याचल की सुरम्य घाटियों से घिरा हुआ भू-भाग है। ब्रह्ममुनियों के पाँव पड़ने के कारण यह स्थान पद्मावतीपुरी के नाम से विख्यात हुआ। कथा है कि शिवजी ने इस भूमि को नमन कर कहा था कि कलियुग में यहाँ इन्द्रावती देवी ब्रह्म रूप में आएँगी और यह पावन भूमि जन-जन के लिए मुक्तिद्वार के रूप में प्रतिष्ठित होगी।',
  en: 'Panna lies near the Ken river, ringed by the green valleys of the Vindhyas. Because the Brahmmunis walked here, the place became known as Padmavatipuri. Tradition says Lord Shiva bowed to this land and foretold that in Kali Yuga Indravati Devi would arrive here, and that it would become a gateway to liberation for all.',
}
export const history: L = {
  hi: 'सन् 1683 में महामति श्री प्राणनाथ जी ने किलकिला नदी के किनारे आम्रकुंजों के बीच अपना डेरा बनाया। महाराजा छत्रसाल उन्हें पालकी में कंधा लगाकर चौपड़ा स्थान तक लाए, जहाँ आज चौपड़ा मंदिर है। यहीं छत्रसाल दंपत्ति ने अपने सद्गुरु में पूर्णब्रह्म के दर्शन किए।',
  en: 'In 1683 Mahamati Shri Prannath Ji camped among the mango groves on the Kilkila river. Maharaja Chhatrasal carried him in a palanquin, shoulder to shoulder, to Chopra, where the Chopra Mandir stands today. Here Chhatrasal and his queen saw the Supreme Being in their Sadguru.',
}
export const institutions: { n: L; d: L; icon: 'cow' | 'home' | 'hospital' | 'school' | 'dining' | 'library' }[] = [
  { n: { hi: 'श्री प्राणनाथ गौशाला', en: 'Shri Prannath Gaushala' }, d: { hi: '15-16 गायों की देखरेख मंदिर ट्रस्ट करता है।', en: 'The trust cares for 15–16 cows.' }, icon: 'cow' },
  { n: { hi: 'श्री प्राणनाथ वृद्धाश्रम', en: 'Shri Prannath Old-Age Home' }, d: { hi: 'वृद्ध महिला सुंदरसाथ यहाँ रहती हैं।', en: 'Elderly women Sundarsath live here, looked after by the trust.' }, icon: 'home' },
  { n: { hi: 'श्री प्राणनाथ अस्पताल', en: 'Shri Prannath Hospital' }, d: { hi: 'मुफ़्त चिकित्सा और आयुर्वेदिक दवाइयाँ।', en: 'Free treatment and Ayurvedic medicines.' }, icon: 'hospital' },
  { n: { hi: 'श्री कृष्ण निजानंद स्कूल', en: 'Shri Krishna Nijanand School' }, d: { hi: 'गरीब छात्र-छात्राओं को मुफ़्त शिक्षा। हमारे स्कूल में करीब 150 बच्चे पढ़ते हैं।', en: 'Free education for children from poor families. Around 150 children study here.' }, icon: 'school' },
  { n: { hi: 'श्री प्राणनाथ बारहमासी भोजनालय', en: 'Shri Prannath Year-Round Dining Hall' }, d: { hi: 'सुबह चाय-नाश्ता, दोपहर का भोजन, शाम की चाय और रात्रि भोजन।', en: 'Tea and breakfast in the morning, lunch, evening tea and dinner.' }, icon: 'dining' },
  { n: { hi: 'श्री प्राणनाथ सार्वजनिक पुस्तकालय', en: 'Shri Prannath Public Library' }, d: { hi: 'पुस्तकालय में प्रणामी धर्म की पुस्तकें व अन्य साहित्य उपलब्ध हैं।', en: 'The library has books on Pranami Dharma and other literature.' }, icon: 'library' },
]
export const homeTemples: { slug: string; n: L; img: string; d: L; details?: L[] }[] = [
  {
    slug: 'anant-shri-prannath-ji',
    n: { hi: 'अनंत श्री प्राणनाथ जी मंदिर', en: 'Anant Shri Prannath Ji Mandir' },
    img: 'prannath-mandir.jpg',
    d: { hi: 'यहाँ श्री प्राणनाथ जी का स्मरण और ब्रह्मवाणी श्री तारतम सागर की अष्टप्रहर सेवा-पूजा की जाती है।', en: 'This temple is a place to remember Shri Prannath Ji and offers all-day seva of Brahmvani Shri Tartam Sagar.' },
    details: [
      { hi: 'यहाँ की अष्टप्रहर सेवा-परंपरा में श्री तारतम सागर और ब्रह्मवाणी का पाठ, भजन-कीर्तन और नियमित पूजा शामिल है। भक्त मंदिर को श्री प्राणनाथ जी की शिक्षाओं और श्रीकृष्ण भक्ति के स्मरण से जोड़ते हैं।', en: 'The temple’s ashtaprahar seva tradition includes the reading and worship of Shri Tartam Sagar and Brahmvani, devotional singing, and daily observances. Devotees associate the shrine with Shri Prannath Ji’s teachings and devotion to Shri Krishna.' },
      { hi: 'वर्ष भर श्रीकृष्ण भक्ति परंपरा के पर्व और उत्सव मनाए जाते हैं। शांतिपूर्वक बैठकर पाठ और सेवा में भाग लेने के लिए श्रद्धालु यहाँ आते हैं।', en: 'Festivals from the Shri Krishna devotional tradition are observed through the year. Visitors come to sit quietly, join the readings, and take part in seva.' },
    ],
  },
  {
    slug: 'shri-bangla-ji-darbar',
    n: { hi: 'श्री बंगला जी दरबार', en: 'Shri Bangla Ji Darbar' },
    img: 'bangla-mandir.jpg',
    d: { hi: 'श्री बंगला जी मंदिर की स्थापना सन् 1683 में श्री प्राणनाथ जी ने की। यहाँ वे अपने शिष्य समूह को ज्ञानोपदेश देते थे। ऐतिहासिक चंदन का आसन आज भी यहाँ है और यह स्थान धर्मसंसद के रूप में जाना जाता है।', en: 'Established by Shri Prannath Ji in 1683, Bangla Ji is where he taught his disciples. Its historic sandalwood seat is preserved here, and the temple is known as the Dharma Sansad.' },
    details: [
      { hi: 'परंपरा के अनुसार मंदिर का आरंभिक स्वरूप साधारण था; महाराजा छत्रसाल के पौत्र महाराज सभासिंह के समय इसका वर्तमान भव्य रूप बना। सुंदरसाथ के सहयोग से परिसर का विकास आगे भी होता रहा।', en: 'Tradition says the original shrine was a modest structure; its present form was built during the time of Maharaj Sabhasingh, grandson of Maharaja Chhatrasal. The Sundarsath continued to support its development.' },
      { hi: 'आज भी यहाँ ब्रह्मवाणी पर चर्चा, भजन-कीर्तन और पूजा होती है। शरदपूर्णिमा पर पाँच-दिवसीय उत्सव में शोभायात्रा, धार्मिक प्रवचन और पारंपरिक रास-नृत्य शामिल होते हैं।', en: 'Discussions on Brahmvani, bhajans, kirtan and worship continue here. The five-day Sharad Purnima celebration includes a procession, spiritual talks and traditional raas performances.' },
    ],
  },
  {
    slug: 'sadguru-shri-devchandra-ji',
    n: { hi: 'सद्गुरु श्री देवचन्द्र जी मंदिर', en: 'Sadguru Shri Devchandra Ji Mandir' },
    img: 'devchandra-mandir.jpg',
    d: { hi: 'इस मंदिर में निजानंदाचार्य सद्गुरु श्री देवचन्द्र जी की मूल गादी की सेवा-पूजा होती है। श्री प्राणनाथ जी अपने धर्म अभियान के समय इस गादी को पन्ना लाए थे।', en: 'The temple serves the original gadi (seat) of Nijanandacharya Sadguru Shri Devchandra Ji, which Shri Prannath Ji brought to Panna during his spiritual mission.' },
    details: [
      { hi: 'निजानंद परंपरा में सद्गुरु श्री देवचन्द्र जी को मूल मंत्र और आध्यात्मिक मार्गदर्शन से जोड़ा जाता है। उनकी गादी की सेवा इस मंदिर की प्रमुख परंपरा है।', en: 'In the Nijanand tradition, Sadguru Shri Devchandra Ji is associated with the initiation mantra and spiritual guidance. Serving his gadi is a central practice at this temple.' },
      { hi: 'परंपरागत विवरण के अनुसार गादी की सेवा पहले रामनगर में ब्रह्ममुनि श्री जयन्ती काका को सौंपी गई थी। बाद में सुंदरसाथ और दानदाताओं के सहयोग से मंदिर का निर्माण, जीर्णोद्धार और विस्तार हुआ।', en: 'Traditional accounts say the care of the gadi was first entrusted to Brahmamuni Shri Jayanti Kaka in Ramnagar. The temple was later built, restored and expanded with support from the Sundarsath and donors.' },
    ],
  },
  {
    slug: 'maharani-shri-baijuraj-ji',
    n: { hi: 'महारानी श्री बाईजूराज जी मंदिर', en: 'Maharani Shri Baijuraj Ji Mandir' },
    img: 'maharani-mandir.jpg',
    d: { hi: 'सन् 1693 में श्री बाईजूराज जी की स्मृति में स्थापित इस मंदिर में भादों शुक्ल अष्टमी को उनका प्राकट्य महोत्सव मनाया जाता है। प्रणामी परंपरा में उन्हें राधिका स्वरूप माना जाता है।', en: 'Established in 1693 in memory of Shri Baijuraj Ji, the temple celebrates her appearance festival on Bhadon Shukla Ashtami. In the Pranami tradition, she is revered as a form of Radhika.' },
    details: [
      { hi: 'श्री बाईजूराज जी को तेजकुँवरि जी और श्यामा स्वरूप के रूप में भी स्मरण किया जाता है। मंदिर का निर्माण ब्रह्ममुनि सेठ श्री भूषणदास धामी से जोड़ा जाता है और यहाँ श्रद्धालु विशेष पर्वों पर दर्शन तथा सेवा के लिए आते हैं।', en: 'Shri Baijuraj Ji is also remembered as Tejkunwari Ji and as a manifestation of Shyama. The temple’s construction is associated with Brahmamuni Seth Shri Bhushandas Dhami, and devotees gather here for darshan and seva on festival days.' },
      { hi: 'धाम की परंपरा में इस क्षेत्र को बरसाना-भाव से और अन्य मंदिर-परिसरों को ब्रज तथा रासलीला की स्मृतियों से जोड़ा जाता है। होली और राधिका-कृष्ण से जुड़े उत्सव इन परंपराओं को जीवंत रखते हैं।', en: 'Dham tradition associates this area with the spirit of Barsana and other temple areas with memories of Braj and raas. Holi and festivals connected with Radhika and Krishna keep these traditions alive.' },
    ],
  },
  {
    slug: 'shri-chopra-mandir',
    n: { hi: 'श्री चोपड़ा मंदिर', en: 'Shri Chopra Mandir' },
    img: 'chopda-mandir.jpg',
    d: { hi: 'सन् 1683 में महाराजा छत्रसाल जी श्री प्राणनाथ जी को किलकिला नदी के अमराई घाट से पालकी में यहाँ लाए थे। इसी पवित्र स्थल पर श्री प्राणनाथ जी ने छत्रसाल जी का राजतिलक किया था।', en: 'In 1683, Maharaja Chhatrasal brought Shri Prannath Ji here in a palanquin from the mango-grove ghat on the Kilkila River. Shri Prannath Ji also crowned Chhatrasal at this sacred site.' },
    details: [
      { hi: 'स्थानीय परंपरा में महाराजा छत्रसाल और उनकी रानी द्वारा श्री प्राणनाथ जी के प्रथम स्वागत का वर्णन मिलता है। इसी स्थल पर छत्रसाल जी का राजतिलक हुआ और इस घटना का संदेश अन्य राजाओं तक पहुँचाया गया।', en: 'Local tradition recounts the first welcome given to Shri Prannath Ji by Maharaja Chhatrasal and his queen. Chhatrasal’s coronation took place here, and news of the event was sent to other rulers.' },
      { hi: 'मंदिर के पीछे के क्षेत्र को कुँवर हृदयशाह के जन्मस्थान से जोड़ा जाता है। पास के गंगा-जमुना नामक जलकुंड भी इस शांत, वृक्षों से घिरे परिसर की पहचान हैं।', en: 'The area behind the temple is associated with the birthplace of Kunwar Hriday Shah. Nearby water tanks known as Ganga and Jamuna are also landmarks of this quiet, tree-lined site.' },
    ],
  },
  {
    slug: 'shri-khejda-mandir',
    n: { hi: 'श्री खेजड़ा मंदिर', en: 'Shri Khejda Mandir' },
    img: 'khejda-mandir.jpg',
    d: { hi: 'मान्यता है कि सन् 1685 में विजयदशमी के दिन श्री प्राणनाथ जी ने यहाँ छत्रसाल जी को हीरे का वरदान, धर्मरक्षा का संकल्प और विजयी तलवार दी थी। शरदपूर्णिमा से पहले यहाँ से सिंहासन की रथयात्रा निकलती है।', en: 'Tradition holds that on Vijayadashami in 1685, Shri Prannath Ji blessed Chhatrasal here with a diamond, a charge to protect dharma and a victorious sword. A chariot procession of the throne starts here before Sharad Purnima.' },
    details: [
      { hi: 'खेजड़ा अर्थात शमी वृक्ष से नामित यह स्थल विजयदशमी की उस स्मृति से जुड़ा है जिसमें छत्रसाल जी ने प्रजा की खुशहाली और धर्मरक्षा का संकल्प लिया। परंपरा के अनुसार तलवार और आशीर्वाद ने उनके संघर्षों में उनका उत्साह बढ़ाया।', en: 'Named for the khejda (shami) tree, this site recalls the Vijayadashami occasion when Chhatrasal pledged to protect his people and dharma. Tradition says the sword and blessing strengthened him in his struggles.' },
      { hi: 'शरदपूर्णिमा महोत्सव से दो दिन पहले तेरस पर सिंहासन की सवारी यहाँ से निकलती है और भजन-कीर्तन के साथ श्री बंगला जी तक पहुँचती है।', en: 'Two days before the Sharad Purnima festival, on Teras, the throne procession begins here and travels to Shri Bangla Ji accompanied by bhajans and kirtan.' },
    ],
  },
  {
    slug: 'brahmamuni-lakshmidas-kada',
    n: { hi: 'ब्रह्ममुनी श्री लक्ष्मीदास जी का चमत्कारी कड़ा', en: 'Brahmamuni Shri Lakshmidas Ji’s Chamatkari Kada' },
    img: 'chamatkari-kada.jpg',
    d: { hi: 'परंपरा के अनुसार यह लौह कड़ा ब्रह्ममुनी श्री लक्ष्मीदास जी का था। श्री प्राणनाथ जी के स्पर्श के बाद इसे मंदिर परिसर में स्थापित किया गया और भक्त इसे श्रद्धा से स्मरण करते हैं।', en: 'According to tradition, this iron kada belonged to Brahmamuni Shri Lakshmidas Ji. It was placed in the temple complex after being touched by Shri Prannath Ji and is remembered by devotees with reverence.' },
    details: [
      { hi: 'कथा में श्री लक्ष्मीदास जी (लच्छीदास) को मेड़ता के नगरसेठ और श्री प्राणनाथ जी के शिष्य के रूप में याद किया जाता है। वे उनके साथ पन्ना आए और अपने पास की पारसमणि से मंदिर बनवाने की इच्छा जताई।', en: 'The account remembers Shri Lakshmidas Ji (Lachhidas) as a merchant from Merta and a disciple of Shri Prannath Ji. He travelled with him to Panna and hoped to use a philosopher’s stone he carried to build a temple.' },
      { hi: 'कथा आगे बताती है कि श्री प्राणनाथ जी ने उन्हें वैभव से अधिक भक्ति और विनम्रता का महत्व समझाया। लच्छीदास जी ने अपना लौह कड़ा अर्पित किया, जिसे स्पर्श कर मंदिर परिसर में स्थापित किया गया। भक्त इसे श्रद्धा और आशीर्वाद के प्रतीक के रूप में देखते हैं।', en: 'The story says Shri Prannath Ji taught him to value devotion and humility over wealth. Lachhidas offered his iron bangle, which was touched and installed in the temple grounds. Devotees regard it as a symbol of faith and blessing.' },
    ],
  },
  {
    slug: 'shri-panja-sahib',
    n: { hi: 'आशीर्वाद का प्रतीक श्री पंजा साहब', en: 'Shri Panja Sahib, the Symbol of Blessing' },
    img: 'panja-sahib.jpg',
    d: { hi: 'ब्रह्म चबूतरे पर स्थित स्वर्ण कलश के ऊपर स्थापित पंजा, श्री प्राणनाथ जी के आशीर्वाद और पाँच अलौकिक शक्तियों का प्रतीक माना जाता है।', en: 'Located on Brahm Chabutra, the hand atop the golden kalash is revered as a symbol of Shri Prannath Ji’s blessing and the five divine powers.' },
    details: [
      { hi: 'यह प्रतीक ब्रह्म चबूतरे के परिसर में स्वर्ण कलश के ऊपर स्थापित है। प्रणामी परंपरा इसे श्री प्राणनाथ जी के आशीर्वाद और पाँच दिव्य शक्तियों की स्मृति से जोड़ती है।', en: 'The symbol is set above a golden kalash in the Brahm Chabutra complex. Pranami tradition connects it with Shri Prannath Ji’s blessing and remembrance of five divine powers.' },
      { hi: 'भक्त इसे ईश्वर की कृपा और संरक्षण के भाव से नमन करते हैं। ब्रह्म चबूतरा साधना, भजन और धार्मिक स्मरण से जुड़ा पवित्र परिसर माना जाता है।', en: 'Devotees honour it as a sign of divine grace and protection. Brahm Chabutra is regarded as a sacred complex associated with spiritual practice, bhajans and remembrance.' },
    ],
  },
  {
    slug: 'brahmamuni-memorial-sites',
    n: { hi: 'ब्रह्ममुनियों के स्मृति स्थल', en: 'Brahmamuni Memorial Sites' },
    img: 'brahmamuni-memorial.jpg',
    d: { hi: 'ब्रह्म चबूतरे पर बने स्मृति स्थलों में स्वामी लालदास जी, स्वामी मुकुंददास जी (नवरंग स्वामी), सुशीला महारानी और महाराज मर्दन सिंह का स्मरण किया जाता है।', en: 'The memorial sites on Brahm Chabutra commemorate Swami Laldas Ji, Swami Mukunddas Ji (Navrang Swami), Sushila Maharani and Maharaj Mardan Singh.' },
    details: [
      { hi: 'परंपरा के अनुसार कुछ ब्रह्ममुनियों और भक्तों ने अपने धामधनी के निकट स्मृति रूप में बने रहने की इच्छा जताई थी। इन स्मृति स्थलों में स्वामी लालदास जी, स्वामी मुकुंददास जी (नवरंग स्वामी), सुशीला महारानी और महाराज मर्दन सिंह का नाम लिया जाता है।', en: 'Tradition says some Brahmamunis and devotees wished to remain remembered near their Dhamdhani. The memorials honour Swami Laldas Ji, Swami Mukunddas Ji (Navrang Swami), Sushila Maharani and Maharaj Mardan Singh.' },
      { hi: 'ब्रह्म चबूतरे की परिक्रमा में श्रद्धालु इन स्मृति स्थलों पर रुकते हैं। धाम की सेवा-परंपरा के अनुसार थालभोग के बाद यहाँ प्रसाद भी पहुँचाया जाता है।', en: 'Visitors pause at these memorials while circumambulating Brahm Chabutra. In the Dham’s seva tradition, prasad is also brought here after the thalbhog offering.' },
    ],
  },
]
export const homeNews: { n: L; d: L; img: string }[] = [
  {
    n: { hi: 'श्री राजेश शर्मा जी उपाध्यक्ष मनोनीत', en: 'Shri Rajesh Sharma appointed Vice President' },
    d: { hi: 'श्री 5 पद्मावतीपुरी धाम, पन्ना के श्री 108 श्री प्राणनाथ जी मंदिर ट्रस्ट के नवनिर्वाचित सदस्यों की प्रथम बैठक में श्री राजेश शर्मा जी को उपाध्यक्ष मनोनीत किया गया। आपको गरिमामय कार्यकाल की हार्दिक शुभकामनाएँ।', en: 'At the first meeting of the newly elected Shri 108 Shri Prannathji Mandir Trust members, Shri Rajesh Sharma was nominated Vice President. Best wishes for his term of service.' },
    img: 'trust-rajesh.jpg',
  },
  {
    n: { hi: 'श्री प्रेम कुमार शर्मा जी सचिव मनोनीत', en: 'Shri Prem Kumar Sharma appointed Secretary' },
    d: { hi: 'नवनिर्वाचित ट्रस्ट सदस्यों की प्रथम बैठक में श्री प्रेम कुमार शर्मा जी को सचिव मनोनीत किया गया। आप सभी को गरिमामय कार्यकाल की हार्दिक शुभकामनाएँ।', en: 'At the first meeting of the newly elected trust members, Shri Prem Kumar Sharma was nominated Secretary. Best wishes to all for a dignified term.' },
    img: 'trust-prem.jpg',
  },
  {
    n: { hi: 'श्री आशीष कुमार शर्मा जी प्रबंधक मनोनीत', en: 'Shri Ashish Kumar Sharma appointed Manager' },
    d: { hi: 'नवनिर्वाचित ट्रस्ट सदस्यों की प्रथम बैठक में श्री आशीष कुमार शर्मा जी को प्रबंधक मनोनीत किया गया। आपको गरिमामय कार्यकाल की हार्दिक शुभकामनाएँ।', en: 'At the first meeting of the newly elected trust members, Shri Ashish Kumar Sharma was nominated Manager. Best wishes for his term of service.' },
    img: 'trust-ashish.jpg',
  },
]
export const homeDownloads: { n: L; path: string }[] = [
  { n: { hi: 'चित्र', en: 'Photos' }, path: '/gallery' },
  { n: { hi: 'साहित्य PDF', en: 'Sahitya PDF' }, path: '/downloads' },
  { n: { hi: 'भजन ऑडियो', en: 'Bhajan Audio' }, path: '/bhajan-audio-mp3' },
  { n: { hi: 'प्रणामी रिंगटोन', en: 'Pranami Ringtones' }, path: '/downloads' },
]
export const kamdars: L[] = [
  ['गरीबदास जी','Garibdas Ji'],['लालदास जी','Laldas Ji'],['वृंदावनदास जी','Vrindavandas Ji'],['लालदास जी','Laldas Ji'],['परमसाध्वी लालबाई','Paramsadhvi Lalbai'],
  ['मल्ला जी','Malla Ji'],['नोने जी','None Ji'],['मन्ना जू','Manna Ju'],['खुमानदास जी','Khumandas Ji'],['कल्याणदास जी','Kalyandas Ji'],
  ['उत्तमदास जी','Uttamdas Ji'],['निर्मलदास जी','Nirmaldas Ji'],['छबीलदास जी','Chhabildas Ji'],['गोपालदास जी','Gopaldas Ji'],['राज बक्श जी','Raj Baksh Ji'],
  ['सुन्दरदास जी','Sundardas Ji'],['भजनदास जी','Bhajandas Ji'],['जुगलदास जी','Jugaldas Ji'],['नन्दकुमार जी','Nandkumar Ji'],['पं. चेतन दत्त जी','Pt. Chetan Dutt Ji'],
].map(([hi, en]) => ({ hi: 'ब्रह्ममुनि श्री ' + hi, en: 'Brahmmuni Shri ' + en }))
export const kamdarDescriptions: L[] = [
  { hi: 'कामदार परंपरा में प्रथम; जागनी अभियान में परिवार सहित सेवा की और दिल्ली से रामनगर तक यात्रा में साथ रहे।', en: 'The first Kamdar; served the Jagni mission and travelled with it from Delhi to Ramnagar.' },
  { hi: 'श्री गरीबदास जी के बाद सुंदरसाथ की व्यवस्था संभाली और धर्म संदेश लेकर यात्राएँ कीं।', en: 'Succeeded Shri Garibdas Ji in serving the Sundarsath and travelled to carry the spiritual message.' },
  { hi: 'गुजरात के भुजनगर निवासी; पन्ना आगमन पर सेवा-कार्य बढ़ने पर कामदारी पुनः श्री लालदास जी को सौंपी।', en: 'From Bhujnagar in Gujarat; returned the Kamdar responsibility to Shri Laldas Ji as the work expanded in Panna.' },
  { hi: 'विशाल सुंदरसाथ की सेवा और धार्मिक संवादों में महत्वपूर्ण भूमिका निभाई; उनकी सेवा परंपरा में आदर्श मानी जाती है।', en: 'Served the growing Sundarsath and took part in important religious discussions; remembered as an example of devoted service.' },
  { hi: 'परमसाध्वी श्री लालबाई ने जागनी अभियान में भाग लिया और सुंदरसाथ की व्यवस्था वात्सल्य भाव से संभाली।', en: 'Param Sadhvi Shri Lalbai joined the Jagni mission and cared for the Sundarsath with warmth and devotion.' },
  { hi: 'अनुशासनप्रिय और कुशल लोक-व्यवहार वाले सेवक; धार्मिक तथा सामाजिक कार्यों में व्यवस्था बनाए रखी।', en: 'A disciplined and capable organiser who maintained order in religious and community affairs.' },
  { hi: 'श्री मल्ला जी के बाद कामदार बने; कुछ समय बाद समुदाय की परिस्थितियों के कारण पद से मुक्त हुए।', en: 'Succeeded Shri Malla Ji as Kamdar and later stepped down as community circumstances changed.' },
  { hi: 'सात्विक आचरण, मधुर व्यवहार और सुंदरसाथ से परामर्श लेकर कार्य करने के लिए जाने गए।', en: 'Known for a devotional life, kind manner and consulting the Sundarsath before making decisions.' },
  { hi: 'श्री मुखवाणी के ज्ञाता; प्रणालिका लेखन की परंपरा में योगदान दिया।', en: 'A scholar of Shri Mukhvani who contributed to the tradition of recording its teachings.' },
  { hi: 'मधुर भाषी और सहयोगी; स्थानीय सुंदरसाथ की सम्मति से मंदिर व्यवस्था चलाते थे।', en: 'A gentle speaker who managed temple affairs in consultation with the local Sundarsath.' },
  { hi: 'ठठानगर के निवासी, विद्वान और उदार; कामदार पद की गरिमा और सेवा-परंपरा को निभाया।', en: 'A learned and generous devotee from Thathanagar who upheld the dignity and service of the Kamdar office.' },
  { hi: 'ठाकुरबब्बा के नाम से प्रसिद्ध; सादगी, भजन-पूजन और सुंदरसाथ की सेवा के लिए स्मरण किए जाते हैं।', en: 'Known as Thakur Baba and remembered for simplicity, worship and service to the Sundarsath.' },
  { hi: 'पन्ना में जन्मे, श्री मुखवाणी के विद्वान और लेखक; तप तथा अध्ययन में भी समय बिताया।', en: 'Born in Panna, he was a scholar and writer on Shri Mukhvani who also devoted time to study and austerity.' },
  { hi: 'प्रसिद्ध वैद्य और कवि; भजन लावनी तथा विषोद्वार जैसी रचनाओं के लिए जाने गए।', en: 'A renowned physician and poet, remembered for works including Bhajan Lavani and Vishodwar.' },
  { hi: 'श्री गोपालदास जी के बाद कामदार बने और मंदिर की परंपरागत सेवाओं को आगे बढ़ाया।', en: 'Succeeded Shri Gopaldas Ji and continued the temple’s established traditions of service.' },
  { hi: 'भजन-कीर्तन और धार्मिक तिथियों के आयोजन में योगदान दिया तथा सुंदरसाथ की सेवा की।', en: 'Contributed to bhajans, kirtans and religious observances while serving the Sundarsath.' },
  { hi: 'उनके समय में सन् 1923 के आसपास प्रबंध समिति बनी; बाद में 1927 में पद से मुक्त हुए।', en: 'A management committee was formed during his tenure around 1923; he stepped down in 1927.' },
  { hi: '19 नवम्बर 1927 को नियुक्त हुए; नियुक्ति के समय भेंट देने की प्रथा समाप्त करवाने में योगदान दिया।', en: 'Appointed on 19 November 1927; helped end the custom of making a payment upon appointment.' },
  { hi: 'पूजा, कीर्तन और आने वाले सुंदरसाथ की व्यवस्था में सेवा की; सन् 1950 तक कामदार रहे।', en: 'Served in worship, kirtan and arrangements for visiting Sundarsath; held the office until 1950.' },
  { hi: 'विद्वान संस्कृत अध्यापक, धर्मोपदेशक और संपादक; मंदिर सेवा तथा धार्मिक शिक्षा में लंबा योगदान दिया।', en: 'A Sanskrit teacher, religious speaker and editor who contributed for many years to temple service and education.' },
]
export const kamdarIntro: L = {
  hi: 'महामति श्री प्राणनाथ जी ने सुंदरसाथ की व्यवस्था के लिए जिसे परम कर्तव्यनिष्ठ और सेवा-परायण समझा, उसे "कामदार" पद से अलंकृत किया। संवत 1735-36 से 2019 तक इन 20 कामदारों ने पद की गरिमा बढ़ाई।',
  en: 'Mahamati Shri Prannath Ji honoured the most dutiful and service-minded member of the Sundarsath with the title "Kamdar" to run the community\'s affairs. From Samvat 1735–36 to 2019, these 20 Kamdars carried that office.',
}
export const banks = [
  ['State Bank of India','10930278555','SBIN0000447','Main Branch'],['State Bank of India','51034981336','SBIN0031285','Beni Sagar'],
  ['Axis Bank','918010060402788','UTIB0002882','Main Branch'],['IDBI Bank','1595104000114158','IBKL0001595','Main Branch'],
  ['HDFC Bank','50100863915471','HDFC0004119','Panna'],['Indian Bank','21004532898','IDIB000P566','Panna'],['ICICI Bank','259701001233','ICIC0002597','Panna'],
]
export const contacts: { r: L; v: string }[] = [
  { r: { hi: 'प्रबंधक — आशीष कुमार शर्मा', en: 'Manager — Aashish Kumar Sharma' }, v: '9131904221' },
  { r: { hi: 'आवास व्यवस्था — नरेंद्र धामी', en: 'Accommodation — Narendra Dhami' }, v: '7000689237' },
  { r: { hi: 'आवास व्यवस्था — चिदानंद शर्मा', en: 'Accommodation — Chidanand Sharma' }, v: '8982807440' },
  { r: { hi: 'आवास व्यवस्था — चिदानंद शर्मा', en: 'Accommodation — Chidanand Sharma' }, v: '8319307115' },
  { r: { hi: 'एकाउंट — हेमंत मित्तल', en: 'Accounts — Hemant Mittal' }, v: '9399574499' },
  { r: { hi: 'बारहमासी भोजनालय — अनिल धामी', en: 'Bhojanalaya — Anil Dhami' }, v: '9425435162' },
  { r: { hi: 'बारहमासी भोजनालय — दीप राज शर्मा', en: 'Bhojanalaya — Deepraj Sharma' }, v: '7566691312' },
  { r: { hi: 'सर्वर रूम एवं मीडिया — बंटी प्रणामी', en: 'Server room and media — Banti Pranami' }, v: '9624320755' },
  { r: { hi: 'सर्वर रूम एवं मीडिया — बंटी प्रणामी', en: 'Server room and media — Banti Pranami' }, v: '9033114883' },
  { r: { hi: 'वेबसाइट — बंटी प्रणामी', en: 'Website — Banti Pranami' }, v: '9624320755' },
  { r: { hi: 'वेबसाइट — हर्षल गोयल', en: 'Website — Harshal Goyal' }, v: '8962644020' },
]
