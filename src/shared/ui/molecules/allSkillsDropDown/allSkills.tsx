import React, { useEffect, useState } from 'react';
import styles from './allSkills.module.css';

import { CategorySection } from '../CategorySection';

// Импорты API и типов
import { categoryApi } from '@/entities/Category/api/categoryApi';
import { skillApi } from '@/entities/Skill/api/skillApi';
import { Category, Subcategory } from '@/entities/Category/model/types';
import { Skill } from '@/entities/Skill/model/types';

const AllSkillsDropDown: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  // fallback-логика для списка категорий, пока нет бэкенда
  const getIconForCategory = (name: string): string => {
    const icons: Record<string, string> = {
      'Бизнес и карьера': 'briefcase',
      'Творчество и искусство': 'palette',
      'Иностранные языки': 'globe',
      'Образование и развитие': 'book',
      'Дом и уют': 'home',
      'Здоровье и лайфстайл': 'heart',
    };
    return icons[name] || 'star';
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        setError(false);

        // Параллельная загрузка категорий и скилов
        const [categoriesData, allSkills] = await Promise.all([
          categoryApi.getAllCategoriesData(),
          skillApi.getAll(),
        ]);

        const { categories, subcategories, colorMap } = categoriesData;

        // Формирование иерархии, категория -> подкатегория
        const hierarchy = categories.map((cat: Category) => {
          const catSubcategories = subcategories.filter(
            (sub: Subcategory) => sub.categoryId === cat.id
          );

          return {
            id: cat.id,
            title: cat.name,
            icon: getIconForCategory(cat.name),
            backgroundColor: colorMap.get(cat.id) || 'another',
            subcategories: catSubcategories.map(sub => ({
              id: sub.id,
              title: sub.name,
              count: allSkills.filter((s: Skill) => s.canTeachSubcategoryId === sub.id).length,
            })),
          };
        });

        setData(hierarchy);
      } catch (err) {
        console.error('Failed to load dropdown data:', err);
        setError(true);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  if (isLoading) return <div className={styles.loader}>Загрузка навыков...</div>;
  if (error) return <div className={styles.error}>Не удалось загрузить данные</div>;

  return (
    <div className={styles.dropDownWrapper}>
      {data.map(category => (
        <CategorySection
          key={category.id}
          title={category.title}
          icon={category.icon}
          backgroundColor={category.backgroundColor}
          subcategories={category.subcategories}
        />
      ))}
    </div>
  );
};

export default AllSkillsDropDown;
