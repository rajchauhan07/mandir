import { Link } from 'react-router-dom'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { useLang } from '../i18n'
import type { L } from '../i18n'
import { aarti, darshan, homeNews, kamdars, kamdarIntro } from '../data'

type PageSection = { title?: L; paragraphs?: L[]; items?: L[] }
type PageContent = { title: L; intro?: L; sections: PageSection[] }

const pageContent: Record<string, PageContent> = {
  parna: {
    title: { hi: 'परना परमधाम : एक परिचय', en: 'Parna Paramdham: an introduction' },
    intro: {
      hi: 'पन्ना केन नदी के निकट विंध्याचल की सुरम्य घाटियों से घिरा है। ब्रह्ममुनियों के पावन चरणों के कारण यह स्थान पद्मावतीपुरी के नाम से विख्यात हुआ।',
      en: 'Panna lies near the Ken River, surrounded by the Vindhya hills. The place became known as Padmavatipuri through the traditions of the Brahmmunis who lived and worshipped here.',
    },
    sections: [
      {
        title: { hi: 'पन्ना की पावन भूमि', en: 'The sacred land of Panna' },
        paragraphs: [{
          hi: 'परंपरा के अनुसार भगवान शिव ने इस भूमि को नमन किया और कहा कि कलियुग में इन्द्रावती देवी यहाँ प्रकट होंगी तथा यह भूमि अनेक लोगों के लिए मुक्ति का द्वार बनेगी। महर्षि बृहस्पति, सुतीक्ष्ण, अगस्त्य और माण्डूक्य से जुड़े आश्रमों की स्मृति भी इस क्षेत्र की आध्यात्मिक परंपरा का भाग है।',
          en: 'According to tradition, Lord Shiva bowed to this land and foretold the appearance of Indravati Devi in Kali Yuga, and that the region would become a gateway to liberation. The area also remembers the ashrams associated with Sage Brihaspati, Sutikshna, Agastya and Mandukya.',
        }],
      },
      {
        title: { hi: 'श्री प्राणनाथ जी का पन्ना आगमन', en: 'Shri Prannath Ji in Panna' },
        paragraphs: [{
          hi: 'सन् 1683 में महामति श्री प्राणनाथ जी किलकिला नदी के किनारे आम्रकुंजों में पधारे। महाराजा छत्रसाल उन्हें पालकी में चौपड़ा स्थान तक लेकर आए। परंपरा में चौपड़ा मंदिर को उस ऐतिहासिक स्वागत और महाराजा छत्रसाल के राजतिलक से जोड़ा जाता है।',
          en: 'In 1683, Mahamati Shri Prannath Ji arrived among the mango groves along the Kilkila River. Maharaja Chhatrasal brought him by palanquin to Chopra. Tradition associates Chopra Mandir with this welcome and with the coronation of Maharaja Chhatrasal.',
        }],
      },
    ],
  },
  nijanand: {
    title: { hi: 'श्री निजानंद संप्रदाय — श्रीकृष्ण प्रणामी धर्म', en: 'Shri Nijanand Sampradaya — Shri Krishna Pranami Dharma' },
    intro: {
      hi: 'निजानंद परंपरा तारतम ज्ञान, परब्रह्म के बोध और प्रेम-भक्ति पर केंद्रित है। इस परंपरा में श्री देवचन्द्र जी और महामति श्री प्राणनाथ जी के जीवन और उपदेशों का विशेष स्थान है।',
      en: 'The Nijanand tradition centres on Tartam knowledge, understanding of the Supreme Being, and loving devotion. Shri Devchandra Ji and Mahamati Shri Prannath Ji hold central places in its history and teachings.',
    },
    sections: [
      {
        title: { hi: 'धर्मप्रेमी साधकों के प्रश्न', en: 'Questions of spiritual seekers' },
        paragraphs: [{
          hi: 'परंपरा के परिचय में मनुष्य के मूल प्रश्न रखे गए हैं: मैं कौन हूँ, कहाँ से आया हूँ, सृष्टि का रचयिता कौन है और परमात्मा को कैसे जाना जा सकता है? निजानंद साहित्य इन प्रश्नों के उत्तर के लिए तारतम ज्ञान और आत्मबोध का मार्ग प्रस्तुत करता है।',
          en: 'The tradition begins with enduring questions: Who am I, where did I come from, who created the universe, and how may the divine be known? Nijanand teachings present Tartam knowledge and self-realisation as a way to explore these questions.',
        }],
      },
      {
        title: { hi: 'श्री देवचन्द्र जी और महामति श्री प्राणनाथ जी', en: 'Shri Devchandra Ji and Mahamati Shri Prannath Ji' },
        paragraphs: [{
          hi: 'श्री देवचन्द्र जी (1581–1655) ने विभिन्न धार्मिक परंपराओं का अध्ययन और साधना की। जामनगर में श्रीमद्भागवत के अध्ययन के बाद उन्हें श्रीकृष्ण के साक्षात्कार का अनुभव हुआ और वे निजानंद स्वामी कहलाए। श्री मेहराज ठाकुर (1618–1694) उनके शिष्य बने और आगे चलकर महामति श्री प्राणनाथ जी के रूप में जाने गए।',
          en: 'Shri Devchandra Ji (1581–1655) studied and practised within several religious traditions. After years of studying the Bhagavata in Jamnagar, he experienced a vision of Shri Krishna and became known as Nijanand Swami. Shri Mehraj Thakur (1618–1694) became his disciple and later came to be known as Mahamati Shri Prannath Ji.',
        }],
      },
      {
        title: { hi: 'तारतम ज्ञान और ब्रह्मवाणी', en: 'Tartam knowledge and Brahm-vani' },
        paragraphs: [{
          hi: 'श्री प्राणनाथ जी के उपदेश तारतम सागर अथवा कुलजम स्वरूप में संकलित हैं। प्रणामी परंपरा में इस ब्रह्मवाणी का अध्ययन, गायन और सेवा-पूजा की जाती है। परंपरा विभिन्न धर्मग्रंथों में व्यक्त सत्य के प्रति सम्मान और एक परम सत्य की खोज पर बल देती है।',
          en: 'The teachings of Shri Prannath Ji are collected in the Tartam Sagar, also called the Kuljam Swarup. In the Pranami tradition, this Brahm-vani is studied, sung and honoured in worship. The tradition respects truths expressed across religious texts and emphasises seeking the one Supreme Truth.',
        }],
      },
      {
        title: { hi: 'पन्ना और जागनी परंपरा', en: 'Panna and the Jagni tradition' },
        paragraphs: [{
          hi: 'सन् 1683 में श्री प्राणनाथ जी के पन्ना आगमन और महाराजा छत्रसाल से उनके संबंध ने इस नगर को परंपरा का प्रमुख तीर्थ बनाया। पद्मावतीपुरी धाम में मंदिर, ब्रह्ममुनियों के स्मृति स्थल, धार्मिक अध्ययन और उत्सव इसी विरासत को आगे बढ़ाते हैं।',
          en: 'Shri Prannath Ji’s arrival in Panna in 1683 and his association with Maharaja Chhatrasal made the town a major pilgrimage centre for the tradition. The temples, Brahmamuni memorials, religious study and festivals at Padmavatipuri Dham continue this heritage.',
        }],
      },
    ],
  },
  trust: {
    title: { hi: 'श्री 108 प्राणनाथ जी मंदिर ट्रस्ट', en: 'Shri 108 Prannath Ji Mandir Trust' },
    intro: {
      hi: 'ट्रस्ट श्री 5 पद्मावतीपुरी धाम के मंदिरों, सेवाओं और धार्मिक गतिविधियों की देखरेख करता है। स्थानीय सुंदरसाथ और देश-विदेश के प्रणामी समुदाय का सहयोग इसकी परंपरा का महत्वपूर्ण भाग है।',
      en: 'The Trust oversees the temples, services and religious activities of Shri 5 Padmavatipuri Dham. Support from the local Sundarsath and the wider Pranami community is an important part of its tradition.',
    },
    sections: [
      {
        title: { hi: 'कामदार परंपरा', en: 'The Kamdar tradition' },
        paragraphs: [{
          hi: 'सुंदरसाथ की व्यवस्था और सेवा के लिए कामदार पद बनाया गया। प्रकाशित इतिहास में संवत 1735–36 से 2019 तक 20 कामदारों का उल्लेख है। समय के साथ कामदार के मार्गदर्शन में पंच कमेटियाँ और स्थानीय तथा व्यापक प्रबंध समितियाँ भी बनीं।',
          en: 'The Kamdar role supported the organisation and service of the Sundarsath. The published history records 20 Kamdars from Samvat 1735–36 through 2019. Panch committees and broader local and community management committees later developed alongside the role.',
        }],
      },
      {
        title: { hi: 'पुरानी पंच एवं प्रबंध कमेटियाँ', en: 'Historical Panch and management committees' },
        paragraphs: [{
          hi: 'ट्रस्ट के प्रकाशित इतिहास में 1895 की पंच कमेटी और 1923–24, 1927–29, 1934–35 तथा 1936–39 की स्थानीय एवं व्यापक सुंदरसाथ कमेटियों के नाम दर्ज हैं। नीचे उपलब्ध अभिलेखों में दिए गए नाम उसी ऐतिहासिक क्रम में संक्षेप में संकलित हैं।',
          en: 'The published Trust history records the 1895 Panch committee and local and wider Sundarsath committees from 1923–24, 1927–29, 1934–35 and 1936–39. The available names are summarised below in that historical order.',
        }],
      },
      {
        title: { hi: 'सन् 1895 की पंच कमेटी', en: 'The 1895 Panch committee' },
        items: [
          { hi: 'श्री भाई चतुरदास जी', en: 'Shri Bhai Chaturdas Ji' },
          { hi: 'श्री भाई लक्ष्मणदास जी', en: 'Shri Bhai Lakshmandas Ji' },
          { hi: 'श्री भाई दरबारीलाल जी', en: 'Shri Bhai Darbarilal Ji' },
          { hi: 'श्री भाई कल्याणदास जी', en: 'Shri Bhai Kalyandas Ji' },
          { hi: 'श्री भाई हजूरी घनश्यामदास जी', en: 'Shri Bhai Hajuri Ghanshyamdas Ji' },
          { hi: 'श्री भाई गुलाबदास जी ठाकुर', en: 'Shri Bhai Gulabdas Ji Thakur' },
          { hi: 'श्री भाई भैयालाल जी', en: 'Shri Bhai Bhaiyalal Ji' },
        ],
      },
      {
        title: { hi: 'सन् 1923–24 की प्रबंध कमेटी', en: 'The 1923–24 management committee' },
        paragraphs: [{
          hi: 'स्थानीय धामी सुंदरसाथ की मंजूरी से प्रबंध कमेटी बनाई गई। प्रकाशित विवरण के अनुसार इसकी अध्यक्षता महाराजा छत्रसाल के वंशज महाराज यादवेन्द्र सिंह ने की; सेठ मांगीलाल जी भंडारी और सेठ लाल जी डूंगरसी ने गठन में सहयोग दिया।',
          en: 'A management committee was formed with the approval of the local Dhami Sundarsath. The published account names Maharaj Yadvendra Singh, a descendant of Maharaja Chhatrasal, as chair, with Seth Mangilal Ji Bhandari and Seth Lal Ji Dungarsi helping establish it.',
        }],
        items: [
          { hi: 'श्री सेठ लाल जी डूंगरसी — मुंबई', en: 'Shri Seth Lal Ji Dungarsi — Mumbai' },
          { hi: 'श्री सेठ मांगीलाल जी भंडारी — इंदौर', en: 'Shri Seth Mangilal Ji Bhandari — Indore' },
          { hi: 'श्री चौधरी सुंदरदास जी कमालिया', en: 'Shri Chaudhary Sundardas Ji Kamalia' },
          { hi: 'श्री सेठ महंत बल्लभदास जी — गोधरा', en: 'Shri Seth Mahant Ballabhdas Ji — Godhra' },
          { hi: 'श्री सेठ नारायणदास किशुनदास — मुंबई', en: 'Shri Seth Narayandas Kishundas — Mumbai' },
          { hi: 'श्री भग्गूभाई डाह्रयाभाई — सूरत', en: 'Shri Bhaggubhai Dahryabhai — Surat' },
          { hi: 'श्री कन्हैयालाल रामपाल विहाणी — मुंबई', en: 'Shri Kanhaiyalal Rampal Vihani — Mumbai' },
          { hi: 'श्री मोहरीराम पुन्नूशाह — भावलनगर', en: 'Shri Mohariram Punnushah — Bhavnagar' },
          { hi: 'श्री राजबिहारी लाल वकील — रीवा', en: 'Shri Rajbihari Lal Vakil — Rewa' },
          { hi: 'श्री चौथमल्ल जी भंडारी रोकड़िया — इंदौर', en: 'Shri Chauthmall Ji Bhandari Rokadia — Indore' },
        ],
      },
      {
        title: { hi: 'स्थानीय धामी सुंदरसाथ के प्रमुख', en: 'Local Dhami Sundarsath leaders' },
        items: [
          { hi: 'कामदार साहब श्री सुंदरसाथ जी', en: 'Kamdar Sahib Shri Sundarsath Ji' },
          { hi: 'कामदार साहब श्री भजनदास जी', en: 'Kamdar Sahib Shri Bhajandas Ji' },
          { hi: 'श्री गुलाबदास जी ठाकुर', en: 'Shri Gulabdas Ji Thakur' },
          { hi: 'श्री परषोत्तमदास जी', en: 'Shri Parshottamdas Ji' },
          { hi: 'श्री कल्याणदास जी', en: 'Shri Kalyandas Ji' },
          { hi: 'श्री पूरनदास जी', en: 'Shri Purandas Ji' },
          { hi: 'श्री नंददास जी', en: 'Shri Nandas Ji' },
          { hi: 'श्री जुगलदास जी', en: 'Shri Jugaldas Ji' },
          { hi: 'श्री वंशीदास जी मुल्तानी', en: 'Shri Vanshidas Ji Multani' },
          { hi: 'श्री पन्नालाल जी रतनदास जी पुजारी', en: 'Shri Pannalal Ji Ratandas Ji Pujari' },
        ],
      },
      {
        title: { hi: 'सन् 1927–29 की बाहरी कमेटी', en: 'The 1927–29 wider-community committee' },
        items: [
          { hi: 'श्री सेठ लाल जी ठूगरसी — सभापति, मुंबई', en: 'Shri Seth Lal Ji Thugarsi — Chair, Mumbai' },
          { hi: 'श्री मांगीलाल जी भंडारी — उपसभापति, इंदौर', en: 'Shri Mangilal Ji Bhandari — Vice-chair, Indore' },
          { hi: 'श्री चौधरी बहादुरचंद जी कमालिया', en: 'Shri Chaudhary Bahadurchand Ji Kamalia' },
          { hi: 'श्री चौधरी सुंदरसाथ जी कमालिया', en: 'Shri Chaudhary Sundarsath Ji Kamalia' },
          { hi: 'श्री कन्हैयालाल रामपाल विहाणी — सचिव, मुंबई', en: 'Shri Kanhaiyalal Rampal Vihani — Secretary, Mumbai' },
          { hi: 'श्री मोरिसा पुनुसा तनेजा — भावलनगर', en: 'Shri Morisa Punusa Taneja — Bhavnagar' },
          { hi: 'श्री सेठ नारायणदास करसनदास — मुंबई', en: 'Shri Seth Narayandas Karsandas — Mumbai' },
          { hi: 'श्री सेठ भग्गूभाई डाह्रयाभाई — सूरत', en: 'Shri Seth Bhaggubhai Dahryabhai — Surat' },
          { hi: 'श्री नंदलाल जी भंडारी — इंदौर', en: 'Shri Nandlal Ji Bhandari — Indore' },
          { hi: 'श्री मोहनलाल जी भंडारी — इंदौर', en: 'Shri Mohanlal Ji Bhandari — Indore' },
          { hi: 'श्री महंत बल्लभदास जी परषोत्तमदास जी — गोधरा', en: 'Shri Mahant Ballabhdas Ji Parshottamdas Ji — Godhra' },
          { hi: 'श्री नटरवर दामोदर वकील — गोधरा', en: 'Shri Natarvar Damodar Vakil — Godhra' },
          { hi: 'श्री बैजनाथ जी भंडारी — कलकत्ता', en: 'Shri Baijnath Ji Bhandari — Kolkata' },
          { hi: 'श्री दानाभाई कच्छ वीडीवाला', en: 'Shri Danabhai Kachchh Vidiwala' },
          { hi: 'श्री दीपचंद जी कालड़ा', en: 'Shri Deepchand Ji Kalra' },
          { hi: 'श्री हुकमचंद जी सलामतराम', en: 'Shri Hukamchand Ji Salamatram' },
        ],
      },
      {
        title: { hi: 'सन् 1927–29 की स्थानीय धाम कमेटी', en: 'The 1927–29 local Dham committee' },
        items: [
          { hi: 'कामदार साहेब श्री जुगलदास जी गोपालदास जी — प्रमुख', en: 'Kamdar Sahib Shri Jugaldas Ji Gopaldas Ji — Lead' },
          { hi: 'श्री परषोत्तमदास जी रतनदास जी', en: 'Shri Parshottamdas Ji Ratandas Ji' },
          { hi: 'श्री पूरनदास जी रोकड़िया', en: 'Shri Purandas Ji Rokadia' },
          { hi: 'पंडित श्री राजदास जी गुलाबदास जी', en: 'Pandit Shri Rajdas Ji Gulabdas Ji' },
          { hi: 'श्री चतुरदास जी हेमराज जी', en: 'Shri Chaturdas Ji Hemraj Ji' },
          { hi: 'श्री कल्याण जी चतुरदास जी', en: 'Shri Kalyan Ji Chaturdas Ji' },
          { hi: 'श्री भैयालाल जी मानसदास जी ठाकुर', en: 'Shri Bhaiyalal Ji Manasdas Ji Thakur' },
          { hi: 'श्री बल्लभदास जी', en: 'Shri Ballabhdas Ji' },
        ],
      },
      {
        title: { hi: 'सन् 1934–35 की कमेटी', en: 'The 1934–35 committee' },
        items: [
          { hi: 'कामदार साहेब श्री जुगलदास जी — प्रमुख', en: 'Kamdar Sahib Shri Jugaldas Ji — Lead' },
          { hi: 'श्री छोटेलाल जी', en: 'Shri Chhotelal Ji' },
          { hi: 'पंडित श्री राजदास जी', en: 'Pandit Shri Rajdas Ji' },
          { hi: 'पुजारी श्री रतनदास जी', en: 'Pujari Shri Ratandas Ji' },
          { hi: 'श्री भैयालाल जी', en: 'Shri Bhaiyalal Ji' },
          { hi: 'श्री पूरनदास जी', en: 'Shri Purandas Ji' },
          { hi: 'श्री जवाहरलाल रोकड़िया — कर्मचारी', en: 'Shri Jawaharlal Rokadia — Staff' },
          { hi: 'श्री मुन्नीलाल जी — मुसद्दी', en: 'Shri Munnilal Ji — Accounts clerk' },
          { hi: 'श्री शंकरदास जी — भंडारी', en: 'Shri Shankardas Ji — Storekeeper' },
        ],
      },
      {
        title: { hi: 'सन् 1936–39 की कमेटी', en: 'The 1936–39 committee' },
        items: [
          { hi: 'श्री सेठ मांगीलाल जी भंडारी — अध्यक्ष, इंदौर', en: 'Shri Seth Mangilal Ji Bhandari — President, Indore' },
          { hi: 'श्री चौधरी बहादुरचंद जी कमालिया — उपाध्यक्ष', en: 'Shri Chaudhary Bahadurchand Ji Kamalia — Vice-president' },
          { hi: 'श्री कन्हैयालाल विहाणी — संयुक्त सचिव', en: 'Shri Kanhaiyalal Vihani — Joint secretary' },
          { hi: 'श्री लीलाधर मूल जी — संयुक्त सचिव', en: 'Shri Leeladhar Mul Ji — Joint secretary' },
          { hi: 'श्री दानाभाई विश्राम जी', en: 'Shri Danabhai Vishram Ji' },
          { hi: 'श्री भगत मोतीलाल जी वकील', en: 'Shri Bhagat Motilal Ji Vakil' },
          { hi: 'श्री मधुरदास जी वकील', en: 'Shri Madhurdas Ji Vakil' },
          { hi: 'श्री भग्गूभाई डाह्रयाभाई', en: 'Shri Bhaggubhai Dahryabhai' },
          { hi: 'श्री बैजनाथ भंडारी', en: 'Shri Baijnath Bhandari' },
          { hi: 'हीरालाल जी — इलाहाबाद', en: 'Hiralal Ji — Allahabad' },
          { hi: 'मास्टर ब्रजलाल जी', en: 'Master Brajlal Ji' },
          { hi: 'श्री मोहनलाल माधवजी', en: 'Shri Mohanlal Madhavji' },
          { hi: 'श्री नंदलाल भंडारी', en: 'Shri Nandlal Bhandari' },
        ],
      },
      {
        title: { hi: 'ट्रस्ट का गठन और पंजीयन', en: 'Formation and registration of the Trust' },
        paragraphs: [{
          hi: 'स्थानीय धामी सुंदरसाथ और व्यापक समुदाय के सहयोग से मंदिरों की व्यवस्था चलती रही। ट्रस्ट के प्रकाशित इतिहास के अनुसार आरंभिक ट्रस्ट डीड में 7 स्थानीय और 14 अन्य प्रांतीय न्यासियों सहित 21 सदस्यों की व्यवस्था थी। बाद में स्थानीय न्यासियों की संख्या 8 और अन्य प्रांतों के सदस्यों की संख्या 20 की गई।',
          en: 'Temple administration was organised with support from the local Dhami Sundarsath and the wider community. The published Trust history describes an initial deed for 21 members: 7 local and 14 from other regions. It later records 8 local trustees and 20 members from other regions.',
        }, {
          hi: 'तारीखों में प्रकाशित विवरण का क्रम स्पष्ट नहीं है: उसमें सुंदरसाथ को सूचना देने की तारीख 5 दिसम्बर 1956, पंजीयन आवेदन की तारीख 3 अप्रैल 1950 और पंजीयन की तारीख 30 अप्रैल 1961 दी गई है। आवेदन की तारीख सूचना से पहले पड़ती है; इसलिए उस वर्ष की पुष्टि ट्रस्ट से करना उचित होगा।',
          en: 'The dates in the published account are not in chronological order: it gives 5 December 1956 for the community notice, 3 April 1950 for the registration application, and 30 April 1961 for registration. Since the application date precedes the notice, confirm that year with the Trust.',
        }],
      },
      {
        title: { hi: 'वर्तमान कार्य और सेवा क्षेत्र', en: 'Current work and service area' },
        paragraphs: [{
          hi: 'प्रकाशित जानकारी के अनुसार 2021–22 में न्यासियों का निर्वाचन और अन्य सदस्यों का मनोनयन हुआ। ट्रस्ट भोपाल, रायगढ़ (छत्तीसगढ़), भांडेर और गुड़ा के प्रणामी मंदिरों के संचालन में भी सहयोग करता है। 2021–22 से 2023–24 तक के आय-व्यय और कार्यों का विवरण वार्षिक मार्च बोर्ड बैठक में प्रस्तुत किए जाने की जानकारी दी गई है।',
          en: 'The published information says trustees were elected and other members appointed in 2021–22. The Trust also manages or supports Pranami temples in Bhopal, Raigarh (Chhattisgarh), Bhander and Guda. It says accounts and work reports for 2021–22 through 2023–24 are presented at the annual March board meeting.',
        }],
        items: [
          { hi: 'मंदिरों और धार्मिक स्थलों का प्रबंधन', en: 'Management of temples and religious sites' },
          { hi: 'सुंदरसाथ और आगंतुकों के लिए आवास व्यवस्था', en: 'Accommodation for Sundarsath and visitors' },
          { hi: 'भोजनालय, लंगर और सामुदायिक सेवाएँ', en: 'Dining hall, langar and community services' },
          { hi: 'धार्मिक गतिविधियों और उत्सवों का संचालन', en: 'Religious activities and festival arrangements' },
        ],
      },
      {
        title: { hi: 'धाम की सामाजिक सेवाएँ', en: 'Community services at the Dham' },
        items: [
          { hi: 'श्री प्राणनाथ गौशाला और वृद्धाश्रम', en: 'Shri Prannath Gaushala and old-age home' },
          { hi: 'निःशुल्क चिकित्सा और आयुर्वेदिक दवाइयाँ', en: 'Free medical care and Ayurvedic medicines' },
          { hi: 'श्री कृष्ण निजानंद स्कूल में शिक्षा', en: 'Education at Shri Krishna Nijanand School' },
          { hi: 'बारहमासी भोजनालय और सार्वजनिक पुस्तकालय', en: 'Year-round dining hall and public library' },
        ],
      },
      {
        title: { hi: 'संपर्क, दर्शन और आरती समय', en: 'Contact, darshan and aarti timings' },
        paragraphs: [{
          hi: 'पता: श्री 108 प्राणनाथजी मंदिर, धाम मोहल्ला, पन्ना, मध्य प्रदेश 488001। ईमेल: padmavatipuridhamofficial@gmail.com, support@padmavatipuridham.org और info@padmavatipuridham.org। भंडारजी कार्यालय: प्रातः 09:00–12:30 और सायं 06:00–08:30। फोन / WhatsApp: 096916 01618; फोन: 07732 252046।',
          en: 'Address: Shri 108 Prannathji Mandir, Dham Mohalla, Panna, Madhya Pradesh 488001. Email: padmavatipuridhamofficial@gmail.com, support@padmavatipuridham.org and info@padmavatipuridham.org. Bhandarji office: 09:00–12:30 and 18:00–20:30. Phone / WhatsApp: 096916 01618; phone: 07732 252046.',
        }, {
          hi: `${darshan.morning.hi} · ${darshan.evening.hi} ${darshan.note.hi}`,
          en: `${darshan.morning.en} · ${darshan.evening.en} ${darshan.note.en}`,
        }],
        items: aarti.map((item) => ({
          hi: `${item.n.hi} — ${item.time.hi}`,
          en: `${item.n.en} — ${item.time.en}`,
        })),
      },
      {
        title: { hi: 'दान और संबंधित जानकारी', en: 'Donations and related information' },
        items: [
          { hi: 'ऑनलाइन भुगतान इस स्थानीय वेबसाइट पर उपलब्ध नहीं है; दान की विधि और बैंक विवरण के लिए स्थानीय दान पृष्ठ देखें।', en: 'Online payment is not available on this local website; see the local donation page for instructions and bank details.' },
        ],
      },
    ],
  },
  legal: {
    title: { hi: 'कानूनी जानकारी', en: 'Legal information' },
    intro: {
      hi: 'कानूनी पृष्ठों की जानकारी इसी वेबसाइट पर उपलब्ध है। दान, धनवापसी और वेबसाइट उपयोग से संबंधित विवरण पढ़ने के लिए नीचे दिए गए स्थानीय पृष्ठ खोलें।',
      en: 'Legal information is available on this site. Use the local pages below for details about donations, refunds and website use.',
    },
    sections: [],
  },
  terms: {
    title: { hi: 'नियम एवं शर्तें', en: 'Terms and conditions' },
    intro: { hi: 'प्रभावी तिथि: 15 अगस्त 2024', en: 'Effective date: 15 August 2024' },
    sections: [
      { title: { hi: 'वेबसाइट का उपयोग', en: 'Using this website' }, paragraphs: [{ hi: 'यह वेबसाइट श्री 108 श्री प्राणनाथ जी मंदिर ट्रस्ट के मंदिरों, गतिविधियों और सेवाओं की जानकारी देती है। वेबसाइट का उपयोग करते समय लागू कानूनों का पालन करें और वेबसाइट की सुरक्षा या संचालन में बाधा न डालें।', en: 'This website provides information about the temples, activities and services of Shri 108 Shri Prannath Ji Mandir Trust. Use it lawfully and do not interfere with its security or operation.' }] },
      { title: { hi: 'दान', en: 'Donations' }, paragraphs: [{ hi: 'दान स्वैच्छिक है और ट्रस्ट के धर्मार्थ उद्देश्यों के लिए उपयोग किया जाता है। दान विवरण भेजते समय सही जानकारी दें। दान की रसीद ट्रस्ट द्वारा उपलब्ध कराई जाती है।', en: 'Donations are voluntary and used for the Trust’s charitable purposes. Please provide accurate details when submitting donation information. Donation receipts are issued by the Trust.' }] },
      { title: { hi: 'वेबसाइट सामग्री', en: 'Website content' }, paragraphs: [{ hi: 'इस वेबसाइट पर उपलब्ध पाठ, चित्र और अन्य सामग्री ट्रस्ट या उसके अधिकृत प्रदाताओं की है। लिखित अनुमति के बिना सामग्री का पुनर्प्रकाशन या व्यावसायिक उपयोग न करें।', en: 'Text, images and other material on this website belong to the Trust or its authorised providers. Do not republish or use the content commercially without written permission.' }] },
      { title: { hi: 'संपर्क', en: 'Contact' }, paragraphs: [{ hi: 'नियमों या वेबसाइट के उपयोग के बारे में प्रश्न के लिए संपर्क पृष्ठ पर दिए गए ट्रस्ट संपर्क विवरण का उपयोग करें।', en: 'For questions about these terms or use of the website, see the Trust contact details on the Contact page.' }] },
    ],
  },
  privacy: {
    title: { hi: 'गोपनीयता जानकारी', en: 'Privacy information' },
    intro: { hi: 'यह स्थानीय पृष्ठ बताता है कि इस वेबसाइट पर उपलब्ध संपर्क सुविधा और जानकारी का उपयोग कैसे किया जाता है।', en: 'This local page explains how the contact feature and information on this website are used.' },
    sections: [
      { title: { hi: 'संपर्क फ़ॉर्म', en: 'Contact form' }, paragraphs: [{ hi: 'फ़ॉर्म में दिया गया नाम, फोन, ईमेल और संदेश आपकी पूछताछ का उत्तर देने के लिए उपयोग किया जाता है। बैंक पासवर्ड, कार्ड विवरण या अन्य गोपनीय भुगतान जानकारी फ़ॉर्म में न दें।', en: 'The name, phone, email and message entered in the form are used to respond to your enquiry. Do not submit bank passwords, card details or other sensitive payment information in the form.' }] },
      { title: { hi: 'दान', en: 'Donations' }, paragraphs: [{ hi: 'यह वेबसाइट ऑनलाइन भुगतान संसाधित नहीं करती। दान सीधे बैंक माध्यम से भेजने और रसीद हेतु ट्रस्ट से संपर्क करने का विवरण दान पृष्ठों पर दिया गया है।', en: 'This website does not process online payments. Donation pages explain how to contribute by bank transfer and contact the Trust for a receipt.' }] },
      { title: { hi: 'प्रश्न', en: 'Questions' }, paragraphs: [{ hi: 'व्यक्तिगत जानकारी के उपयोग के बारे में प्रश्न हो तो संपर्क पृष्ठ पर दिए गए ट्रस्ट के फोन या ईमेल पते का उपयोग करें।', en: 'For questions about the use of personal information, use the Trust phone numbers or email addresses listed on the Contact page.' }] },
    ],
  },
  refund: {
    title: { hi: 'दान वापसी एवं रद्दीकरण नीति', en: 'Donation refund and cancellation policy' },
    intro: { hi: 'अंतिम अद्यतन: 15 अगस्त 2024', en: 'Last updated: 15 August 2024' },
    sections: [
      { paragraphs: [{ hi: 'दान रद्द करने का अनुरोध दान के तुरंत बाद किया जाना चाहिए। सात दिन के बाद किया गया अनुरोध स्वीकार किया जाना सुनिश्चित नहीं है।', en: 'A cancellation request should be made immediately after the donation. Requests made more than seven days later may not be considered.' }] },
      { title: { hi: 'वापसी का अनुरोध कैसे करें', en: 'How to request a refund' }, paragraphs: [{ hi: 'महाप्रबंधक, श्री 108 श्री प्राणनाथ जी मंदिर ट्रस्ट के नाम आवेदन दें। आवेदन में नाम, मोबाइल नंबर, पता, ईमेल, रसीद संख्या, दान राशि, वापसी का कारण और आवश्यक प्रमाण शामिल करें।', en: 'Submit an application addressed to the General Manager, Shri 108 Shri Prannath Ji Mandir Trust. Include your name, mobile number, address, email, receipt number, donation amount, reason for the refund and supporting proof.' }] },
      { title: { hi: 'भुगतान या रसीद संबंधी समस्या', en: 'Payment or receipt issues' }, paragraphs: [{ hi: 'यदि बैंक या इंटरनेट समस्या के कारण राशि कट गई हो और रसीद न मिली हो, तो ट्रस्ट के कार्यालय से संपर्क करें। स्वीकृत धनवापसी को संसाधित होने में 16–30 दिन लग सकते हैं।', en: 'If money was debited because of a bank or internet issue and no receipt arrived, contact the Trust office. An approved refund may take 16–30 days to process.' }] },
    ],
  },
  howToDonate: {
    title: { hi: 'दान कैसे करें', en: 'How to donate' },
    intro: {
      hi: 'ऑनलाइन दान सेवा उपलब्ध न होने पर बैंक हस्तांतरण या अन्य स्वीकृत माध्यम से सेवा भेजें। दान के बाद ट्रस्ट को विवरण दें ताकि रसीद जारी की जा सके।',
      en: 'If online donation processing is unavailable, send your seva by bank transfer or another approved method. Share your donation details with the Trust so a receipt can be issued.',
    },
    sections: [
      { title: { hi: 'दान के बाद आवश्यक विवरण', en: 'Details to provide after donating' }, items: [{ hi: 'पूरा नाम और मोबाइल नंबर', en: 'Full name and mobile number' }, { hi: 'पता और ईमेल', en: 'Address and email' }, { hi: 'दान राशि, सेवा का उद्देश्य और भुगतान संदर्भ', en: 'Donation amount, purpose of seva and payment reference' }] },
      { title: { hi: 'संपर्क और रसीद', en: 'Contact and receipt' }, paragraphs: [{ hi: 'भंडारजी कार्यालय: 096916 01618; फोन: 07732 252046। ईमेल: support@padmavatipuridham.org। रसीद के लिए भुगतान प्रमाण और ऊपर दिए गए विवरण साझा करें।', en: 'Bhandarji office: 096916 01618; phone: 07732 252046. Email: support@padmavatipuridham.org. Share the payment proof and details above to request a receipt.' }] },
    ],
  },
  social: {
    title: { hi: 'सामाजिक माध्यम जानकारी', en: 'Social media information' },
    intro: { hi: 'सार्वजनिक वेबसाइट पते के बजाय इस पृष्ठ पर आधिकारिक चैनलों के नाम दिए गए हैं।', en: 'Official channel names are listed here without sending visitors to external websites.' },
    sections: [
      { title: { hi: 'आधिकारिक चैनल', en: 'Official channels' }, items: [
        { hi: 'Facebook — Padmavatipuri Dham Official', en: 'Facebook — Padmavatipuri Dham Official' },
        { hi: 'Instagram — @padmavatipuridhamofficial', en: 'Instagram — @padmavatipuridhamofficial' },
        { hi: 'YouTube — Padmavatipuri Dham Official', en: 'YouTube — Padmavatipuri Dham Official' },
        { hi: 'WhatsApp चैनल — Shri 5 Padmavatipuri Dham', en: 'WhatsApp channel — Shri 5 Padmavatipuri Dham' },
        { hi: 'Pinterest — Padmavatipuri Dham Official', en: 'Pinterest — Padmavatipuri Dham Official' },
        { hi: 'X — @Muktipith', en: 'X — @Muktipith' },
      ] },
    ],
  },
  downloads: {
    title: { hi: 'स्थानीय डाउनलोड और मीडिया', en: 'Local downloads and media' },
    intro: { hi: 'इस वेबसाइट पर उपलब्ध चित्र और कार्यक्रम-सूची स्थानीय रूप से देखें। जिन ऑडियो या दस्तावेज़ फ़ाइलों की स्थानीय प्रति उपलब्ध नहीं है, उनके लिए बाहरी वेबसाइट पर नहीं भेजा जाता।', en: 'View photos and event calendars available on this site. If an audio or document file is not hosted locally, this site will not send you to an external website for it.' },
    sections: [
      { title: { hi: 'स्थानीय संग्रह', en: 'Local collections' }, items: [{ hi: 'मंदिर चित्र — चित्रशाला पृष्ठ खोलें।', en: 'Temple photos — open the Gallery page.' }, { hi: 'भजन सूची — स्थानीय भजन पृष्ठ पर उपलब्ध शीर्षक देखें।', en: 'Bhajan list — view the titles on the local Bhajan page.' }, { hi: 'त्योहार और झिलना कार्यक्रम — मुख्य पृष्ठ पर स्थानीय चित्र देखें।', en: 'Festival and Jhilana calendars — view the local images on the Home page.' }] },
    ],
  },
  bhajans: {
    title: { hi: 'प्रणामी भजन, वाणी गायन और सेवा-पूजा', en: 'Pranami bhajans, Vani recitations and seva puja' },
    intro: { hi: 'मूल वेबसाइट पर उपलब्ध भजन सूची के शीर्षक नीचे दिए गए हैं। इस स्थानीय वेबसाइट पर ऑडियो फ़ाइलें होस्ट नहीं की गई हैं, इसलिए कोई बाहरी डाउनलोड लिंक नहीं दिया जाता।', en: 'The titles from the original Bhajan listing are preserved below. Audio files are not hosted on this local site, so no external download links are provided.' },
    sections: [
      { title: { hi: 'भजन सूची', en: 'Bhajan list' }, items: [
        { hi: 'भजो राजश्यामा — Bhajo Rajshyama', en: 'Bhajo Rajshyama' },
        { hi: 'मंत्र वही जो — Mantra Vahijo', en: 'Mantra Vahijo' },
        { hi: 'पद्मावती हे — Padmavati He', en: 'Padmavati He' },
        { hi: 'पन्ना की भूमि — Panna ki Bhumi', en: 'Panna ki Bhumi' },
        { hi: 'चलो परमधाम दर्शन को — Chalo Paramdham Ke Darshan Ko', en: 'Chalo Paramdham Ke Darshan Ko' },
        { hi: 'अगम के पार — Agam Ke Paar', en: 'Agam Ke Paar' },
        { hi: 'बिरहा गत रे — Biraha Gat Re', en: 'Biraha Gat Re' },
        { hi: 'जागिए श्री प्राणनाथ — Jagiye Shri Prannath', en: 'Jagiye Shri Prannath' },
        { hi: 'पहले आप पहचानो — Pehle Aap Pehchano', en: 'Pehle Aap Pehchano' },
        { hi: 'रहो दुनिया बाँवरी — Reho Duniya Banwari', en: 'Reho Duniya Banwari' },
        { hi: 'वैष्णव कहिए वाको — Vaishnav Kahiye', en: 'Vaishnav Kahiye' },
        { hi: 'चलो बुलावा आया है — Chalo Bulava Aaya Hai', en: 'Chalo Bulava Aaya Hai' },
      ] },
    ],
  },
  news: {
    title: { hi: 'समाचार और सूचनाएँ', en: 'News and announcements' },
    intro: { hi: 'स्थानीय समाचार पृष्ठ में ट्रस्ट से संबंधित उपलब्ध सूचनाएँ संकलित हैं।', en: 'This local news page collects the announcements available from the Trust.' },
    sections: [],
  },
}

