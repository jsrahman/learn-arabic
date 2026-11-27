import { Quiz } from "./types";

export const quizLevel1Part3: Quiz = {
  id: "q1-3",
  levelId: 1,
  title: "Level 1 (Part 3): Horof Dots & Look-Alike Letters",
  titleBangla: "লেভেল ১ (পর্ব ৩): হরফের নুকতা ও সমরূপ পার্থক্য",
  description: "Master dot counts, dot positions, and the subtle visual differences between look-alike Arabic letter families.",
  descriptionBangla: "নুকতার সংখ্যা, অবস্থান এবং দেখতে একই রকম হরফগুলোর মধ্যকার সূক্ষ্ম পার্থক্য যাচাই করুন।",
  passingScore: 70,
  questions: [
    {
      id: "q1_3_1",
      type: "multiple_choice",
      question: "Which group of three letters shares the exact same flat boat shape, differing only in dots?",
      questionBangla: "নিচের কোন তিনটি হরফের মূল নৌকার মতো কাঠামো এক, কেবল নুকতার কারণে আলাদা?",
      options: [
        "ب, ت, ث",
        "ج, ح, خ",
        "س, ش, ص",
        "د, ذ, ر"
      ],
      correctIndex: 0,
      explanation: "Bā’ (ب), Tā’ (ت), and Thā’ (ث) share the exact same boat stroke, distinguished solely by 1 dot below, 2 above, or 3 above.",
      explanationBangla: "বা (ب), তা (ت) ও সা (ث) হরফের মূল কাঠামো হুবহু এক; কেবল নুকতার সংখ্যা ও অবস্থানে ভিন্নতা রয়েছে।"
    },
    {
      id: "q1_3_2",
      type: "multiple_choice",
      question: "Between Jīm (ج), Ḥā’ (ح), and Khā’ (خ), which one is completely dotless?",
      questionBangla: "জীম (ج), হা (ح) এবং খা (خ) হরফ তিনটির মধ্যে কোনটি সম্পূর্ণ নুকতাহীন?",
      promptText: "ج  /  ح  /  خ",
      options: ["Jīm (ج)", "Ḥā’ (ح)", "Khā’ (خ)", "All three have dots"],
      correctIndex: 1,
      explanation: "Ḥā’ (ح) has zero dots, whereas Jīm (ج) has 1 dot inside its belly and Khā’ (خ) has 1 dot on top.",
      explanationBangla: "হা (ح) সম্পূর্ণ নুকতাহীন; জীমের পেটে ১টি এবং খা-এর মাথায় ১টি নুকতা থাকে।"
    },
    {
      id: "q1_3_3",
      type: "multiple_choice",
      question: "How many dots does the letter Shīn (ش) carry above its three teeth?",
      questionBangla: "শীন (ش) হরফের তিন দাঁতের ওপরে মোট কতটি নুকতা থাকে?",
      promptText: "ش",
      options: ["No dots", "1 dot", "2 dots", "3 dots"],
      correctIndex: 3,
      explanation: "Shīn (ش) carries 3 dots arranged in a triangle above its three teeth, while Sīn (س) has no dots.",
      explanationBangla: "শীন (ش) হরফের ওপরে ৩টি নুকতা থাকে, পক্ষান্তরে সীন (س) নুকতাহীন।"
    },
    {
      id: "q1_3_4",
      type: "multiple_choice",
      question: "Which letter is the dotted twin of Ṣād (ص)?",
      questionBangla: "নিচের কোন হরফটি দেখতে সোয়াদ (ص)-এর মতো এবং এর ওপরে ১টি নুকতা থাকে?",
      promptText: "ص",
      options: ["Ṭā’ (ط)", "Ẓā’ (ظ)", "Ḍād (ض)", "Qāf (ق)"],
      correctIndex: 2,
      explanation: "Ḍād (ض) has the exact same shape as Ṣād (ص) with one dot placed above.",
      explanationBangla: "দোয়াদ (ض) দেখতে হুবহু সোয়াদের মতো, শুধু এর মাথায় একটি নুকতা থাকে।"
    },
    {
      id: "q1_3_5",
      type: "multiple_choice",
      question: "How do Ṭā’ (ط) and Ẓā’ (ظ) differ visually?",
      questionBangla: "তোয়া (ط) এবং যোয়া (ظ) হরফের মধ্যে বাহ্যিক পার্থক্য কী?",
      promptText: "ط  /  ظ",
      options: [
        "Ẓā’ has 1 dot above, while Ṭā’ has no dots",
        "Ṭā’ has 1 dot below, while Ẓā’ has 1 dot above",
        "Ẓā’ has no vertical mast",
        "Ṭā’ has 2 dots above"
      ],
      correctIndex: 0,
      explanation: "Both share an oval loop with a vertical mast, but Ṭā’ (ط) is dotless and Ẓā’ (ظ) has 1 dot above.",
      explanationBangla: "উভয়ের মূল আকৃতি এক, তবে তোয়া (ط) নুকতাহীন এবং যোয়া (ظ)-এর ওপরে একটি নুকতা থাকে।"
    },
    {
      id: "q1_3_6",
      type: "multiple_choice",
      question: "Which pair of throat letters shares the exact same open-C head shape?",
      questionBangla: "গলার কোন জোড়া হরফের মূল আকৃতি হুবহু এক, কেবল নুকতা দ্বারা আলাদা করা হয়?",
      options: [
        "هـ and ح",
        "ع and غ",
        "أ and ع",
        "خ and هـ"
      ],
      correctIndex: 1,
      explanation: "‘Ayn (ع) is dotless and Ghayn (غ) has 1 dot above the exact same shape.",
      explanationBangla: "আইন (ع) নুকতাহীন এবং গাইন (غ)-এর মাথায় ১টি নুকতা থাকে; উভয়ের আকৃতি এক।"
    },
    {
      id: "q1_3_7",
      type: "multiple_choice",
      question: "Which letter has TWO dots placed ABOVE it?",
      questionBangla: "নিচের কোন হরফটির ওপরে দুইটি নুকতা থাকে?",
      options: ["Yā’ (ي)", "Bā’ (ب)", "Qāf (ق)", "Nūn (ن)"],
      correctIndex: 2,
      explanation: "Qāf (ق) and Tā’ (ت) are the two letters with 2 dots above; Yā’ (ي) has 2 dots below.",
      explanationBangla: "ক্বাফ (ق) এবং তা (ت)-এর ওপরে ২টি নুকতা থাকে; ইয়া (ي)-এর নুকতা নিচে থাকে।"
    },
    {
      id: "q1_3_8",
      type: "multiple_choice",
      question: "How can you tell isolated Fā’ (ف) apart from isolated Wāw (و)?",
      questionBangla: "একক রূপে ফা (ف) এবং ওয়াও (و) এর মধ্যে প্রধান পার্থক্য কী?",
      promptText: "ف  /  و",
      options: [
        "Wāw has 1 dot above and Fā’ has none",
        "Fā’ has 2 dots above",
        "Wāw sits flat on the line while Fā’ drops down",
        "Fā’ has 1 dot above and a flat boat-like tray on the line; Wāw is dotless with a curved tail below"
      ],
      correctIndex: 3,
      explanation: "Fā’ (ف) carries 1 dot above and sits flat on the baseline, whereas Wāw (و) has no dot and curves below.",
      explanationBangla: "ফা (ف)-এর ওপরে ১টি নুকতা ও সমান তল থাকে, আর ওয়াও (و) নুকতাহীন এবং এর লেজ নিচে নামে।"
    },
    {
      id: "q1_3_9",
      type: "multiple_choice",
      question: "What distinguishes Nūn (ن) from Bā’ (ب) besides dot placement?",
      questionBangla: "নুকতার অবস্থান ছাড়াও নূন (ن) এবং বা (ب) এর আকৃতিতে পার্থক্য কী?",
      promptText: "ب  /  ن",
      options: [
        "Bā’ has 1 dot below a wide flat boat; Nūn has 1 dot inside a deeper, narrower cup dropping below the line",
        "Nūn has 2 dots inside",
        "Bā’ drops deeply below the line",
        "They have identical shapes"
      ],
      correctIndex: 0,
      explanation: "Bā’ (ب) rests flat on the line with 1 dot below; Nūn (ن) drops into a deeper bowl below the line with 1 dot inside.",
      explanationBangla: "বা (ب) লাইনের ওপর চওড়া ও সমান (নিচে ১ নুকতা); নূন (ن) লাইনের নিচে নামা গভীর বাটি (মাঝে ১ নুকতা)।"
    },
    {
      id: "q1_3_10",
      type: "multiple_choice",
      question: "Which two letters are the ONLY ones in Arabic with THREE dots?",
      questionBangla: "সমগ্র আরবি বর্ণমালায় কেবল কোন দুটি হরফে তিনটি করে নুকতা থাকে?",
      options: [
        "ت and ق",
        "ث and ش",
        "ج and خ",
        "ض and ظ"
      ],
      correctIndex: 1,
      explanation: "Only Thā’ (ث) and Shīn (ش) carry three dots, and in both cases the dots sit above the letter.",
      explanationBangla: "কেবল সা (ث) এবং শীন (ش) হরফে তিনটি করে নুকতা থাকে।"
    },
    {
      id: "q1_3_11",
      type: "multiple_choice",
      question: "How do Dāl (د) and Rā’ (ر) differ in shape, even though both are dotless?",
      questionBangla: "দাল (د) এবং র (ر) উভয়ই নুকতাহীন হলেও এদের গঠনের পার্থক্য কী?",
      promptText: "د  /  ر",
      options: [
        "Rā’ sits completely above the line",
        "Dāl curves deeply beneath the line",
        "Dāl has a sharp bend sitting on the line; Rā’ is a smooth crescent sweeping below the line",
        "Dāl connects to the left while Rā’ does not"
      ],
      correctIndex: 2,
      explanation: "Dāl (د) rests on the baseline with an angled corner, while Rā’ (ر) glides smoothly below the baseline.",
      explanationBangla: "দাল (د) কোণাকৃতির হয়ে লাইনের ওপর থাকে; র (ر) মসৃণ বাঁক নিয়ে লাইনের নিচে নেমে যায়।"
    },
    {
      id: "q1_3_12",
      type: "multiple_choice",
      question: "Which dotless pair is distinguished by the hook at the bottom of Lām (ل)?",
      questionBangla: "কোন নুকতাহীন জোড়ার একটি সোজা দণ্ড এবং অন্যটির নিচে বড়শির মতো বাঁক রয়েছে?",
      promptText: "ا  /  ل",
      options: [
        "Kāf (ك) and Dāl (د)",
        "Rā’ (ر) and Wāw (و)",
        "Alif (ا) and Dāl (د)",
        "Alif (ا) and Lām (ل)"
      ],
      correctIndex: 3,
      explanation: "Alif (ا) ends straight at the baseline, whereas Lām (ل) continues below the line in a leftward hook.",
      explanationBangla: "আলিফ (ا) লাইনের ওপর শেষ হয়, আর লাম (ل) লাইনের নিচে বড়শির মতো বাঁক নেয়।"
    },
    {
      id: "q1_3_13",
      type: "multiple_choice",
      question: "Which letter has ONE dot inside its closed/semi-closed lower curve?",
      questionBangla: "কোন হরফটির ভেতরের বা পেটের অংশে একটি নুকতা থাকে?",
      options: ["Jīm (ج)", "Khā’ (خ)", "Ghayn (غ)", "Zāy (ز)"],
      correctIndex: 0,
      explanation: "Jīm (ج) holds its single dot inside the belly curve; Khā’, Ghayn, and Zāy all carry their dot on top.",
      explanationBangla: "জীম (ج) হরফের নুকতাটি এর পেটের ভেতরে অবস্থান করে।"
    },
    {
      id: "q1_3_14",
      type: "multiple_choice",
      question: "Which pair of dotted letters is matched by BOTH having 1 dot above, differing only in a flat vs curved base?",
      questionBangla: "নিচের কোন দুটি হরফেরই মাথায় ১টি নুকতা থাকে, কিন্তু একটি লাইনের ওপর থাকে ও অন্যটি নিচে নামে?",
      options: [
        "خ and غ",
        "ذ and ز",
        "ب and ن",
        "ت and ق"
      ],
      correctIndex: 1,
      explanation: "Dhāl (ذ) sits on the line with 1 dot above; Zāy (ز) curves below the line with 1 dot above.",
      explanationBangla: "যাল (ذ) লাইনের ওপর থাকে ও মাথায় ১ নুকতা; যা (ز) লাইনের নিচে বাঁকা হয়ে নামে ও মাথায় ১ নুকতা।"
    },
    {
      id: "q1_3_15",
      type: "multiple_choice",
      question: "How many dots does Mīm (م) have?",
      questionBangla: "মীম (م) হরফে কতটি নুকতা থাকে?",
      promptText: "م",
      options: ["1 dot above", "1 dot below", "0 dots (dotless)", "2 dots above"],
      correctIndex: 2,
      explanation: "Mīm (م) is one of the 13 dotless (Muhmalah) letters in Arabic.",
      explanationBangla: "মীম (م) সম্পূর্ণ নুকতাহীন; এটি ১৩টি নুকতাবিহীন হরফের একটি।"
    },
    {
      id: "q1_3_16",
      type: "multiple_choice",
      question: "Which letter looks like a small closed circle on a stem with 2 dots above when marking feminine nouns at word endings?",
      questionBangla: "শব্দের শেষে ব্যবহৃত গোল আকৃতির ও উপরে দুই নুকতা বিশিষ্ট বিশেষ হরফটি কী?",
      promptText: "ة",
      options: ["Hā’ (هـ)", "Qāf (ق)", "Tā’ (ت)", "Tā’ Marbūṭah (ة)"],
      correctIndex: 3,
      explanation: "Tā’ Marbūṭah (ة) combines the circular form of Hā’ (ه) with the two top dots of Tā’ (ت).",
      explanationBangla: "তা মারবূতাহ (ة) দেখতে গোল হা-এর মতো এবং এর ওপরে ২টি নুকতা থাকে।"
    },
    {
      id: "q1_3_17",
      type: "multiple_choice",
      question: "Which of these sets contains ONLY dotless letters (Muhmalah)?",
      questionBangla: "নিচের কোন দলের সবগুলো হরফই নুকতাহীন (মুহমালাহ্)?",
      options: [
        "ح, د, ر, س, ص, ط, ع",
        "ح, خ, د, ذ, ر, ز",
        "س, ش, ص, ض, ط, ظ",
        "ا, ب, ح, د, ع, ف"
      ],
      correctIndex: 0,
      explanation: "All seven letters in (ح, د, ر, س, ص, ط, ع) are completely free of dots.",
      explanationBangla: "ح, د, ر, س, ص, ط, ع — এই প্রতিটি হরফই সম্পূর্ণ নুকতাহীন।"
    },
    {
      id: "q1_3_18",
      type: "multiple_choice",
      question: "Which of these sets contains ONLY dotted letters (Mu‘jamah)?",
      questionBangla: "নিচের কোন দলের সবগুলো হরফেই নুকতা রয়েছে (মু'জামাহ্)?",
      options: [
        "ج, ح, خ, ذ, ز",
        "ت, ث, ذ, ز, ش, ض, ظ",
        "ص, ض, ط, ظ, ع, غ",
        "ف, ق, ك, ل, ن"
      ],
      correctIndex: 1,
      explanation: "Every letter in (ت, ث, ذ, ز, ش, ض, ظ) carries one, two, or three dots.",
      explanationBangla: "ت, ث, ذ, ز, ش, ض, ظ — এই সবগুলো হরফেই নুকতা রয়েছে।"
    },
    {
      id: "q1_3_19",
      type: "multiple_choice",
      question: "How many Arabic letters carry EXACTLY ONE dot?",
      questionBangla: "আরবি ২৮টি হরফের মধ্যে ঠিক একটি করে নুকতা রয়েছে কতটি হরফে?",
      options: ["6 letters", "8 letters", "10 letters", "12 letters"],
      correctIndex: 2,
      explanation: "Ten letters have 1 dot: ب, ج, خ, ذ, ز, ض, ظ, غ, ف, ن.",
      explanationBangla: "মোট ১০টি হরফে ঠিক ১টি করে নুকতা থাকে: ب, ج, خ, ذ, ز, ض, ظ, غ, ف, ن।"
    },
    {
      id: "q1_3_20",
      type: "multiple_choice",
      question: "Which letter has a miniature handwritten Kāf symbol inside it rather than a dot?",
      questionBangla: "নুকতার পরিবর্তে ভেতরে ছোট হস্তলিখিত প্রতীক থাকে কোন হরফে?",
      promptText: "ك",
      options: ["Lām (ل)", "Qāf (ق)", "‘Ayn (ع)", "Kāf (ك)"],
      correctIndex: 3,
      explanation: "Isolated Kāf (ك) has no dots; the mark inside it is a miniature Kāf (Shakl al-Kāf).",
      explanationBangla: "একক কাফ (ك) নুকতাহীন; এর ভেতরের চিহ্নটি একটি ছোট কাফ প্রতীক (শাকলুল কাফ)।"
    }
  ]
};
