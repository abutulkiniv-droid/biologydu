import type { Quiz, QuizQuestion, GradeNumber } from "@/lib/content/types";
import { lessons } from "@/data/lessons";

const gradeTestTitles: Record<GradeNumber, { uz: string; ru: string; en: string }> = {
  5: { uz: "5-sinf: Tirik tabiat asoslari testi", ru: "5 класс: тест по основам живой природы", en: "Grade 5: foundations of living nature" },
  6: { uz: "6-sinf: Botanika asoslari testi", ru: "6 класс: тест по основам ботаники", en: "Grade 6: botany foundations" },
  7: { uz: "7-sinf: Zoologiya asoslari testi", ru: "7 класс: тест по основам зоологии", en: "Grade 7: zoology foundations" },
  8: { uz: "8-sinf: Inson anatomiyasi testi", ru: "8 класс: тест по анатомии человека", en: "Grade 8: human anatomy" },
  9: { uz: "9-sinf: Hujayra va irsiyat testi", ru: "9 класс: тест по клетке и наследственности", en: "Grade 9: cells and heredity" },
  10: { uz: "10-sinf: Evolyutsiya testi", ru: "10 класс: тест по эволюции", en: "Grade 10: evolution" },
  11: { uz: "11-sinf: Biotexnologiya testi", ru: "11 класс: тест по биотехнологии", en: "Grade 11: biotechnology" },
};

const gradeTestDescriptions: Record<GradeNumber, { uz: string; ru: string; en: string }> = {
  5: {
    uz: "Tirik organizmlar belgilari, o‘simlik va hayvonlar haqida qisqa tekshiruv testi.",
    ru: "Короткий проверочный тест о признаках живых организмов, растениях и животных.",
    en: "A short check on the characteristics of living organisms, plants and animals.",
  },
  6: {
    uz: "O‘simlik hujayrasi va fotosintez bo‘yicha bilimlaringizni tekshiring.",
    ru: "Проверьте знания о растительной клетке и фотосинтезе.",
    en: "Check your knowledge of the plant cell and photosynthesis.",
  },
  7: {
    uz: "Umurtqasiz va umurtqali hayvonlar bo‘yicha test.",
    ru: "Тест по беспозвоночным и позвоночным животным.",
    en: "A test on invertebrate and vertebrate animals.",
  },
  8: {
    uz: "Qon aylanish va nafas olish tizimlari bo‘yicha test.",
    ru: "Тест по кровеносной и дыхательной системам.",
    en: "A test on the circulatory and respiratory systems.",
  },
  9: {
    uz: "Hujayra organoidlari, DNK va irsiyat bo‘yicha test.",
    ru: "Тест по органоидам клетки, ДНК и наследственности.",
    en: "A test on cell organelles, DNA and heredity.",
  },
  10: {
    uz: "Evolyutsiya, tabiiy tanlanish va populyatsiyalar bo‘yicha test.",
    ru: "Тест по эволюции, естественному отбору и популяциям.",
    en: "A test on evolution, natural selection and populations.",
  },
  11: {
    uz: "Biotexnologiya, rekombinant DNK va gen tahrirlash bo‘yicha test.",
    ru: "Тест по биотехнологии, рекомбинантной ДНК и редактированию генов.",
    en: "A test on biotechnology, recombinant DNA and gene editing.",
  },
};