const sourcePages: { to: string; label: L }[] = [
  { to: '/', label: { hi: 'मुख्य पृष्ठ', en: 'Home' } },
  { to: '/about-us', label: { hi: 'मंदिर एवं धाम परिचय', en: 'Temples and Dham' } },
  { to: '/trust-info', label: { hi: 'ट्रस्ट का इतिहास और जानकारी', en: 'Trust history and information' } },
  { to: '/contact-us', label: { hi: 'संपर्क एवं महत्वपूर्ण संपर्क', en: 'Contact and important contacts' } },
  { to: '/donation', label: { hi: 'दान जानकारी', en: 'Donation information' } },
  { to: '/how-to-donate', label: { hi: 'दान कैसे करें', en: 'How to Donate' } },
  { to: '/donate-offline', label: { hi: 'ऑफलाइन दान एवं बैंक विवरण', en: 'Offline donation and bank details' } },
  { to: '/legal-pages', label: { hi: 'कानूनी जानकारी', en: 'Legal information' } },
  { to: '/terms-and', label: { hi: 'नियम एवं शर्तें', en: 'Terms and conditions' } },
  { to: '/privacy-policy', label: { hi: 'गोपनीयता जानकारी', en: 'Privacy information' } },
  { to: '/refund-and-cancellation', label: { hi: 'वापसी एवं रद्दीकरण नीति', en: 'Refund and cancellation policy' } },
  { to: '/introduction-of-nijanand-sampradaycopy', label: { hi: 'निजानंद संप्रदाय', en: 'Nijanand Sampradaya' } },
  { to: '/photos', label: { hi: 'चित्रशाला', en: 'Photo gallery' } },
  { to: '/bhajan-audio-mp3', label: { hi: 'भजन सूची', en: 'Bhajan list' } },
  { to: '/wallpaper', label: { hi: 'मंदिर चित्र', en: 'Temple photos' } },
  { to: '/kamdar-lineage', label: { hi: 'कामदार परंपरा', en: 'Kamdar lineage' } },
  { to: '/1-ब्रह्ममुनी-श्री-गरीबदास-जी-महाराज', label: { hi: 'ब्रह्ममुनी श्री गरीबदास जी', en: 'Brahmamuni Shri Garibdas Ji' } },
  { to: '/3-कामदार-श्री-वृदांवन-जी-महाराज', label: { hi: 'कामदार श्री वृंदावन जी', en: 'Kamdar Shri Vrindavan Ji' } },
  { to: '/12-श्री-निर्मलदास-जी-कामदार-ठाकुरबब्बा', label: { hi: 'श्री निर्मलदास जी कामदार', en: 'Shri Nirmaldas Ji, Kamdar' } },
  { to: '/14-श्री-गोपालदास-जी-कामदार', label: { hi: 'श्री गोपालदास जी कामदार', en: 'Shri Gopaldas Ji, Kamdar' } },
  { to: '/18-श्री-जुगलदास-जी-कामदार', label: { hi: 'श्री जुगलदास जी कामदार', en: 'Shri Jugaldas Ji, Kamdar' } },
  { to: '/19-श्री-नन्दकुमार-जी-कामदार', label: { hi: 'श्री नन्दकुमार जी कामदार', en: 'Shri Nandkumar Ji, Kamdar' } },
  { to: '/20-श्री-चेतनदत्त-जी-महाराज', label: { hi: 'श्री चेतनदत्त जी महाराज', en: 'Shri Chetandatt Ji Maharaj' } },
  { to: '/परना-परमधाम-एक-परिचय', label: { hi: 'परना परमधाम परिचय', en: 'Parna Paramdham introduction' } },
  { to: '/landing-page-for-qr-code', label: { hi: 'आधिकारिक चैनल जानकारी', en: 'Official channel information' } },
  { to: '/blogs/post/enter-your-post-title', label: { hi: 'समाचार एवं पोस्ट', en: 'News and posts' } },
]

