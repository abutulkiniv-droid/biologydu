import type { BookCategory, GradeInfo, GradeNumber } from "@/lib/content/types";

export const gradeNumbers: GradeNumber[] = [5, 6, 7, 8, 9, 10, 11];

export const grades: GradeInfo[] = [
  {
    grade: 5,
    name: { uz: "5-sinf", ru: "5 класс", en: "Grade 5" },
    focus: {
      uz: "Tirik tabiatga birinchi qadam: organizmlar belgilari, o‘simlik va hayvonlar dunyosi.",
      ru: "Первый шаг в живую природу: признаки организмов, мир растений и животных.",
      en: "A first step into living nature: characteristics of organisms, the world of plants and animals.",
    },
  },
  {
    grade: 6,
    name: { uz: "6-sinf", ru: "6 класс", en: "Grade 6" },
    focus: {
      uz: "Botanika asoslari: o‘simlik hujayrasi, tuzilishi, ko‘payishi va xilma-xilligi.",
      ru: "Основы ботаники: клетка растения, строение, размножение и разнообразие.",
      en: "Botany foundations: the plant cell, structure, reproduction and diversity.",
    },
  },
  {
    grade: 7,
    name: { uz: "7-sinf", ru: "7 класс", en: "Grade 7" },
    focus: {
      uz: "Zoologiya: umurtqasiz va umurtqali hayvonlar anatomiyasi va xilma-xilligi.",
      ru: "Зоология: анатомия и разнообразие беспозвоночных и позвоночных животных.",
      en: "Zoology: anatomy and diversity of invertebrates and vertebrates.",
    },
  },
  {
    grade: 8,
    name: { uz: "8-sinf", ru: "8 класс", en: "Grade 8" },
    focus: {
      uz: "Inson anatomiyasi va fiziologiyasi: organlar tizimi va salomatlik.",
      ru: "Анатомия и физиология человека: системы органов и здоровье.",
      en: "Human anatomy and physiology: organ systems and health.",
    },
  },
  {
    grade: 9,
    name: { uz: "9-sinf", ru: "9 класс", en: "Grade 9" },
    focus: {
      uz: "Sitologiya va genetika: hujayra tuzilishi, irsiyat va o‘zgaruvchanlik.",
      ru: "Цитология и генетика: строение клетки, наследственность и изменчивость.",
      en: "Cytology and genetics: cell structure, heredity and variation.",
    },
  },
  {
    grade: 10,
    name: { uz: "10-sinf", ru: "10 класс", en: "Grade 10" },
    focus: {
      uz: "Umumiy biologiya: evolyutsiya, ekologiya va molekulyar asoslar.",
      ru: "Общая биология: эволюция, экология и молекулярные основы.",
      en: "General biology: evolution, ecology and molecular foundations.",
    },
  },
  {
    grade: 11,
    name: { uz: "11-sinf", ru: "11 класс", en: "Grade 11" },
    focus: {
      uz: "Ilg‘or genetika, molekulyar biologiya, biotexnologiya va mikrobiologiya.",
      ru: "Продвинутая генетика, молекулярная биология, биотехнология и микробиология.",
      en: "Advanced genetics, molecular biology, biotechnology and microbiology.",
    },
  },
];

const category = (
  grade: GradeNumber,
  slug: string,
  uz: string,
  ru: string,
  en: string,
): BookCategory => ({
  id: `g${grade}-${slug}`,
  grade,
  name: { uz, ru, en },
});

export const bookCategories: BookCategory[] = [
  category(5, "intro", "Biologiyaga kirish", "Введение в биологию", "Introduction to Biology"),
  category(5, "nature", "Tabiat", "Природа", "Nature"),
  category(5, "organisms", "Tirik organizmlar", "Живые организмы", "Living Organisms"),
  category(5, "plants-animals", "O‘simliklar va hayvonlar", "Растения и животные", "Plants and Animals"),
  category(5, "ecology", "Ekologiya asoslari", "Основы экологии", "Basic Ecology"),

  category(6, "botany", "Botanika", "Ботаника", "Botany"),
  category(6, "plant-structure", "O‘simlik tuzilishi", "Строение растений", "Plant Structure"),
  category(6, "plant-cells", "O‘simlik hujayrasi", "Клетка растения", "Plant Cells"),
  category(6, "plant-reproduction", "O‘simliklarning ko‘payishi", "Размножение растений", "Plant Reproduction"),
  category(6, "plant-diversity", "O‘simliklar xilma-xilligi", "Разнообразие растений", "Plant Diversity"),

  category(7, "zoology", "Zoologiya", "Зоология", "Zoology"),
  category(7, "invertebrates", "Umurtqasizlar", "Беспозвоночные", "Invertebrates"),
  category(7, "vertebrates", "Umurtqalilar", "Позвоночные", "Vertebrates"),
  category(7, "animal-anatomy", "Hayvonlar anatomiyasi", "Анатомия животных", "Animal Anatomy"),
  category(7, "animal-diversity", "Hayvonlar xilma-xilligi", "Разнообразие животных", "Animal Diversity"),

  category(8, "human-anatomy", "Inson anatomiyasi", "Анатомия человека", "Human Anatomy"),
  category(8, "human-physiology", "Inson fiziologiyasi", "Физиология человека", "Human Physiology"),
  category(8, "organ-systems", "Organlar tizimi", "Системы органов", "Human Organ Systems"),
  category(8, "health", "Salomatlik va biologiya", "Здоровье и биология", "Health and Biology"),

  category(9, "cytology", "Sitologiya", "Цитология", "Cytology"),
  category(9, "genetics", "Genetika", "Генетика", "Genetics"),
  category(9, "cell-biology", "Hujayra biologiyasi", "Биология клетки", "Cell Biology"),
  category(9, "heredity", "Irsiyat", "Наследственность", "Heredity"),
  category(9, "variation", "O‘zgaruvchanlik", "Изменчивость", "Variation"),

  category(10, "general-biology", "Umumiy biologiya", "Общая биология", "General Biology"),
  category(10, "evolution", "Evolyutsiya", "Эволюция", "Evolution"),
  category(10, "ecology", "Ekologiya", "Экология", "Ecology"),
  category(10, "molecular-biology", "Molekulyar biologiya", "Молекулярная биология", "Molecular Biology"),
  category(10, "biodiversity", "Biologik xilma-xillik", "Биоразнообразие", "Biodiversity"),

  category(11, "advanced-genetics", "Ilg‘or genetika", "Продвинутая генетика", "Advanced Genetics"),
  category(11, "molecular-biology", "Molekulyar biologiya", "Молекулярная биология", "Molecular Biology"),
  category(11, "biotechnology", "Biotexnologiya", "Биотехнология", "Biotechnology"),
  category(11, "microbiology", "Mikrobiologiya", "Микробиология", "Microbiology"),
  category(11, "advanced-ecology", "Ilg‘or ekologiya", "Продвинутая экология", "Advanced Ecology"),
  category(11, "evolutionary-biology", "Evolyutsion biologiya", "Эволюционная биология", "Evolutionary Biology"),
];

export function getGradeInfo(grade: number): GradeInfo | undefined {
  return grades.find((item) => item.grade === grade);
}

export function getCategoriesForGrade(grade: number): BookCategory[] {
  return bookCategories.filter((item) => item.grade === grade);
}

export function getCategory(id: string): BookCategory | undefined {
  return bookCategories.find((item) => item.id === id);
}

export const gradeBookPlan: Record<GradeNumber, number> = {
  5: 10,
  6: 12,
  7: 13,
  8: 15,
  9: 15,
  10: 17,
  11: 18,
};
