import type { Quiz, QuizQuestion, GradeNumber } from "@/lib/content/types";
import { lessons } from "@/data/lessons";

const gradeTestTitles: Partial<Record<GradeNumber, { uz: string; ru: string; en: string }>> = {
  7: { uz: "7-sinf: Kimyo asoslari testi", ru: "7 класс: тест по основам химии", en: "Grade 7: chemistry foundations" },
  8: { uz: "8-sinf: Davriy qonun va bog‘lanish testi", ru: "8 класс: периодический закон и связь", en: "Grade 8: periodic law and bonding" },
  9: { uz: "9-sinf: Metallar va nometallar testi", ru: "9 класс: металлы и неметаллы", en: "Grade 9: metals and non-metals" },
  10: { uz: "10-sinf: Organik kimyo testi", ru: "10 класс: органическая химия", en: "Grade 10: organic chemistry" },
  11: { uz: "11-sinf: Kimyo va hayot testi", ru: "11 класс: химия и жизнь", en: "Grade 11: chemistry and life" },
};

const gradeTestDescriptions: Partial<Record<GradeNumber, { uz: string; ru: string; en: string }>> = {
  7: {
    uz: "Moddalar, atomlar va aralashmalar haqidagi bilimlaringizni tekshiring.",
    ru: "Проверьте знания о веществах, атомах и смесях.",
    en: "Check your knowledge of substances, atoms and mixtures.",
  },
  8: {
    uz: "Davriy jadval, kimyoviy bog‘lanish va eritmalar bo‘yicha test.",
    ru: "Тест по периодической таблице, химической связи и растворам.",
    en: "A test on the periodic table, chemical bonding and solutions.",
  },
  9: {
    uz: "Metallar va nometallarning xossalari bo‘yicha test.",
    ru: "Тест по свойствам металлов и неметаллов.",
    en: "A test on the properties of metals and non-metals.",
  },
  10: {
    uz: "Uglerod birikmalari, alkanlar, alkenlar va uglevodorodlar bo‘yicha test.",
    ru: "Тест по соединениям углерода, алканам, алкенам и углеводородам.",
    en: "A test on carbon compounds, alkanes, alkenes and hydrocarbons.",
  },
  11: {
    uz: "Spirtlar, kislotalar, oqsillar, uglevodlar va polimerlar bo‘yicha test.",
    ru: "Тест по спиртам, кислотам, белкам, углеводам и полимерам.",
    en: "A test on alcohols, acids, proteins, carbohydrates and polymers.",
  },
};