const sitePageGroups: { id: string; title: L; description: L; paths: string[] }[] = [
  {
    id: 'dham',
    title: { hi: 'धाम और मंदिर', en: 'The Dham and temples' },
    description: { hi: 'धाम का परिचय, मंदिर, परंपरा और आध्यात्मिक विरासत।', en: 'Explore the Dham, its temples, traditions and spiritual heritage.' },
    paths: ['/', '/about-us', '/परना-परमधाम-एक-परिचय', '/introduction-of-nijanand-sampradaycopy'],
  },
  {
    id: 'trust',
    title: { hi: 'ट्रस्ट और संपर्क', en: 'Trust and contact' },
    description: { hi: 'ट्रस्ट का इतिहास, संपर्क विवरण और आधिकारिक चैनल।', en: 'Trust history, contact information and official channel details.' },
    paths: ['/trust-info', '/contact-us', '/landing-page-for-qr-code'],
  },
  {
    id: 'seva',
    title: { hi: 'सेवा, दान और नीतियाँ', en: 'Seva, donations and policies' },
    description: { hi: 'दान के विकल्प, बैंक विवरण और स्थानीय नीतियाँ।', en: 'Donation guidance, bank details and local policies.' },
    paths: ['/donation', '/how-to-donate', '/donate-offline', '/legal-pages', '/terms-and', '/privacy-policy', '/refund-and-cancellation'],
  },
  {
    id: 'media',
    title: { hi: 'चित्र, भजन और समाचार', en: 'Gallery, bhajans and news' },
    description: { hi: 'स्थानीय चित्र, भजन सूची और धाम से जुड़ी सूचनाएँ।', en: 'Local photos, bhajan listings and updates from the Dham.' },
    paths: ['/photos', '/wallpaper', '/bhajan-audio-mp3', '/blogs/post/enter-your-post-title'],
  },
  {
    id: 'kamdar',
    title: { hi: 'कामदार परंपरा', en: 'Kamdar lineage' },
    description: { hi: 'कामदारों की परंपरा और उपलब्ध जीवन-परिचय।', en: 'The Kamdar lineage and available biographies.' },
    paths: [
      '/kamdar-lineage',
      '/1-ब्रह्ममुनी-श्री-गरीबदास-जी-महाराज',
      '/3-कामदार-श्री-वृदांवन-जी-महाराज',
      '/12-श्री-निर्मलदास-जी-कामदार-ठाकुरबब्बा',
      '/14-श्री-गोपालदास-जी-कामदार',
      '/18-श्री-जुगलदास-जी-कामदार',
      '/19-श्री-नन्दकुमार-जी-कामदार',
      '/20-श्री-चेतनदत्त-जी-महाराज',
    ],
  },
]

