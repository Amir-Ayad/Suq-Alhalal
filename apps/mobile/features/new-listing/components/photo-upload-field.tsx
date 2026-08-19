import { CameraIcon, ImagesIcon } from "lucide-react-native"
import { Pressable, Text, View } from "react-native"

export const PhotoUploadField = () => {
  return (
    <View className="gap-2">
      <View className="flex-row items-center justify-between gap-3">
        <Text className="text-sm font-bold text-foreground">
          صور الحيوان <Text className="text-destructive">*</Text>
        </Text>
        <Text className="text-xs text-muted-foreground">حتى 6 صور</Text>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="إضافة صور الحيوان"
        className="min-h-40 items-center justify-center gap-3 rounded-2xl bg-secondary/25 px-5 active:bg-secondary/50"
        style={{ borderWidth: 1.5, borderStyle: "dashed", borderColor: "#7E9B70" }}
      >
        <View className="h-14 w-14 items-center justify-center rounded-full bg-primary">
          <CameraIcon size={24} color="#FFFFFF" strokeWidth={2.1} />
        </View>
        <View className="items-center gap-1">
          <Text className="text-base font-bold text-foreground">
            أضف صوراً واضحة
          </Text>
          <Text className="text-center text-xs leading-5 text-muted-foreground">
            الصورة الأولى ستظهر كغلاف للإعلان
          </Text>
        </View>
        <View className="flex-row items-center gap-1.5 rounded-full bg-background px-3 py-1.5">
          <ImagesIcon size={14} color="#4F6C4E" strokeWidth={2.2} />
          <Text className="text-xs font-bold text-primary">اختيار الصور</Text>
        </View>
      </Pressable>
    </View>
  )
}
