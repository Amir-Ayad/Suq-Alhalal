import { Tab } from "@/types"
import {
  HeartIcon,
  HouseIcon,
  MessageCircleMoreIcon,
  PlusIcon,
  UserIcon,
} from "lucide-react-native"

export const tabs: Tab[] = [
  {
    icon: HouseIcon,
    label: "الرئيسية",
    path: "/(tabs)",
    name: "index",
  },
  {
    icon: UserIcon,
    label: "حسابي",
    path: "/(tabs)/profile",
    name: "profile",
  },
  {
    icon: PlusIcon,
    label: "نشر إعلان",
    path: "/(tabs)/new-listing",
    name: "new-listing",
    options: {
      animation: "shift",
    },
  },
  {
    icon: HeartIcon,
    label: "المفضلة",
    path: "/(tabs)/favorites",
    name: "favorites",
  },
  {
    icon: MessageCircleMoreIcon,
    label: "الرسائل",
    path: "/(tabs)/messages/index",
    name: "messages/index",
  },
]