const profiles: Record<string, { title: L; image: string; body: L[] }> = {
  garibdas: {
    title: { hi: '1. ब्रह्ममुनी श्री गरीबदास जी महाराज', en: '1. Brahmamuni Shri Garibdas Ji Maharaj' },
    image: 'kamdar-01.png',
    body: [
      { hi: 'कामदार परंपरा में श्री गरीबदास जी को पहला महत्वपूर्ण पद प्रदान किया गया। वे सूरत के नागजी भाई थे और अपने परिवार को छोड़कर जागनी अभियान में शामिल हुए।', en: 'Shri Garibdas Ji was the first to hold the important Kamdar position. Born as Nagji Bhai of Surat, he left his family to join the Jagni mission.' },
      { hi: 'उनकी सेवा-निष्ठा से प्रभावित होकर महामति श्री प्राणनाथ जी ने उन्हें कामदार नियुक्त किया। उन्होंने दिल्ली से रामनगर तक जागनी अभियान यात्रा में सेवा की और वृद्धावस्था तथा अस्वस्थता के कारण विनयपूर्वक पद छोड़ा।', en: 'Impressed by his devotion to service, Mahamati Shri Prannath Ji appointed him Kamdar. He served during the Jagni mission from Delhi to Ramnagar and later stepped down due to age and ill health.' },
    ],
  },
  vrindavan: {
    title: { hi: '3. कामदार श्री वृंदावन जी महाराज', en: '3. Kamdar Shri Vrindavan Ji Maharaj' },
    image: 'kamdar-03.png',
    body: [
      { hi: 'श्री वृंदावन जी गुजरात के भुजनगर निवासी श्री हरिदास जी के पुत्र थे। परिवार ने सद्गुरु श्री देवचन्द्र जी से दीक्षा लेकर उनके चरणों में समर्पण किया।', en: 'Shri Vrindavan Ji was the son of Shri Haridas Ji of Bhujnagar, Gujarat. His family received initiation from Sadguru Shri Devchandra Ji and devoted themselves to his path.' },
      { hi: 'श्री लालदास जी के संदेश और सेवा के समय श्री वृंदावन जी को कामदारी सौंपी गई। पन्ना आगमन पर सेवा का कार्य बहुत व्यापक हो गया और उन्होंने पद पुनः श्री लालदास जी को सौंप दिया।', en: 'Shri Vrindavan Ji was entrusted with Kamdar service while Shri Laldas Ji carried messages and served the mission. When the work expanded after the arrival in Panna, he returned the responsibility to Shri Laldas Ji.' },
    ],
  },
  nirmaldas: {
    title: { hi: '12. श्री निर्मलदास जी कामदार (ठाकुरबब्बा)', en: '12. Shri Nirmaldas Ji, Kamdar (Thakur Baba)' },
    image: 'kamdar-12.png',
    body: [
      { hi: 'श्री उत्तमदास जी के बाद श्री निर्मलदास जी कामदार बने। वे स्थानीय समाज में ठाकुरबब्बा के नाम से प्रसिद्ध थे और वि.सं. 1848 में भक्तराज जी के परिवार में जन्मे। उन्होंने अपना जीवन भजन, पूजन और सुंदरसाथ की सेवा में बिताया।', en: 'Shri Nirmaldas Ji succeeded Shri Uttamdas Ji as Kamdar and was known locally as Thakur Baba. Born in Samvat 1848 into the family of Bhakt Raj Ji, he devoted his life to prayer and service to the Sundarsath.' },
      { hi: 'उन्होंने 28 वर्ष की आयु में कामदार पद संभाला और वृद्धावस्था तक लगभग सात दशकों तक सेवा की। वे सादगी और आत्मसंतोष के लिए जाने जाते थे। वि.सं. 1946 में वे परमधामवासी हुए।', en: 'He became Kamdar at age 28 and served for nearly seven decades, into old age. He was known for simplicity and contentment. He passed into Paramdham in Samvat 1946.' },
    ],
  },
  gopaldas: {
    title: { hi: '14. श्री गोपालदास जी कामदार', en: '14. Shri Gopaldas Ji, Kamdar' },
    image: 'kamdar-14.png',
    body: [
      { hi: 'श्री गोपालदास जी का जन्म वि.सं. 1858 में पद्मावतीपुरी धाम में हुआ। वे विद्वान, उदार हृदय और प्रसिद्ध वैद्य थे। परंपरा में उनके नाड़ी-ज्ञान और रोगियों की सेवा का उल्लेख मिलता है।', en: 'Shri Gopaldas Ji was born at Padmavatipuri Dham in Samvat 1858. He was learned, generous and a renowned physician; tradition remembers his diagnostic skill and care for patients.' },
      { hi: 'उन्होंने भजन लावनी और विषोद्वार नामक रचनाएँ कीं। वि.सं. 1946 में कामदारी संभाली और वि.सं. 1957 में शतायु होकर परमधामवासी हुए।', en: 'He composed works including Bhajan Lavani and Vishodwar. He became Kamdar in Samvat 1946 and passed into Paramdham at a great age in Samvat 1957.' },
    ],
  },
  jugaldas: {
    title: { hi: '18. श्री जुगलदास जी कामदार', en: '18. Shri Jugaldas Ji, Kamdar' },
    image: 'kamdar-18.png',
    body: [
      { hi: 'समिति और स्थानीय सुंदरसाथ की सहमति से पन्ना नरेश ने 19 नवम्बर 1927 को श्री जुगलदास जी को कामदार पद पर नियुक्त किया। उन्होंने नियुक्ति के समय भेंट देने की प्रथा बंद करवाने में भूमिका निभाई।', en: 'With the agreement of the committee and local Sundarsath, the ruler of Panna appointed Shri Jugaldas Ji Kamdar on 19 November 1927. He helped end the custom of making a payment upon appointment.' },
      { hi: 'उन्होंने मधुर व्यवहार और कुशलता से मंदिर व्यवस्था संभाली। वे औषधियाँ तैयार करवाते और समुदाय के साथ सहयोगपूर्ण संबंध रखते थे।', en: 'He managed temple affairs with tact and a gentle manner. He also prepared medicines and maintained cooperative relations with the community.' },
    ],
  },
  nandkumar: {
    title: { hi: '19. श्री नन्दकुमार जी कामदार', en: '19. Shri Nandkumar Ji, Kamdar' },
    image: 'kamdar-19.png',
    body: [
      { hi: 'श्री जुगलदास जी के बाद श्री नन्दकुमार जी को कामदार पद सौंपा गया। वे पूर्व कामदार श्री सुंदरदास जी के ज्येष्ठ पुत्र थे और मंदिर सेवा तथा पूजा में विशेष श्रद्धा रखते थे।', en: 'Shri Nandkumar Ji succeeded Shri Jugaldas Ji as Kamdar. He was the eldest son of former Kamdar Shri Sundardas Ji and was deeply devoted to temple worship and service.' },
      { hi: 'वे कीर्तन, फाग और धमार गायन में निपुण थे। मंदिर प्रबंधन और आने वाले सुंदरसाथ के ठहरने की व्यवस्था को उन्होंने अपना कर्तव्य माना और सन् 1950 तक पद संभाला।', en: 'He was skilled in kirtan, Phag and Dhamar singing. He considered temple management and arrangements for visiting Sundarsath his duty, and served until 1950.' },
    ],
  },
  chetandatt: {
    title: { hi: '20. श्री चेतनदत्त जी महाराज', en: '20. Shri Chetandatt Ji Maharaj' },
    image: 'kamdar-20.png',
    body: [
      { hi: 'पण्डित श्री चेतनदत्त जी का जन्म सन् 1916 में हुआ। संस्कृत अध्ययन के बाद वे श्री कृष्ण निजानंद माध्यमिक विद्यालय में अध्यापक बने और श्री मुखवाणी के विद्वान वक्ता तथा भजन मंडली के प्रमुख गायक रहे।', en: 'Pandit Shri Chetandatt Ji was born in 1916. After studying Sanskrit, he taught at Shri Krishna Nijanand Secondary School and became a noted speaker on Shri Mukhvani and a lead singer in the bhajan group.' },
      { hi: 'उन्होंने सन् 1950 के आसपास कामदार का दायित्व संभाला और ट्रस्ट बोर्ड के गठन में सहयोग दिया। बाद में वे प्रबंधक, प्रधानाध्यापक और मुक्तिपीठ पत्रिका के संपादक रहे; उनका अधिकांश जीवन मंदिर और धार्मिक शिक्षा की सेवा में बीता।', en: 'He took on the Kamdar role around 1950 and supported the formation of the Trust Board. He later served as manager, headmaster and editor of the Muktipith magazine, dedicating much of his life to the temple and religious education.' },
    ],
  },
}