const extraQuestions: Record<number, QuizQuestion[]> = {
  10: [
    {
      id: "gt10-q4",
      prompt: {
        uz: "Ekotizimning asosiy tarkibiy qismlari qaysilar?",
        ru: "Каковы основные компоненты экосистемы?",
        en: "What are the main components of an ecosystem?",
      },
      options: {
        uz: ["Faqat o‘simliklar", "Biotik va abiotik omillar", "Faqat hayvonlar", "Faqat tuproq"],
        ru: ["Только растения", "Биотические и абиотические факторы", "Только животные", "Только почва"],
        en: ["Only plants", "Biotic and abiotic factors", "Only animals", "Only soil"],
      },
      correctIndex: 1,
      explanation: {
        uz: "Ekotizim tirik organizmlar va ularning jonsiz muhiti o‘zaro ta’siridan tashkil topadi.",
        ru: "Экосистема состоит из живых организмов и их неживой среды во взаимодействии.",
        en: "An ecosystem is formed by living organisms interacting with their non-living environment.",
      },
    },
    {
      id: "gt10-q5",
      prompt: {
        uz: "Genetik drift nima?",
        ru: "Что такое генетический дрейф?",
        en: "What is genetic drift?",
      },
      options: {
        uz: ["Genlar oqimi", "Tasodifiy allel chastotalari o‘zgarishi", "Mutatsiya tezligi", "Tabiiy tanlanish"],
        ru: ["Поток генов", "Случайное изменение частот аллелей", "Скорость мутаций", "Естественный отбор"],
        en: ["Gene flow", "Random change in allele frequencies", "Mutation rate", "Natural selection"],
      },
      correctIndex: 1,
      explanation: {
        uz: "Kichik populyatsiyalarda tasodifiy omillar allel chastotalarini o‘zgartirishi mumkin.",
        ru: "В малых популяциях случайные факторы могут менять частоты аллелей.",
        en: "In small populations, chance events can change allele frequencies.",
      },
    },
  ],
  11: [
    {
      id: "gt11-q4",
      prompt: {
        uz: "Vaksina qanday ishlaydi?",
        ru: "Как работает вакцина?",
        en: "How does a vaccine work?",
      },
      options: {
        uz: ["Kasallikni davolaydi", "Immunitetni oldindan tayyorlaydi", "Barcha bakteriyalarni o‘ldiradi", "DNKni o‘zgartiradi"],
        ru: ["Лечит болезнь", "Заранее готовит иммунитет", "Убивает все бактерии", "Изменяет ДНК"],
        en: ["It cures the disease", "It prepares immunity in advance", "It kills all bacteria", "It changes DNA"],
      },
      correctIndex: 1,
      explanation: {
        uz: "Vaksina immun tizimni xavfsiz tarzda tanishtirib, himoya javobini shakllantiradi.",
        ru: "Вакцина безопасно знакомит иммунную систему с антигеном и формирует защитный ответ.",
        en: "A vaccine safely introduces an antigen so the immune system can build a protective response.",
      },
    },
    {
      id: "gt11-q5",
      prompt: {
        uz: "Mikroorganizmlar qaysi sohada keng qo‘llanadi?",
        ru: "В какой сфере широко применяются микроорганизмы?",
        en: "In which field are microorganisms widely used?",
      },
      options: {
        uz: ["Oziq-ovqat ishlab chiqarish", "Faqat tog‘-kon sanoati", "Faqat qurilish", "Faqat transport"],
        ru: ["Производство продуктов питания", "Только горнодобыча", "Только строительство", "Только транспорт"],
        en: ["Food production", "Only mining", "Only construction", "Only transport"],
      },
      correctIndex: 0,
      explanation: {
        uz: "Achitqi va bakteriyalar non, qatiq va boshqa mahsulotlarni tayyorlashda ishlatiladi.",
        ru: "Дрожжи и бактерии используются при изготовлении хлеба, кисломолочных продуктов и другого.",
        en: "Yeasts and bacteria are used to make bread, fermented dairy products and more.",
      },
    },
  ],
};

function buildGradeTests(): Quiz[] {
  return ([5, 6, 7, 8, 9, 10, 11] as GradeNumber[]).map((grade) => {
    const gradeLessons = lessons
      .filter((lesson) => lesson.grade === grade)
      .sort((a, b) => a.order - b.order);

    const fromLessons: QuizQuestion[] = gradeLessons.flatMap((lesson) =>
      lesson.quiz.map((question) => ({ ...question, id: `${lesson.slug}-${question.id}` })),
    );
    const questions = [...fromLessons, ...(extraQuestions[grade] ?? [])].slice(0, 5);

    return {
      slug: `grade-${grade}-test`,
      title: gradeTestTitles[grade],
      description: gradeTestDescriptions[grade],
      grade,
      lessonSlug: null,
      durationMinutes: 10,
      passPercent: 60,
      questions,
    };
  });
}

function buildPracticeQuizzes(): Quiz[] {
  return lessons.map((lesson) => ({
    slug: `practice-${lesson.slug}`,
    title: {
      uz: `${lesson.title.uz} — amaliy test`,
      ru: `${lesson.title.ru} — практический тест`,
      en: `${lesson.title.en} — practice quiz`,
    },
    description: {
      uz: "Darsni mustahkamlash uchun qisqa savollar.",
      ru: "Короткие вопросы для закрепления урока.",
      en: "Short questions to reinforce the lesson.",
    },
    grade: lesson.grade,
    lessonSlug: lesson.slug,
    durationMinutes: null,
    passPercent: 60,
    questions: lesson.quiz,
  }));
}

export const gradeTests: Quiz[] = buildGradeTests();
export const practiceQuizzes: Quiz[] = buildPracticeQuizzes();
export const quizzes: Quiz[] = [...gradeTests, ...practiceQuizzes];

export function getQuizBySlug(slug: string): Quiz | undefined {
  return quizzes.find((quiz) => quiz.slug === slug);
}

export function getGradeTests(grade?: number): Quiz[] {
  return grade ? gradeTests.filter((quiz) => quiz.grade === grade) : gradeTests;
}
