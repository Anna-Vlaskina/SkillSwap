import clsx from "clsx";

import { CardDescription } from "../../cardDescription";
import { SkillCategoriesUI } from "../../skillCategories";
import { SkillTitle } from "../../skillTitle";

import type { SkillDescriptionProps } from "./SkillDescription.types"

import styles from "./SkillDescription.module.css"

export function SkillDescription({
  title,
  categories,
  subcategory,
  description,
  className,
}: SkillDescriptionProps) {
  return (
    <div className={clsx(styles.root, className)}>
      <div className={clsx(styles.header, className)}>
        <SkillTitle title={title}/>
        <SkillCategoriesUI category={categories} subcategory={subcategory}/>
      </div>

      <CardDescription description={description} align={'left'} maxLines={7}/>
    </div>
  )
}