type TrustMember = { role: L; name: L; location: L; phone: string; image?: string }

const localTrustMembers: TrustMember[] = [
  { role: { hi: 'संरक्षक', en: 'Patron' }, name: { hi: 'डॉ. श्री सदानंद जी महाराज', en: 'Dr. Shri Sadanand Ji Maharaj' }, location: { hi: 'वृंदावन', en: 'Vrindavan' }, phone: '8920287421', image: 'trustee-sadanand.png' },
  { role: { hi: 'कार्यवाहक अध्यक्ष', en: 'Acting President' }, name: { hi: 'श्री महेशभाई पटेल', en: 'Shri Maheshbhai Patel' }, location: { hi: 'हिम्मतनगर, गुजरात', en: 'Himmatnagar, Gujarat' }, phone: '9825348650', image: 'trustee-mahesh-patel.png' },
  { role: { hi: 'कार्यवाहक उपाध्यक्ष', en: 'Acting Vice President' }, name: { hi: 'श्री अशोक परनामी', en: 'Shri Ashok Parnami' }, location: { hi: 'जयपुर, राजस्थान', en: 'Jaipur, Rajasthan' }, phone: '9351611188', image: 'trustee-ashok-parnami.png' },
  { role: { hi: 'उपाध्यक्ष', en: 'Vice President' }, name: { hi: 'श्री दया कृष्ण दुबे', en: 'Shri Daya Krishna Dubey' }, location: { hi: 'पन्ना, मध्य प्रदेश', en: 'Panna, Madhya Pradesh' }, phone: '9425167975', image: 'trustee-daya-krishna-dubey.png' },
  { role: { hi: 'सचिव', en: 'Secretary' }, name: { hi: 'श्री प्रेम किशोर शर्मा', en: 'Shri Prem Kishore Sharma' }, location: { hi: 'पन्ना, मध्य प्रदेश', en: 'Panna, Madhya Pradesh' }, phone: '9752027873', image: 'trustee-prem-kishore-sharma.png' },
  { role: { hi: 'प्रबंधक', en: 'Manager' }, name: { hi: 'श्री आशीष कुमार शर्मा', en: 'Shri Aashish Kumar Sharma' }, location: { hi: 'पन्ना, मध्य प्रदेश', en: 'Panna, Madhya Pradesh' }, phone: '9131904221', image: 'trustee-aashish-sharma.png' },
  { role: { hi: 'न्यासी', en: 'Trustee' }, name: { hi: 'श्री राजेश शर्मा', en: 'Shri Rajesh Sharma' }, location: { hi: 'पन्ना, मध्य प्रदेश', en: 'Panna, Madhya Pradesh' }, phone: '8319132827', image: 'trustee-rajesh-sharma.png' },
  { role: { hi: 'न्यासी', en: 'Trustee' }, name: { hi: 'श्री प्रेम कुमार शर्मा', en: 'Shri Prem Kumar Sharma' }, location: { hi: 'पन्ना, मध्य प्रदेश', en: 'Panna, Madhya Pradesh' }, phone: '8770815286', image: 'trustee-prem-kumar-sharma.png' },
  { role: { hi: 'न्यासी · आवास प्रभारी', en: 'Trustee · Accommodation' }, name: { hi: 'श्री चिदानंद शर्मा', en: 'Shri Chidanand Sharma' }, location: { hi: 'पन्ना, मध्य प्रदेश', en: 'Panna, Madhya Pradesh' }, phone: '8982807440', image: 'trustee-chidanand-sharma.png' },
  { role: { hi: 'न्यासी · आवास प्रभारी', en: 'Trustee · Accommodation' }, name: { hi: 'श्री नरेंद्र धामी', en: 'Shri Narendra Dhami' }, location: { hi: 'पन्ना, मध्य प्रदेश', en: 'Panna, Madhya Pradesh' }, phone: '7000689237', image: 'trustee-narendra-dhami.png' },
  { role: { hi: 'न्यासी · भोजनालय व लंगर प्रभारी', en: 'Trustee · Dining hall and langar' }, name: { hi: 'श्री अनिल धामी', en: 'Shri Anil Dhami' }, location: { hi: 'पन्ना, मध्य प्रदेश', en: 'Panna, Madhya Pradesh' }, phone: '9425435162', image: 'trustee-anil-dhami.png' },
  { role: { hi: 'न्यासी · भोजनालय व लंगर प्रभारी', en: 'Trustee · Dining hall and langar' }, name: { hi: 'श्री दीपराज शर्मा', en: 'Shri Deepraj Sharma' }, location: { hi: 'पन्ना, मध्य प्रदेश', en: 'Panna, Madhya Pradesh' }, phone: '7566691312', image: 'trustee-deepraj-sharma.png' },
]

