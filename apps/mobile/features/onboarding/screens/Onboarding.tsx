import { ThemesLightColorPrimaryForeground } from "@repo/ui/native"
import { Image } from "expo-image"
import { ArrowLeft } from "lucide-react-native"
import { useRef, useState } from "react"
import {
  Alert,
  FlatList,
  Pressable,
  Text,
  useWindowDimensions,
  View,
  type ViewToken,
} from "react-native"
import { useOnboarding } from "../providers"

const slides = [
  {
    title: "سوق الحلال بين يديك",
    description: "تصفح الإعلانات واعثر على ما تبحث عنه بسهولة وفي مكان واحد.",
    image: require("../assets/explore.png"),
  },
  {
    title: "تواصل مباشرة مع البائع",
    description: "ناقش التفاصيل، اسأل عن المعروض، واتفق مع البائع بكل وضوح.",
    image: require("../assets/contact.png"),
  },
  {
    title: "انشر إعلانك خلال دقائق",
    description: "أضف صورك ومعلومات العرض وابدأ بالوصول إلى المشترين المهتمين.",
    image: require("../assets/listing.png"),
  },
] as const

const viewabilityConfig = { itemVisiblePercentThreshold: 60 }

function SlideIndex({
  label,
  selected,
  disabled,
  onPress,
}: {
  label: string
  selected: boolean
  disabled: boolean
  onPress: () => void
}) {
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      className={
        selected
          ? "bg-primary h-2 w-7 rounded-full"
          : "bg-secondary h-2 w-2 rounded-full"
      }
    />
  )
}

export function Onboarding() {
  const { width } = useWindowDimensions()
  const { complete } = useOnboarding()
  const listRef = useRef<FlatList<(typeof slides)[number]>>(null)
  const [index, setIndex] = useState(0)
  const [isCompleting, setIsCompleting] = useState(false)
  const imageSize = Math.min(Math.max(width - 96, 220), 360)
  const isLastSlide = index === slides.length - 1

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      const nextIndex = viewableItems[0]?.index
      if (nextIndex !== null && nextIndex !== undefined) {
        setIndex(nextIndex)
      }
    }
  ).current

  function selectSlide(nextIndex: number) {
    if (nextIndex === index || !listRef.current) return

    listRef.current.scrollToIndex({ index: nextIndex, animated: false })
    setIndex(nextIndex)
  }

  async function finish() {
    if (isCompleting) return

    setIsCompleting(true)
    try {
      await complete()
    } catch {
      Alert.alert("تعذر المتابعة", "يرجى المحاولة مرة أخرى")
    } finally {
      setIsCompleting(false)
    }
  }

  return (
    <View
      className="bg-background flex-1 pb-8 pt-12"
      style={{ direction: "rtl" }}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="تخطي المقدمة"
        disabled={isCompleting}
        hitSlop={12}
        onPress={() => void finish()}
        className="ms-6 self-start py-2"
      >
        <Text className="text-muted-foreground font-medium">تخطي</Text>
      </Pressable>

      <FlatList
        ref={listRef}
        data={slides}
        horizontal
        inverted
        pagingEnabled
        bounces={false}
        decelerationRate="fast"
        disableIntervalMomentum
        scrollEnabled={!isCompleting}
        showsHorizontalScrollIndicator={false}
        style={{ direction: "ltr" }}
        keyExtractor={(item) => item.title}
        viewabilityConfig={viewabilityConfig}
        onViewableItemsChanged={onViewableItemsChanged}
        getItemLayout={(_, itemIndex) => ({
          length: width,
          offset: width * itemIndex,
          index: itemIndex,
        })}
        renderItem={({ item }) => (
          <View
            className="flex-1 items-center justify-center px-8"
            style={{ width, direction: "rtl" }}
          >
            <Image
              accessibilityLabel={item.title}
              contentFit="contain"
              source={item.image}
              style={{ width: imageSize, height: imageSize }}
            />
            <Text className="text-foreground mt-8 text-center text-3xl font-bold leading-10">
              {item.title}
            </Text>
            <Text className="text-muted-foreground mt-4 max-w-sm text-center text-base leading-7">
              {item.description}
            </Text>
          </View>
        )}
      />

      <View className="flex-row items-center justify-between gap-5 px-6 pt-6">
        <Pressable
          accessibilityRole="button"
          accessibilityState={{
            busy: isCompleting,
            disabled: isCompleting,
          }}
          disabled={isCompleting}
          onPress={() => (isLastSlide ? void finish() : selectSlide(index + 1))}
          className="bg-primary h-14 min-w-36 flex-row items-center justify-center gap-2 rounded-2xl px-5 active:opacity-80 disabled:opacity-50"
        >
          <ArrowLeft color={ThemesLightColorPrimaryForeground} size={18} />
          <Text className="text-primary-foreground text-base font-bold">
            {isLastSlide ? "ابدأ الآن" : "التالي"}
          </Text>
        </Pressable>
        <View
          className="flex-row flex-row-reverse gap-2"
          accessibilityRole="tablist"
          style={{ direction: "rtl" }}
        >
          {slides.map((item, itemIndex) => (
            <SlideIndex
              key={item.title}
              label={`الشريحة ${itemIndex + 1} من ${slides.length}`}
              selected={itemIndex === index}
              disabled={isCompleting}
              onPress={() => selectSlide(itemIndex)}
            />
          ))}
        </View>
      </View>
    </View>
  )
}
