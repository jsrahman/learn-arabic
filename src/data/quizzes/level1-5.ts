import { Quiz } from "./types";

export const quizLevel1Part5: Quiz = {
  id: "q1-5",
  levelId: 1,
  title: "Level 1 (Part 5): Horof Order, Connectors & Properties",
  titleBangla: "লেভেল ১ (পর্ব ৫): হরফের ক্রম, সংযোগ ও শ্রেণিবিন্যাস",
  description: "Test your command of the Hijā'ī alphabetical sequence, the 6 non-connecting letters, and heavy vs. light letter classification.",
  descriptionBangla: "হিজায়ী বর্ণক্রমে হরফের অবস্থান, বামে সংযোগহীন ৬টি হরফ এবং ভারী ও হালকা হরফের শ্রেণিবিন্যাস যাচাই করুন।",
  passingScore: 70,
  questions: [
    {
      id: "q1_5_1",
      type: "multiple_choice",
      question: "How many primary letters are in the standard Arabic Hijā'ī alphabet?",
      questionBangla: "প্রচলিত আরবি হিজায়ী বর্ণমালায় মূল হরফ কতটি?",
      options: ["26 letters", "28 letters", "30 letters", "32 letters"],
      correctIndex: 1,
      explanation: "The standard Arabic Hijā'ī alphabet consists of 28 primary consonants (or 29 when Hamzah is counted separately from Alif).",
      explanationBangla: "প্রচলিত আরবি বর্ণমালায় মূল হরফ ২৮টি (হামযাহকে আলিফ থেকে আলাদা ধরলে ২৯টি)।"
    },
    {
      id: "q1_5_2",
      type: "multiple_choice",
      question: "Which letter comes immediately AFTER Khā’ (خ) in the Arabic alphabet?",
      questionBangla: "আরবি বর্ণমালার ক্রমানুসারে খা (خ) হরফের ঠিক পরের হরফ কোনটি?",
      promptText: "ج  ←  ح  ←  خ  ←  ؟",
      options: ["Dāl (د)", "Dhāl (ذ)", "Rā’ (ر)", "Jīm (ج)"],
      correctIndex: 0,
      explanation: "The sequence runs: Jīm (ج), Ḥā’ (ح), Khā’ (خ), followed immediately by Dāl (د).",
      explanationBangla: "জীম, হা, খা-এর ঠিক পরেই দাল (د) অবস্থান করে।"
    },
    {
      id: "q1_5_3",
      type: "multiple_choice",
      question: "Which letter comes immediately BEFORE Sīn (س) in standard alphabetical order?",
      questionBangla: "সীন (س) হরফের ঠিক আগের হরফ কোনটি?",
      promptText: "؟  ←  س  ←  ش",
      options: ["Rā’ (ر)", "Zāy (ز)", "Ṣād (ص)", "Dhāl (ذ)"],
      correctIndex: 1,
      explanation: "The sequence is: Dāl (د), Dhāl (ذ), Rā’ (ر), Zāy (ز), Sīn (س).",
      explanationBangla: "বর্ণক্রমে সীন (س)-এর ঠিক আগে যা (ز) অবস্থিত।"
    },
    {
      id: "q1_5_4",
      type: "multiple_choice",
      question: "In the sequence Ḍād (ض) → Ṭā’ (ط) → Ẓā’ (ظ), which letter comes next?",
      questionBangla: "দোয়াদ (ض), তোয়া (ط), যোয়া (ظ) — এর ঠিক পরবর্তী হরফ কোনটি?",
      promptText: "ض  ←  ط  ←  ظ  ←  ؟",
      options: ["Fā’ (ف)", "Ghayn (غ)", "‘Ayn (ع)", "Qāf (ق)"],
      correctIndex: 2,
      explanation: "After Ẓā’ (ظ) comes ‘Ayn (ع), followed by Ghayn (غ).",
      explanationBangla: "যোয়া (ظ)-এর ঠিক পরে আইন (ع) এবং তারপর গাইন (غ) আসে।"
    },
    {
      id: "q1_5_5",
      type: "multiple_choice",
      question: "Which letter comes directly between Qāf (ق) and Lām (ل)?",
      questionBangla: "ক্বাফ (ق) এবং লাম (ل) হরফের ঠিক মাঝখানে কোন হরফটি অবস্থিত?",
      promptText: "ق  ←  ؟  ←  ل",
      options: ["Fā’ (ف)", "Mīm (م)", "Nūn (ن)", "Kāf (ك)"],
      correctIndex: 3,
      explanation: "The sequence is: Fā’ (ف), Qāf (ق), Kāf (ك), Lām (ل).",
      explanationBangla: "ক্রমটি হলো: ফা (ف), ক্বাফ (ق), কাফ (ك), লাম (ل)।"
    },
    {
      id: "q1_5_6",
      type: "multiple_choice",
      question: "Which set lists ALL 6 Arabic letters that NEVER connect to the letter following them on the left?",
      questionBangla: "নিচের কোন তালিকায় বাম দিকে কখনো জোড়া না লাগা (অবন্ধনযোগ্য) ৬টি হরফই সঠিকভাবে দেওয়া আছে?",
      options: [
        "ا, د, ذ, ر, ز, و",
        "ا, ب, د, ر, ل, و",
        "ا, د, ذ, ر, ط, و",
        "د, ذ, ر, ز, ع, و"
      ],
      correctIndex: 0,
      explanation: "Only 6 letters never connect to the left: Alif (ا), Dāl (د), Dhāl (ذ), Rā’ (ر), Zāy (ز), and Wāw (و).",
      explanationBangla: "বামে সংযোগহীন ৬টি হরফ হলো: আলিফ (ا), দাল (د), যাল (ذ), র (ر), যা (ز), এবং ওয়াও (و)।"
    },
    {
      id: "q1_5_7",
      type: "multiple_choice",
      question: "How many Arabic letters CAN connect on BOTH sides (right and left)?",
      questionBangla: "আরবি ২৮টি হরফের মধ্যে কতটি হরফ ডানে ও বামে উভয় দিকেই জোড়া লাগতে পারে?",
      options: ["20 letters", "22 letters", "24 letters", "26 letters"],
      correctIndex: 1,
      explanation: "Out of 28 letters, 6 do not connect to the left, leaving 22 letters that connect on both sides.",
      explanationBangla: "২৮টির মধ্যে ৬টি বামে জোড়া লাগে না, তাই বাকি ২২টি হরফ উভয় দিকেই জোড়া লাগে।"
    },
    {
      id: "q1_5_8",
      type: "multiple_choice",
      question: "Which of the following is NOT one of the 6 non-connecting letters?",
      questionBangla: "নিচের কোন হরফটি বামে সংযোগহীন ৬টি হরফের অন্তর্ভুক্ত নয়?",
      options: ["Dāl (د)", "Wāw (و)", "Lām (ل)", "Zāy (ز)"],
      correctIndex: 2,
      explanation: "Lām (ل) connects cleanly to both preceding and following letters; Dāl, Wāw, and Zāy never connect to the left.",
      explanationBangla: "লাম (ل) ডানে ও বামে উভয় দিকেই যুক্ত হয়; এটি বামে সংযোগহীন হরফ নয়।"
    },
    {
      id: "q1_5_9",
      type: "multiple_choice",
      question: "How many letters in the Arabic alphabet are permanently heavy / elevated (Ḥurūf al-Isti‘lā’)?",
      questionBangla: "আরবি বর্ণমালায় সর্বদা ভারী বা মোটা করে উচ্চারিত হরফ (হুরুফে ইস্তি'লা) মোট কতটি?",
      options: ["5 letters", "6 letters", "8 letters", "7 letters"],
      correctIndex: 3,
      explanation: "There are exactly 7 permanently heavy letters, remembered by the phrase خُصَّ ضَغْطٍ قِظْ: خ, ص, ض, غ, ط, ق, ظ.",
      explanationBangla: "সর্বদা ভারী বা মোটা হরফ ৭টি (খুস্সা দাগতিন কিয): خ, ص, ض, غ, ط, ق, ظ।"
    },
    {
      id: "q1_5_10",
      type: "multiple_choice",
      question: "Which group contains ONLY permanently heavy (Musta‘lī) letters?",
      questionBangla: "নিচের কোন দলের সবগুলো হরফই সর্বদা ভারী ও মোটা (মুস্তা'লী)?",
      options: [
        "خ, ص, ض, غ, ط, ق, ظ",
        "س, ص, ض, ط, ظ, ع, غ",
        "ح, خ, ص, ض, ط, ق, ك",
        "خ, ذ, ز, ص, ض, ط, ق"
      ],
      correctIndex: 0,
      explanation: "The 7 Isti‘lā’ letters are exclusively: Khā’ (خ), Ṣād (ص), Ḍād (ض), Ghayn (غ), Ṭā’ (ط), Qāf (ق), and Ẓā’ (ظ).",
      explanationBangla: "খ, সোয়াদ, দোয়াদ, গাইন, তোয়া, ক্বাফ ও যোয়া — এই ৭টি হরফ সর্বদা ভারী।"
    },
    {
      id: "q1_5_11",
      type: "multiple_choice",
      question: "Which of the following is a LIGHT (Muraqqaq) letter, not a heavy Isti‘lā’ letter?",
      questionBangla: "নিচের কোন হরফটি ভারী নয়, বরং পাতলা ও হালকা হরফ?",
      options: ["Qāf (ق)", "Kāf (ك)", "Ghayn (غ)", "Ḍād (ض)"],
      correctIndex: 1,
      explanation: "Kāf (ك) is always light, unlike its heavy uvular neighbor Qāf (ق).",
      explanationBangla: "কাফ (ك) সর্বদা হালকা হরফ, পক্ষান্তরে ক্বাফ (ق), গাইন (غ) ও দোয়াদ (ض) ভারী হরফ।"
    },
    {
      id: "q1_5_12",
      type: "multiple_choice",
      question: "Which two letters are articulated purely from the throat's middle region (Wasaṭ al-Ḥalq)?",
      questionBangla: "কণ্ঠনালীর মধ্যভাগ থেকে উচ্চারিত দুটি হরফ কী কী?",
      options: ["ء and هـ", "غ and خ", "ع and ح", "ق and ك"],
      correctIndex: 2,
      explanation: "‘Ayn (ع) and Ḥā’ (ح) originate from the exact middle of the throat.",
      explanationBangla: "আইন (ع) এবং হা (ح) কণ্ঠনালীর মধ্যভাগ থেকে উচ্চারিত হয়।"
    },
    {
      id: "q1_5_13",
      type: "multiple_choice",
      question: "Which set contains the FOUR letters associated with the lips (Ash-Shafatān)?",
      questionBangla: "দুই ঠোঁট বা ঠোঁট-দাঁতের সাহায্যে উচ্চারিত ৪টি হরফের সঠিক দল কোনটি?",
      options: [
        "ب, ت, م, ن",
        "ف, ق, م, و",
        "ب, ث, م, ي",
        "ف, ب, م, و"
      ],
      correctIndex: 3,
      explanation: "The four labial letters are Fā’ (ف), Bā’ (ب), Mīm (م), and Wāw (و).",
      explanationBangla: "ফা (ف), বা (ب), মীম (م) ও ওয়াও (و) — এই ৪টি ঠোঁটের সাহায্যে উচ্চারিত হয়।"
    },
    {
      id: "q1_5_14",
      type: "multiple_choice",
      question: "What are the two special names scholars use to divide dotted vs. dotless Arabic letters?",
      questionBangla: "নুকতাযুক্ত ও নুকতাহীন হরফকে আরবি পরিভাষায় যথাক্রমে কী বলা হয়?",
      options: [
        "Mu‘jamah (dotted) and Muhmalah (dotless)",
        "Musta‘liyah and Mustafilah",
        "Shamsiyyah and Qamariyyah",
        "Maddah and Līn"
      ],
      correctIndex: 0,
      explanation: "Dotted letters are called Ḥurūf Mu‘jamah (15 letters) and dotless letters are called Ḥurūf Muhmalah (13 letters).",
      explanationBangla: "নুকতাযুক্ত ১৫টি হরফকে মু'জামাহ্ এবং নুকতাহীন ১৩টি হরফকে মুহমালাহ্ বলা হয়।"
    },
    {
      id: "q1_5_15",
      type: "multiple_choice",
      question: "Which three letters are known as the three 'whistling' letters (Ḥurūf aṣ-Ṣafīr)?",
      questionBangla: "শিসযুক্ত ধ্বনির কারণে কোন তিনটি হরফকে 'হুরুফে সাফীর' বলা হয়?",
      options: [
        "ث, ذ, ظ",
        "ص, ز, س",
        "ش, ج, ي",
        "ت, د, ط"
      ],
      correctIndex: 1,
      explanation: "Ṣād (ص), Zāy (ز), and Sīn (س) produce a distinct whistling resonance called Ṣafīr.",
      explanationBangla: "সোয়াদ (ص), যা (ز) এবং সীন (س) — এই তিনটি হরফে শিসের মতো ধ্বনি (সাফীর) থাকে।"
    },
    {
      id: "q1_5_16",
      type: "multiple_choice",
      question: "Which three letters are the soft interdental triplet articulated with the tongue tip at the upper teeth edges?",
      questionBangla: "জিহ্বার ডগা সামনের ওপরের দাঁতের আগায় লাগিয়ে উচ্চারিত তিনটি হরফ কী কী?",
      options: [
        "ت, د, ط",
        "س, ش, ص",
        "ث, ذ, ظ",
        "ج, ح, خ"
      ],
      correctIndex: 2,
      explanation: "Thā’ (ث), Dhāl (ذ), and Ẓā’ (ظ) are the three interdental letters.",
      explanationBangla: "সা (ث), যাল (ذ) এবং যোয়া (ظ) জিহ্বার ডগা ও ওপরের দাঁতের আগা থেকে উচ্চারিত হয়।"
    },
    {
      id: "q1_5_17",
      type: "multiple_choice",
      question: "What is the special glyph (لا) formed by combining Lām and Alif called?",
      questionBangla: "লাম ও আলিফের সমন্বয়ে গঠিত বিশেষ চিহ্নটির (لا) নাম কী?",
      promptText: "لا",
      options: ["Tā’ Marbūṭah", "Hamzah", "Shakl al-Kāf", "Lām-Alif"],
      correctIndex: 3,
      explanation: "Lām-Alif (لا) is the mandatory calligraphic ligature whenever Alif immediately follows Lām.",
      explanationBangla: "লাম-আলিফ (لا) হলো লামের পর আলিফ যুক্ত হলে গঠিত বিশেষ লিগেচার রূপ।"
    },
    {
      id: "q1_5_18",
      type: "multiple_choice",
      question: "Which character represents the true glottal stop consonant in Arabic, distinct from the vowel-carrier Alif?",
      questionBangla: "স্বরতন্ত্রী বন্ধ করে ঝটকার সাথে উচ্চারিত প্রকৃত ব্যঞ্জনবর্ণ (Glottal Stop) কোনটি?",
      promptText: "ء",
      options: ["Hamzah (ء)", "‘Ayn (ع)", "Alif (ا)", "Hā’ (هـ)"],
      correctIndex: 0,
      explanation: "Hamzah (ء) is the true glottal stop consonant; standalone Alif (ا) is a long-vowel carrier or seat.",
      explanationBangla: "হামযাহ (ء) হলো প্রকৃত কণ্ঠনালীর ঝটকাযুক্ত হরফ, আর আলিফ (ا) সাধারণত দীর্ঘ স্বর বা আসন হিসেবে ব্যবহৃত হয়।"
    },
    {
      id: "q1_5_19",
      type: "multiple_choice",
      question: "Which sequence correctly places the final four letters of the Arabic alphabet?",
      questionBangla: "আরবি বর্ণমালার সর্বশেষ চারটি হরফের সঠিক ক্রম কোনটি?",
      options: [
        "ن ← هـ ← ي ← و",
        "ن ← هـ ← و ← ي",
        "م ← ن ← و ← ي",
        "هـ ← ن ← و ← ي"
      ],
      correctIndex: 1,
      explanation: "The Hijā'ī alphabet ends with: Nūn (ن), Hā’ (هـ), Wāw (و), and Yā’ (ي).",
      explanationBangla: "বর্ণমালার শেষ চারটি হরফের সঠিক ক্রম হলো: নূন (ن), হা (هـ), ওয়াও (و), ইয়া (ي)।"
    },
    {
      id: "q1_5_20",
      type: "multiple_choice",
      question: "Which two letters are known as the two deep throat letters (Aqṣā al-Ḥalq)?",
      questionBangla: "কণ্ঠনালীর সর্বনিম্ন বা বুকঘেঁষা অংশ থেকে উচ্চারিত দুটি হরফ কী কী?",
      options: [
        "ع and ح",
        "غ and خ",
        "ء and هـ",
        "ق and ك"
      ],
      correctIndex: 2,
      explanation: "Hamzah (ء) and Hā’ (هـ) are articulated from Aqṣā al-Ḥalq, the deepest part of the throat.",
      explanationBangla: "হামযাহ (ء) এবং হা (هـ) কণ্ঠনালীর গভীরতম অংশ (আকসায়ে হলক্ব) থেকে উচ্চারিত হয়।"
    }
  ]
};