const outOfPannaTrustees: TrustMember[] = [
  { role: { hi: 'न्यासी', en: 'Trustee' }, name: { hi: 'श्री नारणभाई पटेल', en: 'Shri Naranbhai Patel' }, location: { hi: 'कच्छ-भुज, गुजरात', en: 'Kutch-Bhuj, Gujarat' }, phone: '9925737782', image: 'trustee-naranbhai-patel.png' },
  { role: { hi: 'न्यासी', en: 'Trustee' }, name: { hi: 'श्री गौतम ठक्कर', en: 'Shri Gautam Thakkar' }, location: { hi: 'मुंबई, महाराष्ट्र', en: 'Mumbai, Maharashtra' }, phone: '9820438741', image: 'trustee-gautam-thakkar.png' },
  { role: { hi: 'न्यासी', en: 'Trustee' }, name: { hi: 'श्री नवीनचंद्र शाह', en: 'Shri Navinchandra Shah' }, location: { hi: 'मुंबई, महाराष्ट्र', en: 'Mumbai, Maharashtra' }, phone: '8850877187', image: 'trustee-navinchandra-shah.png' },
  { role: { hi: 'न्यासी', en: 'Trustee' }, name: { hi: 'श्री गोवर्धन सिंह यादव', en: 'Shri Goverdhan Singh Yadav' }, location: { hi: 'दिल्ली', en: 'Delhi' }, phone: '9868494021', image: 'trustee-goverdhan-yadav.png' },
  { role: { hi: 'न्यासी', en: 'Trustee' }, name: { hi: 'श्री बच्चुभाई खाबड़', en: 'Shri Bachubhai Khabad' }, location: { hi: 'दाहोद, गुजरात', en: 'Dahod, Gujarat' }, phone: '9265583140', image: 'trustee-bachubhai-khabad.png' },
  { role: { hi: 'न्यासी', en: 'Trustee' }, name: { hi: 'श्री कमल परनामी', en: 'Shri Kamal Parnami' }, location: { hi: 'जयपुर, राजस्थान', en: 'Jaipur, Rajasthan' }, phone: '9929151941', image: 'trustee-kamal-parnami.png' },
  { role: { hi: 'न्यासी', en: 'Trustee' }, name: { hi: 'श्री विकास अग्रवाल', en: 'Shri Vikas Agarwal' }, location: { hi: 'रायगढ़, छत्तीसगढ़', en: 'Raigarh, Chhattisgarh' }, phone: '9301766600', image: 'trustee-vikas-agarwal.png' },
  { role: { hi: 'न्यासी', en: 'Trustee' }, name: { hi: 'श्री उपदेश शर्मा', en: 'Shri Updesh Sharma' }, location: { hi: 'भोपाल, मध्य प्रदेश', en: 'Bhopal, Madhya Pradesh' }, phone: '9424410063', image: 'trustee-placeholder.png' },
  { role: { hi: 'न्यासी', en: 'Trustee' }, name: { hi: 'श्री अमित शर्मा', en: 'Shri Amit Sharma' }, location: { hi: 'इंदौर, मध्य प्रदेश', en: 'Indore, Madhya Pradesh' }, phone: '8719004492', image: 'trustee-placeholder.png' },
  { role: { hi: 'न्यासी', en: 'Trustee' }, name: { hi: 'श्री हेमेन्द्र पटेल (राजुभाई)', en: 'Shri Hemendra Patel (Rajubhai)' }, location: { hi: 'संयुक्त राज्य अमेरिका', en: 'United States' }, phone: '+17134089399', image: 'trustee-placeholder.png' },
  { role: { hi: 'न्यासी', en: 'Trustee' }, name: { hi: 'श्री अमित सिंगल रावलवासिया', en: 'Shri Amit Singal Rawalwasia' }, location: { hi: 'भिवानी, हरियाणा', en: 'Bhiwani, Haryana' }, phone: '9215244463', image: 'trustee-placeholder.png' },
  { role: { hi: 'न्यासी', en: 'Trustee' }, name: { hi: 'श्री रोहितराज महाराज', en: 'Shri Rohitraj Maharaj' }, location: { hi: 'सिक्किम', en: 'Sikkim' }, phone: '9775960951', image: 'trustee-placeholder.png' },
  { role: { hi: 'न्यासी', en: 'Trustee' }, name: { hi: 'श्री बाबुभाई बी. परमार', en: 'Shri Babubhai B. Parmar' }, location: { hi: 'पिपलोद, गुजरात', en: 'Piplod, Gujarat' }, phone: '9427484323', image: 'trustee-placeholder.png' },
  { role: { hi: 'न्यासी', en: 'Trustee' }, name: { hi: 'श्री दिलीपभाई वेकरिया', en: 'Shri Dilipbhai Vekariya' }, location: { hi: 'राजकोट, गुजरात', en: 'Rajkot, Gujarat' }, phone: '9376478707', image: 'trustee-placeholder.png' },
]

