import { Text, View, ScrollView } from "react-native"

export type Category = {
  id: string
  label: string
  emoji?: string
  isSelected?: boolean
}

type CategoryFiltersProps = {
  categories: Category[]
}

export const CategoryFilters = ({ categories }: CategoryFiltersProps) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: 8, paddingHorizontal: 16 }}
      style={{ marginHorizontal: -16 }}
    >
      {categories.map((category) => (
        <View
          key={category.id}
          className={
            category.isSelected
              ? "h-11 flex-row items-center gap-1.5 rounded-full bg-primary px-5"
              : "h-11 flex-row items-center gap-1.5 rounded-full border border-border bg-card px-4"
          }
        >
          {category.emoji ? (
            <Text className="text-base">{category.emoji}</Text>
          ) : null}
          <Text
            className={
              category.isSelected
                ? "font-bold text-primary-foreground"
                : "font-medium text-card-foreground"
            }
          >
            {category.label}
          </Text>
        </View>
      ))}
    </ScrollView>
  )
}
