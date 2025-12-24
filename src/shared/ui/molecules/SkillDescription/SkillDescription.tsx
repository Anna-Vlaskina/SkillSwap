import clsx from "clsx";

import { CardDescription } from "../../cardDescription";
import { SkillCategories } from "../../SkillCategories";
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
        <SkillCategories category={categories} subcategory={subcategory}/>
      </div>

      <CardDescription description={description}/>
    </div>
  )
}