export function AdditionalPage({ page }: { page: string }) {
  const { lang, t } = useLang()
  const content = pageContent[page]
  if (!content) return <PageFrame title={lang === 'hi' ? 'जानकारी उपलब्ध नहीं' : 'Information unavailable'}><p>{lang === 'hi' ? 'यह पृष्ठ अभी उपलब्ध नहीं है।' : 'This page is not available.'}</p></PageFrame>
  return <PageFrame title={t(content.title)}>
    {content.intro && <p className="mb-7 max-w-3xl leading-relaxed">{t(content.intro)}</p>}
    {page === 'nijanand' && <img src="/source-site/nijanand-intro.jpg" alt={lang === 'hi' ? 'निजानंद संप्रदाय का चित्र' : 'Nijanand Sampradaya'} className="mb-7 max-h-[34rem] w-full rounded-xl object-cover" loading="lazy" />}
    {page === 'trust' && <figure className="mb-7 overflow-hidden rounded-xl border border-gold/40 bg-white">
      <img src="/source-site/trustees.png" alt={lang === 'hi' ? 'मंदिर ट्रस्ट के न्यासी एक साथ' : 'Temple Trust trustees together'} className="w-full" loading="lazy" />
      <figcaption className="px-4 py-3 text-center text-sm text-maroon">{lang === 'hi' ? 'श्री 108 प्राणनाथ जी मंदिर ट्रस्ट के न्यासी' : 'Trustees of Shri 108 Prannath Ji Mandir Trust'}</figcaption>
    </figure>}
    {page === 'trust' && <>
      <section className="mb-7 rounded-xl border border-gold/40 bg-white p-5 md:p-7">
        <h2 className="mb-3 text-xl text-maroon">{lang === 'hi' ? 'कामदारों की परंपरा' : 'Kamdar lineage'}</h2>
        <p className="mb-4 leading-relaxed">{t(kamdarIntro)}</p>
        <ol className="grid list-decimal gap-x-8 gap-y-2 pl-6 sm:grid-cols-2 lg:grid-cols-4">
          {kamdars.map((person, index) => <li key={index}>{t(person)}</li>)}
        </ol>
        <div className="mt-5"><LocalLink to="/kamdar-lineage">{lang === 'hi' ? 'कामदारों का विस्तृत परिचय' : 'Read the Kamdar biographies'}</LocalLink></div>
      </section>
      <section className="mb-7 rounded-xl border border-gold/40 bg-white p-5 md:p-7">
        <h2 className="mb-5 text-xl text-maroon">{lang === 'hi' ? 'वर्तमान न्यासी एवं पदाधिकारी' : 'Current trustees and office holders'}</h2>
        <h3 className="mb-3 font-semibold text-maroon">{lang === 'hi' ? 'पन्ना एवं पदाधिकारी' : 'Panna and office holders'}</h3>
        <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {localTrustMembers.map((member) => <article key={member.phone} className="rounded-lg border border-gold/30 bg-ivory/50 p-4">
            {member.image && <img src={`/source-site/${member.image}`} alt={t(member.name)} loading="lazy" className="mb-3 h-40 w-full rounded-md bg-white object-contain" />}
            <p className="text-xs font-semibold uppercase tracking-wide text-saffron">{t(member.role)}</p>
            <h4 className="mt-1 font-semibold text-maroon">{t(member.name)}</h4>
            <p className="mt-1 text-sm">{t(member.location)}</p>
            <p className="mt-1 text-sm">{lang === 'hi' ? 'मोबाइल' : 'Phone'}: {member.phone}</p>
          </article>)}
        </div>
        <h3 className="mb-3 font-semibold text-maroon">{lang === 'hi' ? 'पन्ना से बाहर के न्यासी' : 'Trustees outside Panna'}</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {outOfPannaTrustees.map((member) => <article key={member.phone} className="rounded-lg border border-gold/30 bg-ivory/50 p-4">
            {member.image && <img src={`/source-site/${member.image}`} alt={member.image === 'trustee-placeholder.png' ? (lang === 'hi' ? 'न्यासी का चित्र उपलब्ध नहीं' : 'Trustee portrait unavailable') : t(member.name)} loading="lazy" className="mb-3 h-40 w-full rounded-md bg-white object-contain" />}
            <p className="text-xs font-semibold uppercase tracking-wide text-saffron">{t(member.role)}</p>
            <h4 className="mt-1 font-semibold text-maroon">{t(member.name)}</h4>
            <p className="mt-1 text-sm">{t(member.location)}</p>
            <p className="mt-1 text-sm">{lang === 'hi' ? 'मोबाइल' : 'Phone'}: {member.phone}</p>
          </article>)}
        </div>
      </section>
    </>}
    {page === 'legal' && <div className="flex flex-wrap gap-3">
      <LocalLink to="/terms-and">{lang === 'hi' ? 'नियम एवं शर्तें' : 'Terms and conditions'}</LocalLink>
      <LocalLink to="/privacy-policy">{lang === 'hi' ? 'गोपनीयता जानकारी' : 'Privacy information'}</LocalLink>
      <LocalLink to="/refund-and-cancellation">{lang === 'hi' ? 'वापसी नीति' : 'Refund policy'}</LocalLink>
    </div>}
    {page === 'terms' && <div className="mb-5"><LocalLink to="/privacy-policy">{lang === 'hi' ? 'गोपनीयता जानकारी' : 'Privacy information'}</LocalLink></div>}
    {page === 'news' && <div className="grid gap-5 md:grid-cols-3">
      {homeNews.map((item) => <article key={item.img} className="overflow-hidden rounded-xl border border-gold/40 bg-white">
        <img src={`/source-site/${item.img}`} alt={t(item.n)} className="block h-auto w-full object-contain" loading="lazy" />
        <div className="p-4"><h2 className="font-semibold text-maroon">{t(item.n)}</h2><p className="mt-2 text-sm">{t(item.d)}</p></div>
      </article>)}
    </div>}
    {content.sections.map((section, index) => <section key={index} className="mb-7 rounded-xl border border-gold/40 bg-white p-5 md:p-7">
      {section.title && <h2 className="mb-3 text-xl text-maroon">{t(section.title)}</h2>}
      {section.paragraphs?.map((paragraph, pIndex) => <p key={pIndex} className="mb-3 leading-relaxed last:mb-0">{t(paragraph)}</p>)}
      {section.items && <ul className="list-disc space-y-2 pl-6">{section.items.map((item, itemIndex) => <li key={itemIndex}>{t(item)}</li>)}</ul>}
    </section>)}
    {page === 'trust' && <nav aria-label={lang === 'hi' ? 'ट्रस्ट के स्थानीय पृष्ठ' : 'Local Trust pages'} className="mb-7 flex flex-wrap gap-3">
      <LocalLink to="/contact">{lang === 'hi' ? 'संपर्क पृष्ठ' : 'Contact page'}</LocalLink>
      <LocalLink to="/how-to-donate">{lang === 'hi' ? 'दान कैसे करें' : 'How to donate'}</LocalLink>
      <LocalLink to="/donation">{lang === 'hi' ? 'दान जानकारी' : 'Donation information'}</LocalLink>
      <LocalLink to="/social">{lang === 'hi' ? 'सामाजिक माध्यम जानकारी' : 'Social media information'}</LocalLink>
    </nav>}
    {page === 'downloads' && <div className="mt-5 flex flex-wrap gap-3">
      <LocalLink to="/gallery">{lang === 'hi' ? 'चित्रशाला खोलें' : 'Open Gallery'}</LocalLink>
      <LocalLink to="/bhajan-audio-mp3">{lang === 'hi' ? 'भजन सूची खोलें' : 'Open Bhajan list'}</LocalLink>
    </div>}
  </PageFrame>
}

