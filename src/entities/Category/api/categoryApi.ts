import { api } from '@/api';
import { Category, Subcategory } from '../model/types';
import { TagColor } from '@/shared/ui/tag/type';

export const categoryApi = {
  async getAllCategories(): Promise<Category[]> {
    const data = await api.get<{
      categories: Category[];
      subcategories: Subcategory[];
    }>('skills');
    return data.categories;
  },

  async getById(id: number): Promise<Category> {
    const categories = await this.getAllCategories();
    const category = categories.find(c => c.id === id);

    if (!category) {
      throw new Error(`Категория с id ${id} не найдена`);
    }

    return category;
  },

  async getAllSubcategories(): Promise<Subcategory[]> {
    const data = await api.get<{
      categories: Category[];
      subcategories: Subcategory[];
    }>('skills');
    return data.subcategories;
  },

  async getSubcategoryById(id: number): Promise<Subcategory> {
    const subcategories = await this.getAllSubcategories();
    const subcategory = subcategories.find(s => s.id === id);

    if (!subcategory) {
      throw new Error(`Подкатегория с id ${id} не найдена`);
    }

    return subcategory;
  },

  async getCategoryColor(categoryId: number): Promise<TagColor> {
    try {
      const category = await this.getById(categoryId);
      return this.mapCategoryNameToColor(category.name);
    } catch {
      return 'another';
    }
  },

  async getSubcategoryColor(subcategoryId: number): Promise<TagColor> {
    try {
      const subcategory = await this.getSubcategoryById(subcategoryId);
      const category = await this.getById(subcategory.categoryId);
      return this.mapCategoryNameToColor(category.name);
    } catch {
      return 'another';
    }
  },

  mapCategoryNameToColor(categoryName: string): TagColor {
    const colorMap: Record<string, TagColor> = {
      'Бизнес и карьера': 'business',
      'Творчество и искусство': 'art',
      'Иностранные языки': 'languages',
      'Образование и развитие': 'education',
      'Дом и уют': 'home',
      'Здоровье и лайфстайл': 'health',
    };

    return colorMap[categoryName] || 'another';
  },

  async getAllCategoriesData(): Promise<{
    categories: Category[];
    subcategories: Subcategory[];
    colorMap: Map<number, TagColor>;
  }> {
    const data = await api.get<{
      categories: Category[];
      subcategories: Subcategory[];
    }>('skills');

    // Создаем мап цветов для быстрого доступа
    const colorMap = new Map<number, TagColor>();
    data.categories.forEach(category => {
      const color = this.mapCategoryNameToColor(category.name);
      colorMap.set(category.id, color);
    });

    return {
      categories: data.categories,
      subcategories: data.subcategories,
      colorMap,
    };
  },
};
