import { Quiz } from "./types";

export const quizLevel1Part2: Quiz = {
  id: "q1-2",
  levelId: 1,
  title: "Level 1 (Part 2): 28 Arabic Letters (Horof) Recognition",
  titleBangla: "লেভেল ১ (পর্ব ২): ২৮টি আরবি হরফ ও নাম শনাক্তকরণ",
  description: "Identify all 28 Arabic letters from Alif to Yaa by their isolated shape and authentic name.",
  descriptionBangla: "আলিফ থেকে ইয়া পর্যন্ত আরবির ২৮টি একক হরফের আকৃতি ও সঠিক নাম নিখুঁতভাবে চিনে নিন।",
  passingScore: 70,
  questions: [
    {
      id: "q1_2_1",
      type: "multiple_choice",
      question: "What is the name of this upright, dotless first letter of the Arabic alphabet?",
      questionBangla: "আরবি বর্ণমালার প্রথম এবং নুকতাহীন সোজা দণ্ডের মতো এই হরফটির নাম কী?",
      promptText: "ا",
      options: ["Alif (আলিফ)", "Lām (লাম)", "Dāl (দাল)", "Wāw (ওয়াও)"],
      correctIndex: 0,
      explanation: "Alif (ا) is the first letter of the Arabic alphabet—a clean vertical stroke with no dots.",
      explanationBangla: "আলিফ (ا) আরবি বর্ণমালার প্রথম হরফ; এটি নুকতাহীন একটি সোজা খাড়া দাগ।"
    },
    {
      id: "q1_2_2",
      type: "multiple_choice",
      question: "Identify this boat-shaped letter carrying one dot underneath.",
      questionBangla: "নৌকার মতো কাঠামো এবং নিচে একটি নুকতা বিশিষ্ট এই হরফটির নাম কী?",
      promptText: "ب",
      options: ["Tā’ (তা)", "Bā’ (বা)", "Nūn (নূন)", "Yā’ (ইয়া)"],
      correctIndex: 1,
      explanation: "Bā’ (ب) has a horizontal boat shape with a single dot placed underneath.",
      explanationBangla: "বা (ب) হরফের কাঠামো নৌকার মতো এবং এর নিচে ঠিক একটি নুকতা থাকে।"
    },
    {
      id: "q1_2_3",
      type: "multiple_choice",
      question: "Which Arabic letter corresponds to the name 'Tā’' (তা)?",
      questionBangla: "নিচের কোন হরফটি 'তা' (Tā’) নামে পরিচিত?",
      options: ["ب", "ث", "ت", "ن"],
      correctIndex: 2,
      explanation: "Tā’ (ت) has the boat shape with two dots placed side by side above.",
      explanationBangla: "তা (ت) হরফের উপরে পাশাপাশি দুটি নুকতা থাকে।"
    },
    {
      id: "q1_2_4",
      type: "multiple_choice",
      question: "What is the name of this letter with three dots arranged above its base?",
      questionBangla: "উপরে তিনটি নুকতা বিশিষ্ট এই হরফটির নাম কী?",
      promptText: "ث",
      options: ["Tā’ (তা)", "Shīn (শীন)", "Sīn (সীন)", "Thā’ (সা)"],
      correctIndex: 3,
      explanation: "Thā’ (ث) carries three dots above a single boat base.",
      explanationBangla: "সা (ث) হরফের উপরে তিনটি নুকতা থাকে।"
    },
    {
      id: "q1_2_5",
      type: "multiple_choice",
      question: "Identify this letter that holds a single dot inside its curved belly.",
      questionBangla: "পেটের ভেতরে একটি নুকতা ধারণকারী এই হরফটির নাম কী?",
      promptText: "ج",
      options: ["Jīm (জীম)", "Ḥā’ (হা)", "Khā’ (খা)", "‘Ayn (আইন)"],
      correctIndex: 0,
      explanation: "Jīm (ج) holds one dot centered inside its curved lower belly.",
      explanationBangla: "জীম (ج) হরফের পেটের ভেতরে একটি নুকতা থাকে।"
    },
    {
      id: "q1_2_6",
      type: "multiple_choice",
      question: "Which letter is 'Ḥā’' (হা - নুকতাহীন)?",
      questionBangla: "নিচের কোন হরফটি নুকতাহীন মধ্য-কণ্ঠের 'হা' (Ḥā’)?",
      options: ["ج", "ح", "خ", "هـ"],
      correctIndex: 1,
      explanation: "Ḥā’ (ح) shares the exact stroke of Jīm and Khā’ but has zero dots.",
      explanationBangla: "হা (ح) জীম ও খা-এর মতো একই আকৃতির কিন্তু সম্পূর্ণ নুকতাহীন।"
    },
    {
      id: "q1_2_7",
      type: "multiple_choice",
      question: "What is the name of this letter with a single dot resting on top of its arch?",
      questionBangla: "মাথার ওপরে একটি নুকতা বিশিষ্ট এই হরফটির নাম কী?",
      promptText: "خ",
      options: ["Ḥā’ (হা)", "Jīm (জীম)", "Khā’ (খা)", "Ghayn (গাইন)"],
      correctIndex: 2,
      explanation: "Khā’ (خ) is distinguished by having one dot on its upper crown.",
      explanationBangla: "খা (خ) হরফের মাথার ওপরে একটি নুকতা থাকে।"
    },
    {
      id: "q1_2_8",
      type: "multiple_choice",
      question: "Which Arabic letter corresponds to the name 'Dāl' (দাল)?",
      questionBangla: "নিচের কোন হরফটি 'দাল' (Dāl)?",
      options: ["ذ", "ر", "ز", "د"],
      correctIndex: 3,
      explanation: "Dāl (د) is an open angled curve resting on the baseline with no dots.",
      explanationBangla: "দাল (د) নুকতাহীন একটি কোণাকৃতির হরফ যা লাইনের ওপর বসে থাকে।"
    },
    {
      id: "q1_2_9",
      type: "multiple_choice",
      question: "Name this angled letter that carries one dot above its top arm.",
      questionBangla: "উপরে একটি নুকতা বিশিষ্ট এই হরফটির নাম কী?",
      promptText: "ذ",
      options: ["Dhāl (যাল)", "Dāl (দাল)", "Zāy (যা)", "Rā’ (র)"],
      correctIndex: 0,
      explanation: "Dhāl (ذ) looks like Dāl with one dot placed above it.",
      explanationBangla: "যাল (ذ) দেখতে দালের মতো এবং এর উপরে একটি নুকতা থাকে।"
    },
    {
      id: "q1_2_10",
      type: "multiple_choice",
      question: "Identify this smooth, dotless crescent-shaped letter that curves below the line.",
      questionBangla: "লাইনের নিচে বাঁকানো নুকতাহীন এই হরফটির নাম কী?",
      promptText: "ر",
      options: ["Zāy (যা)", "Rā’ (র)", "Wāw (ওয়াও)", "Dāl (দাল)"],
      correctIndex: 1,
      explanation: "Rā’ (ر) is a smooth, dotless downward crescent curve.",
      explanationBangla: "র (ر) হলো নুকতাহীন একটি মসৃণ বাঁকা চাঁদের মতো হরফ।"
    },
    {
      id: "q1_2_11",
      type: "multiple_choice",
      question: "Which letter is 'Zāy' (যা)?",
      questionBangla: "নিচের কোন হরফটি 'যা' (Zāy)?",
      options: ["ر", "ذ", "ز", "ظ"],
      correctIndex: 2,
      explanation: "Zāy (ز) has the crescent stroke of Rā’ with one dot on top.",
      explanationBangla: "যা (ز) হরফটির গঠন র-এর মতো এবং মাথায় একটি নুকতা থাকে।"
    },
    {
      id: "q1_2_12",
      type: "multiple_choice",
      question: "What is the name of this dotless letter featuring three teeth and a tail bowl?",
      questionBangla: "তিনটি দাঁত ও নুকতাহীন বাটির মতো শেষাংশযুক্ত এই হরফটির নাম কী?",
      promptText: "س",
      options: ["Shīn (শীন)", "Ṣād (সোয়াদ)", "Thā’ (সা)", "Sīn (সীন)"],
      correctIndex: 3,
      explanation: "Sīn (س) has three small teeth followed by a rounded tail with no dots.",
      explanationBangla: "সীন (س) হরফে তিনটি ছোট দাঁত থাকে এবং কোনো নুকতা থাকে না।"
    },
    {
      id: "q1_2_13",
      type: "multiple_choice",
      question: "Identify this three-toothed letter crowned with three dots above.",
      questionBangla: "তিন দাঁত ও উপরে তিনটি নুকতা বিশিষ্ট এই হরফটির নাম কী?",
      promptText: "ش",
      options: ["Shīn (শীন)", "Sīn (সীন)", "Thā’ (সা)", "Ḍād (দোয়াদ)"],
      correctIndex: 0,
      explanation: "Shīn (ش) has the same base as Sīn but carries three dots above its teeth.",
      explanationBangla: "শীন (ش) হরফের তিনটি দাঁতের ওপরে তিনটি নুকতা থাকে।"
    },
    {
      id: "q1_2_14",
      type: "multiple_choice",
      question: "Which Arabic letter corresponds to 'Ṣād' (সোয়াদ)?",
      questionBangla: "নিচের কোন হরফটি 'সোয়াদ' (Ṣād)?",
      options: ["ض", "ص", "ط", "س"],
      correctIndex: 1,
      explanation: "Ṣād (ص) has a closed oval loop followed by a deep bowl and has no dots.",
      explanationBangla: "সোয়াদ (ص) নুকতাহীন, যার মাথা ডিম্বাকৃতি ও শেষে গভীর পেয়ালা থাকে।"
    },
    {
      id: "q1_2_15",
      type: "multiple_choice",
      question: "What is the name of this letter shaped like Ṣād with one dot above?",
      questionBangla: "ডিম্বাকার মাথার ওপরে একটি নুকতা বিশিষ্ট এই হরফটির নাম কী?",
      promptText: "ض",
      options: ["Ṣād (সোয়াদ)", "Ẓā’ (যোয়া)", "Ḍād (দোয়াদ)", "Ṭā’ (তোয়া)"],
      correctIndex: 2,
      explanation: "Ḍād (ض) is the dotted partner of Ṣād, carrying one dot above its oval head.",
      explanationBangla: "দোয়াদ (ض) হলো সোয়াদের আকৃতির ওপর একটি নুকতাযুক্ত হরফ।"
    },
    {
      id: "q1_2_16",
      type: "multiple_choice",
      question: "Which letter is 'Ṭā’' (তোয়া)?",
      questionBangla: "নিচের কোন হরফটি 'তোয়া' (Ṭā’)?",
      options: ["ظ", "ص", "ض", "ط"],
      correctIndex: 3,
      explanation: "Ṭā’ (ط) consists of an oval base with a tall upright stroke and zero dots.",
      explanationBangla: "তোয়া (ط) হরফে ডিম্বাকার ভিত্তির সাথে একটি খাড়া দণ্ড থাকে এবং কোনো নুকতা থাকে না।"
    },
    {
      id: "q1_2_17",
      type: "multiple_choice",
      question: "Identify this upright-mast letter with a single dot on top.",
      questionBangla: "খাড়া দণ্ড ও মাথায় একটি নুকতা বিশিষ্ট এই হরফটির নাম কী?",
      promptText: "ظ",
      options: ["Ẓā’ (যোয়া)", "Ṭā’ (তোয়া)", "Ḍād (দোয়াদ)", "Dhāl (যাল)"],
      correctIndex: 0,
      explanation: "Ẓā’ (ظ) looks like Ṭā’ with one dot placed above.",
      explanationBangla: "যোয়া (ظ) দেখতে তোয়ার মতো, তবে এর ওপরে একটি নুকতা থাকে।"
    },
    {
      id: "q1_2_18",
      type: "multiple_choice",
      question: "What is the name of this dotless letter with an open small upper C-curve and large lower curve?",
      questionBangla: "উপরে ছোট ও নিচে বড় খোলা বক্ররেখা বিশিষ্ট নুকতাহীন এই হরফটির নাম কী?",
      promptText: "ع",
      options: ["Ghayn (গাইন)", "‘Ayn (আইন)", "Ḥā’ (হা)", "Hamzah (হামযাহ)"],
      correctIndex: 1,
      explanation: "‘Ayn (ع) has a small open upper crescent and larger lower sweep, with no dots.",
      explanationBangla: "আইন (ع) নুকতাহীন হরফ, যার মাথার অংশ ছোট অর্ধবৃত্তের মতো খোলা থাকে।"
    },
    {
      id: "q1_2_19",
      type: "multiple_choice",
      question: "Which Arabic letter corresponds to 'Ghayn' (গাইন)?",
      questionBangla: "নিচের কোন হরফটি 'গাইন' (Ghayn)?",
      options: ["ع", "خ", "غ", "ف"],
      correctIndex: 2,
      explanation: "Ghayn (غ) shares the shape of ‘Ayn but carries one dot above its head.",
      explanationBangla: "গাইন (غ) হরফের গঠন আইনের মতো, কিন্তু এর মাথায় একটি নুকতা থাকে।"
    },
    {
      id: "q1_2_20",
      type: "multiple_choice",
      question: "Identify this looped-head letter resting flat on the line with one dot above.",
      questionBangla: "লাইনের ওপর সমানভাবে বসা এবং মাথায় এক নুকতা বিশিষ্ট এই হরফটির নাম কী?",
      promptText: "ف",
      options: ["Qāf (ক্বাফ)", "Wāw (ওয়াও)", "Mīm (মীম)", "Fā’ (ফা)"],
      correctIndex: 3,
      explanation: "Fā’ (ف) has a small loop head, a flat tray sitting on the line, and one dot above.",
      explanationBangla: "ফা (ف) হরফের মাথা গোল, নিচের অংশ লাইনের ওপর সমান থাকে এবং ওপরে ১টি নুকতা থাকে।"
    },
    {
      id: "q1_2_21",
      type: "multiple_choice",
      question: "Name this looped-head letter with two dots above and a deep bowl dropping below the line.",
      questionBangla: "উপরে দুইটি নুকতা এবং লাইনের নিচে নামা গভীর পেয়ালাযুক্ত এই হরফটির নাম কী?",
      promptText: "ق",
      options: ["Qāf (ক্বাফ)", "Fā’ (ফা)", "Nūn (নূন)", "Tā’ (তা)"],
      correctIndex: 0,
      explanation: "Qāf (ق) has two dots above its looped head and a deep rounded basin below the line.",
      explanationBangla: "ক্বাফ (ق) হরফের ওপরে ২টি নুকতা থাকে এবং এর গোল বাটি লাইনের নিচে নেমে যায়।"
    },
    {
      id: "q1_2_22",
      type: "multiple_choice",
      question: "Which Arabic letter corresponds to 'Kāf' (কাফ)?",
      questionBangla: "নিচের কোন হরফটি 'কাফ' (Kāf)?",
      options: ["ل", "ك", "ق", "د"],
      correctIndex: 1,
      explanation: "Kāf (ك) has a wide L-like frame sitting on the line with a small Kāf symbol inside.",
      explanationBangla: "কাফ (ك) হরফের কাঠামোর ভেতরে একটি ছোট হস্তলিখিত কাফ চিহ্ন থাকে।"
    },
    {
      id: "q1_2_23",
      type: "multiple_choice",
      question: "Identify this tall vertical stroke that hooks gracefully below the baseline.",
      questionBangla: "উপর থেকে নেমে লাইনের নিচে বড়শির মতো বাঁকানো এই হরফটির নাম কী?",
      promptText: "ل",
      options: ["Alif (আলিফ)", "Kāf (কাফ)", "Lām (লাম)", "Nūn (নূন)"],
      correctIndex: 2,
      explanation: "Lām (ل) descends vertically like Alif and curves leftward into a hook under the line.",
      explanationBangla: "লাম (ل) ওপর থেকে সোজা নেমে লাইনের নিচে বাঁক নেয়।"
    },
    {
      id: "q1_2_24",
      type: "multiple_choice",
      question: "Which Arabic letter corresponds to 'Mīm' (মীম)?",
      questionBangla: "নিচের কোন হরফটি 'মীম' (Mīm)?",
      options: ["و", "هـ", "ف", "م"],
      correctIndex: 3,
      explanation: "Mīm (م) has a small closed round head with a straight downward tail and no dots.",
      explanationBangla: "মীম (م) নুকতাহীন, যার ছোট গোল মাথা ও নিচের দিকে একটি লেজ থাকে।"
    },
    {
      id: "q1_2_25",
      type: "multiple_choice",
      question: "What is the name of this deep bowl letter holding one dot right in its center?",
      questionBangla: "গভীর বাটির মাঝে ঠিক একটি নুকতা বিশিষ্ট এই হরফটির নাম কী?",
      promptText: "ن",
      options: ["Nūn (নূন)", "Bā’ (বা)", "Qāf (ক্বাফ)", "Yā’ (ইয়া)"],
      correctIndex: 0,
      explanation: "Nūn (ن) forms a deep rounded cup below the line with one centered dot inside.",
      explanationBangla: "নূন (ن) হরফের গভীর বাটির মাঝে একটি নুকতা থাকে।"
    },
    {
      id: "q1_2_26",
      type: "multiple_choice",
      question: "Identify this dotless letter written in its initial/standalone reference form as (هـ).",
      questionBangla: "নুকতাহীন এই হরফটির (هـ) নাম কী?",
      promptText: "هـ",
      options: ["Ḥā’ (হা - গলার মাঝের)", "Hā’ (হা - বুকঘেঁষা)", "Mīm (মীম)", "Wāw (ওয়াও)"],
      correctIndex: 1,
      explanation: "Hā’ (هـ) is dotless and articulated softly from the deepest part of the throat.",
      explanationBangla: "হা (هـ) নুকতাহীন হরফ যা গলার গভীরতম অংশ থেকে উচ্চারিত হয়।"
    },
    {
      id: "q1_2_27",
      type: "multiple_choice",
      question: "Which letter is 'Wāw' (ওয়াও)?",
      questionBangla: "নিচের কোন হরফটি 'ওয়াও' (Wāw)?",
      options: ["ر", "ف", "و", "م"],
      correctIndex: 2,
      explanation: "Wāw (و) has a dotless circular head on the line and a curved tail descending below.",
      explanationBangla: "ওয়াও (و) নুকতাহীন; এর গোল মাথা লাইনের ওপর এবং লেজ লাইনের নিচে নামে।"
    },
    {
      id: "q1_2_28",
      type: "multiple_choice",
      question: "What is the name of the final letter of the Arabic alphabet with two dots underneath?",
      questionBangla: "নিচে দুইটি নুকতা বিশিষ্ট আরবি বর্ণমালার শেষ হরফটির নাম কী?",
      promptText: "ي",
      options: ["Tā’ (তা)", "Bā’ (বা)", "Nūn (নূন)", "Yā’ (ইয়া)"],
      correctIndex: 3,
      explanation: "Yā’ (ي) is the 28th letter of the Arabic alphabet and has two dots placed underneath.",
      explanationBangla: "ইয়া (ي) আরবি বর্ণমালার ২৮তম হরফ এবং এর নিচে পাশাপাশি দুটি নুকতা থাকে।"
    }
  ]
};