export function KamdarBiography({ profile }: { profile: string }) {
  const { lang, t } = useLang()
  const item = profiles[profile]
  if (!item) return <PageFrame title={lang === 'hi' ? 'कामदार परिचय' : 'Kamdar biography'}><p>{lang === 'hi' ? 'इस परिचय की जानकारी उपलब्ध नहीं है।' : 'This biography is not available.'}</p></PageFrame>
  return <PageFrame title={t(item.title)}>
    <article className="grid gap-6 rounded-xl border border-gold/40 bg-white p-5 md:grid-cols-[minmax(12rem,0.7fr)_1fr] md:p-7">
      <img src={`/source-site/${item.image}`} alt={t(item.title)} className="mx-auto max-h-96 w-full max-w-sm rounded-lg object-contain" />
      <div>{item.body.map((paragraph, index) => <p key={index} className="mb-4 leading-relaxed last:mb-0">{t(paragraph)}</p>)}</div>
    </article>
    <div className="mt-6"><LocalLink to="/kamdar-lineage">{lang === 'hi' ? 'सभी कामदारों की सूची' : 'Full Kamdar lineage'}</LocalLink></div>
  </PageFrame>
}

export function SitePagesIndex() {
  const { lang, t } = useLang()
  const [query, setQuery] = useState('')
  const normalizedQuery = query.trim().toLocaleLowerCase()
  const filteredGroups = sitePageGroups.map((group) => ({
    ...group,
    pages: group.paths
      .map((path) => sourcePages.find((item) => item.to === path))
      .filter((item): item is (typeof sourcePages)[number] => Boolean(item))
      .filter((item) => !normalizedQuery || t(item.label).toLocaleLowerCase().includes(normalizedQuery)),
  })).filter((group) => group.pages.length > 0)
  const resultCount = filteredGroups.reduce((total, group) => total + group.pages.length, 0)
  return <div className="mx-auto max-w-6xl px-4 py-8 md:py-12">
    <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-maroon via-maroon to-[#54100f] px-6 py-8 text-ivory shadow-xl md:px-10 md:py-11">
      <div aria-hidden="true" className="absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full border border-white/10" />
      <div aria-hidden="true" className="absolute -right-4 -top-8 -z-10 h-40 w-40 rounded-full border border-white/10" />
      <div className="max-w-3xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-saffron">{lang === 'hi' ? 'श्री 5 पद्मावतीपुरी धाम' : 'Shri 5 Padmavatipuri Dham'}</p>
        <h1 className="text-3xl leading-tight md:text-5xl">{lang === 'hi' ? 'जानकारी केंद्र' : 'Information centre'}</h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory/85 md:text-base">
          {lang === 'hi'
            ? 'धाम, मंदिरों, ट्रस्ट, सेवा और परंपरा से जुड़ी जानकारी एक ही स्थान पर खोजें। सभी पृष्ठ इसी वेबसाइट पर खुलते हैं।'
            : 'Find information about the Dham, temples, Trust, seva and traditions in one place. Every page opens here on this website.'}
        </p>
      </div>
      <div className="mt-7 flex flex-wrap gap-3">
        <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-3">
          <span className="block text-2xl font-semibold text-saffron">{sourcePages.length}</span>
          <span className="text-xs text-ivory/80">{lang === 'hi' ? 'स्थानीय पृष्ठ' : 'Local pages'}</span>
        </div>
        <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-3">
          <span className="block text-2xl font-semibold text-saffron">{sitePageGroups.length}</span>
          <span className="text-xs text-ivory/80">{lang === 'hi' ? 'विषय' : 'Topics'}</span>
        </div>
        <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-3">
          <span className="block text-2xl font-semibold text-saffron">HI / EN</span>
          <span className="text-xs text-ivory/80">{lang === 'hi' ? 'द्विभाषी जानकारी' : 'Bilingual information'}</span>
        </div>
      </div>
    </section>

    <section className="-mt-5 mx-3 rounded-2xl border border-gold/30 bg-white p-4 shadow-lg sm:mx-6 sm:flex sm:items-center sm:gap-4 sm:p-5">
      <label htmlFor="site-page-search" className="mb-2 block font-semibold text-maroon sm:mb-0 sm:shrink-0">
        {lang === 'hi' ? 'पृष्ठ खोजें' : 'Find a page'}
      </label>
      <input
        id="site-page-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={lang === 'hi' ? 'मंदिर, दान, कामदार…' : 'Temples, donations, Kamdar…'}
        className="w-full rounded-xl border border-gold/50 bg-ivory/60 px-4 py-3 text-ink outline-none transition focus:border-maroon focus:ring-2 focus:ring-maroon/15"
      />
      <span className="mt-2 block text-sm text-ink/60 sm:mt-0 sm:shrink-0" aria-live="polite">
        {lang === 'hi' ? `${resultCount} पृष्ठ` : `${resultCount} pages`}
      </span>
    </section>

    <nav aria-label={lang === 'hi' ? 'विषय चुनें' : 'Browse topics'} className="mt-7 flex gap-2 overflow-x-auto pb-2">
      {sitePageGroups.map((group) => <a key={group.id} href={`#${group.id}`} className="shrink-0 rounded-full border border-gold/50 bg-white px-4 py-2 text-sm text-maroon transition hover:border-maroon hover:bg-maroon hover:text-white">
        {t(group.title)}
      </a>)}
    </nav>

    <div className="mt-5 space-y-10">
      {filteredGroups.map((group, groupIndex) => <section key={group.id} id={group.id} className="scroll-mt-28">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-saffron">{String(groupIndex + 1).padStart(2, '0')} / {t(group.title)}</p>
            <h2 className="text-2xl text-maroon md:text-3xl">{t(group.title)}</h2>
            <p className="mt-1 text-sm text-ink/65">{t(group.description)}</p>
          </div>
          <span className="hidden rounded-full bg-gold/20 px-3 py-1 text-sm font-semibold text-maroon sm:inline-flex">{group.pages.length}</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {group.pages.map((item, index) => <Link key={item.to} to={item.to} className="group flex min-h-24 items-center gap-4 rounded-2xl border border-gold/35 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-gold hover:shadow-lg focus-visible:outline-maroon">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ivory text-sm font-bold text-maroon transition group-hover:bg-saffron/25">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="min-w-0 flex-1 font-semibold leading-snug text-maroon">{t(item.label)}</span>
            <span aria-hidden="true" className="text-xl text-gold transition group-hover:translate-x-1 group-hover:text-maroon">›</span>
          </Link>)}
        </div>
      </section>)}
      {resultCount === 0 && <p className="rounded-2xl border border-gold/40 bg-white p-8 text-center text-ink/70">
        {lang === 'hi' ? 'कोई पृष्ठ नहीं मिला। दूसरा शब्द खोजें।' : 'No pages found. Try another search.'}
      </p>}
    </div>
  </div>
}

function PageFrame({ title, children }: { title: string; children: ReactNode }) {
  return <section className="mx-auto max-w-5xl px-4 py-12"><h1 className="mb-6 text-3xl text-maroon md:text-4xl">{title}</h1>{children}</section>
}

function LocalLink({ to, children }: { to: string; children: ReactNode }) {
  return <Link to={to} className="inline-block rounded-full bg-maroon px-5 py-2 text-white hover:bg-maroon/90">{children}</Link>
}
