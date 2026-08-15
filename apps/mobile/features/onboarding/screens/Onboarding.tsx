import { Image } from "expo-image"
import { useCallback, useRef, useState } from "react"
import { Pressable, Text, useWindowDimensions, View } from "react-native"
import { useAnimatedReaction, useSharedValue } from "react-native-reanimated"
import {
  Carousel,
  Pagination,
  type CarouselRef,
} from "react-native-reanimated-carousel"
import { scheduleOnRN } from "react-native-worklets"

import { ThemesLightColorPrimaryForeground } from "@workspace/ui/native"
import { useRouter } from "expo-router"
import { ArrowRight } from "lucide-react-native"
import { useOnboarding } from "../providers"

type OnboardingSlide = {
  id: string
  eyebrow: string
  title: string
  description: string
  illustration: number
}

const slides: OnboardingSlide[] = [
  {
    id: "discover",
    eyebrow: "اكتشف",
    title: "سوق الحلال بين يديك",
    description: "تصفح الإعلانات واعثر على ما تبحث عنه بسهولة وفي مكان واحد.",
    illustration: require("../assets/explore.png"),
  },
  {
    id: "connect",
    eyebrow: "تواصل",
    title: "تواصل مباشرة مع البائع",
    description: "ناقش التفاصيل، اسأل عن المعروض، واتفق مع البائع بكل وضوح.",
    illustration: require("../assets/contact.png"),
  },
  {
    id: "sell",
    eyebrow: "اعرض",
    title: "انشر إعلانك خلال دقائق",
    description: "أضف صورك ومعلومات العرض وابدأ بالوصول إلى المشترين المهتمين.",
    illustration: require("../assets/post.png"),
  },
]

export function Onboarding() {
  const { width, height } = useWindowDimensions()
  const carouselRef = useRef<CarouselRef>(null)
  const progress = useSharedValue(0)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isCompleting, setIsCompleting] = useState(false)
  const router = useRouter()

  const carouselWidth = Math.min(width, 560)
  const illustrationSize = Math.min(carouselWidth - 64, 360)
  const isLastSlide = activeIndex === slides.length - 1

  const syncActiveIndex = useCallback((index: number) => {
    setActiveIndex(index)
  }, [])

  useAnimatedReaction(
    () => Math.max(0, Math.min(slides.length - 1, Math.round(progress.value))),
    (nextIndex, previousIndex) => {
      if (nextIndex !== previousIndex) {
        scheduleOnRN(syncActiveIndex, nextIndex)
      }
    },
    [progress, syncActiveIndex]
  )

  async function finishOnboarding() {
    if (isCompleting) return

    setIsCompleting(true)

    try {
      router.replace("/login")
    } finally {
      setIsCompleting(false)
    }
  }

  function handlePrimaryAction() {
    if (isLastSlide) {
      void finishOnboarding()
      return
    }

    const nextIndex = Math.min(activeIndex + 1, slides.length - 1)

    setActiveIndex(nextIndex)
    carouselRef.current?.next()
  }

  function handlePaginationPress(index: number) {
    setActiveIndex(index)
    carouselRef.current?.scrollTo({ index, animated: true })
  }

  return (
    <View className="bg-background flex-1">
      <View className="flex-1 items-center justify-center">
        <Carousel
          ref={carouselRef}
          data={slides}
          keyExtractor={(item) => item.id}
          onSnapToItem={syncActiveIndex}
          progress={progress}
          style={{ width: carouselWidth, height: Math.min(height - 300, 600) }}
          renderItem={({ item }) => (
            <View className="flex-1 items-center justify-center px-8">
              <Image
                accessibilityLabel={item.title}
                contentFit="contain"
                source={item.illustration}
                style={{
                  width: illustrationSize,
                  height: illustrationSize,
                }}
              />
              <Text className="text-accent mb-3 font-medium">
                {item.eyebrow}
              </Text>
              <Text className="text-foreground text-center text-3xl font-bold leading-10">
                {item.title}
              </Text>
              <Text className="text-muted-foreground mt-4 text-center text-base leading-7">
                {item.description}
              </Text>
            </View>
          )}
        />

        <Pagination
          count={slides.length}
          progress={progress}
          containerStyle={{ gap: 8, marginTop: 16 }}
          dotStyle={{
            width: 8,
            height: 8,
            borderRadius: 4,
            backgroundColor: "#EAE2D2",
          }}
          activeDotStyle={{
            width: 24,
            height: 8,
            borderRadius: 4,
            backgroundColor: "#4E3B2A",
          }}
          onPress={handlePaginationPress}
          getItemAccessibilityLabel={(index, count) =>
            `الشريحة ${index + 1} من ${count}`
          }
        />
      </View>

      <View className="flex flex-row items-center justify-between px-6 pb-8 pt-6">
        <Pressable
          accessibilityRole="button"
          className="bg-primary h-14 w-40 items-center justify-center rounded-xl active:opacity-80 disabled:opacity-50"
          disabled={isCompleting}
          onPress={handlePrimaryAction}
        >
          <View className="flex flex-row items-center gap-2">
            <ArrowRight color={ThemesLightColorPrimaryForeground} size={18} />
            <Text className="text-primary-foreground text-base font-bold">
              {isLastSlide ? "ابدأ الآن" : "التالي"}
            </Text>
          </View>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          disabled={isCompleting}
          hitSlop={12}
          onPress={() => void finishOnboarding()}
        >
          <Text className="text-muted-foreground font-medium">تخطي</Text>
        </Pressable>
      </View>
    </View>
  )
}