const extraQuestions: Record<number, QuizQuestion[]> = {
  7: [
    {
      id: "gt7-q4",
      prompt: {
        uz: "Laboratoriyada ishlashdan oldin nima qilish kerak?",
        ru: "Что нужно сделать перед работой в лаборатории?",
        en: "What should you do before working in the lab?",
      },
      options: {
        uz: ["Himoya vositalarini taqish", "Ovqatlanish", "Idishlarni tatib ko‘rish", "Oynani ochish"],
        ru: ["Надеть средства защиты", "Поесть", "Пробовать посуду на вкус", "Открыть окно"],
        en: ["Put on protective equipment", "Eat", "Taste the glassware", "Open a window"],
      },
      correctIndex: 0,
      explanation: {
        uz: "Laboratoriya xavfsizligi himoya vositalaridan boshlanadi.",
        ru: "Лабораторная безопасность начинается со средств защиты.",
        en: "Lab safety starts with protective equipment.",
      },
    },
  ],
  8: [
    {
      id: "gt8-q4",
      prompt: {
        uz: "Biror moddaning eruvchanligini oshirish uchun nima qilish mumkin?",
        ru: "Как можно увеличить растворимость вещества?",
        en: "How can the solubility of a substance be increased?",
      },
      options: {
        uz: ["Sovutish", "Qizdirish", "Bosimni tushirish", "Aralashtirmaslik"],
        ru: ["Охладить", "Нагреть", "Снизить давление", "Не перемешивать"],
        en: ["Cool it", "Heat it", "Lower the pressure", "Stop stirring"],
      },
      correctIndex: 1,
      explanation: {
        uz: "Ko‘p qattiq moddalarning eruvchanligi qizdirilganda ortadi.",
        ru: "Растворимость многих твёрдых веществ растёт при нагревании.",
        en: "The solubility of many solids increases when heated.",
      },
    },
  ],
  9: [
    {
      id: "gt9-q4",
      prompt: {
        uz: "Temir zanglanishini kamaytirish uchun nima qilinadi?",
        ru: "Что делают для защиты железа от ржавчины?",
        en: "What is done to protect iron from rusting?",
      },
      options: {
        uz: ["Suvda qoldiriladi", "Bo‘yab qoplanadi", "Kislotaga solinadi", "Qizdiriladi"],
        ru: ["Оставляют в воде", "Покрывают краской", "Погружают в кислоту", "Нагревают"],
        en: ["Leave it in water", "Coat it with paint", "Dip it in acid", "Heat it"],
      },
      correctIndex: 1,
      explanation: {
        uz: "Bo‘yoq qatlami kislorod va namlikdan himoyalaydi.",
        ru: "Слой краски защищает от кислорода и влаги.",
        en: "A paint layer keeps oxygen and moisture away.",
      },
    },
  ],
  10: [
    {
      id: "gt10-q4",
      prompt: {
        uz: "Metan qaysi sinf birikmasi?",
        ru: "К какому классу относится метан?",
        en: "Which class of compound is methane?",
      },
      options: {
        uz: ["Alken", "Alkan", "Alkin", "Aren"],
        ru: ["Алкен", "Алкан", "Алкин", "Арен"],
        en: ["Alkene", "Alkane", "Alkyne", "Arene"],
      },
      correctIndex: 1,
      explanation: {
        uz: "Metan CH4 to‘yingan uglevodorod — alkan.",
        ru: "Метан CH4 — предельный углеводород, алкан.",
        en: "Methane CH4 is a saturated hydrocarbon, an alkane.",
      },
    },
  ],
  11: [
    {
      id: "gt11-q4",
      prompt: {
        uz: "Qaysi polimer tabiiy?",
        ru: "Какой полимер природный?",
        en: "Which polymer is natural?",
      },
      options: {
        uz: ["Polietilen", "Polistirol", "Sellyuloza", "Polipropilen"],
        ru: ["Полиэтилен", "Полистирол", "Целлюлоза", "Полипропилен"],
        en: ["Polyethylene", "Polystyrene", "Cellulose", "Polypropylene"],
      },
      correctIndex: 2,
      explanation: {
        uz: "Sellyuloza o‘simliklarda hosil bo‘ladigan tabiiy polimer.",
        ru: "Целлюлоза — природный полимер, образующийся в растениях.",
        en: "Cellulose is a natural polymer produced by plants.",
      },
    },
  ],
};

function buildGradeTests(): Quiz[] {
  return ([7, 8, 9, 10, 11] as GradeNumber[]).map((grade) => {
    const gradeLessons = lessons
      .filter((lesson) => lesson.grade === grade)
      .sort((a, b) => a.order - b.order);

    const fromLessons: QuizQuestion[] = gradeLessons.flatMap((lesson) =>
      lesson.quiz.map((question) => ({ ...question, id: `${lesson.slug}-${question.id}` })),
    );
    const questions = [...fromLessons, ...(extraQuestions[grade] ?? [])].slice(0, 5);

    return {
      slug: `kimyo-grade-${grade}-test`,
      title: gradeTestTitles[grade] ?? { uz: `${grade}-sinf kimyo testi`, ru: `Тест по химии, ${grade} класс`, en: `Grade ${grade} chemistry test` },
      description:
        gradeTestDescriptions[grade] ?? {
          uz: "Sinf dasturi bo‘yicha qisqa test.",
          ru: "Короткий тест по программе класса.",
          en: "A short test covering the grade curriculum.",
        },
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