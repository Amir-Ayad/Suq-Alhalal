import { livestockIcons } from "@repo/assets/livestock"
import { IraqiAnimal, IraqiAnimalId } from "@repo/constants"
import {
  ThemesLightColorForeground,
  ThemesLightColorPrimaryForeground,
} from "@repo/ui/native"
import { ComponentProps } from "react"
import { Pressable, ScrollView, Text } from "react-native"

type CategoryFiltersProps = {
  categories: readonly IraqiAnimal[]
  setSelectedCategory: (category: IraqiAnimalId | "all") => void
  activeCategory?: (IraqiAnimalId | "all") | null
}

export const CategoryFilters = ({
  categories,
  setSelectedCategory,
  activeCategory,
}: CategoryFiltersProps) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{
        gap: 8,
        paddingHorizontal: 16,
        paddingBottom: 16,
      }}
      style={{ marginHorizontal: -16 }}
    >
      <CategoryButton
        category={{
          id: "all",
          nameAr: "الكل",
          nameEn: "all",
        }}
        selected={activeCategory == "all"}
        onPress={() => setSelectedCategory("all")}
      />
      {categories.map((category) => {
        const selected = activeCategory && activeCategory === category.id
        return (
          <CategoryButton
            key={category.id}
            onPress={() => setSelectedCategory(category.id)}
            category={category}
            selected={selected}
          />
        )
      })}
    </ScrollView>
  )
}

const CategoryButton = ({
  category,
  selected,
  ...props
}: {
  category: IraqiAnimal
  selected?: boolean | null | undefined
} & ComponentProps<typeof Pressable>) => {
  const Icon = category.icon && livestockIcons[category.icon]
  return (
    <Pressable
      key={category.id}
      className={
        selected
          ? "bg-primary h-11 flex-row items-center gap-2 rounded-full px-5"
          : "border-border bg-card h-11 flex-row items-center gap-2 rounded-full border px-5"
      }
      {...props}
    >
      <Text
        className={
          selected
            ? "text-primary-foreground font-bold"
            : "text-card-foreground font-medium"
        }
      >
        {category.nameAr}
      </Text>
      {Icon && (
        <Icon
          size={20}
          color={
            selected
              ? ThemesLightColorPrimaryForeground
              : ThemesLightColorForeground
          }
        />
      )}
    </Pressable>
  )
}
