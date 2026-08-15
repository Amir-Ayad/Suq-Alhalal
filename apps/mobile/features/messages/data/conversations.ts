export type Message = {
  id: string
  body: string
  time: string
  isMine: boolean
}

export type Conversation = {
  id: string
  name: string
  initials: string
  listing: string
  lastMessage: string
  time: string
  unreadCount?: number
  isOnline?: boolean
  messages: Message[]
}

export const conversations: Conversation[] = [
  {
    id: "ahmed-aljubouri",
    name: "أحمد الجبوري",
    initials: "أ",
    listing: "عجل هولندي حليب عالي",
    lastMessage: "ممكن أشوفه اليوم العصر؟",
    time: "10:42 ص",
    isOnline: true,
    messages: [
      {
        id: "1",
        body: "السلام عليكم، العجل بعده متوفر؟",
        time: "10:34 ص",
        isMine: true,
      },
      {
        id: "2",
        body: "وعليكم السلام، إي متوفر أخي",
        time: "10:38 ص",
        isMine: false,
      },
      {
        id: "3",
        body: "ممكن أشوفه اليوم العصر؟",
        time: "10:42 ص",
        isMine: true,
      },
    ],
  },
  {
    id: "um-karbala",
    name: "أم كربلاء",
    initials: "أ",
    listing: "خروف عواسي جاهز للتضحية",
    lastMessage: "زين، راح أتواصل وياك عالواتساب",
    time: "9:18 ص",
    unreadCount: 1,
    messages: [
      {
        id: "1",
        body: "السلام عليكم، شكد آخر سعر للخروف؟",
        time: "9:05 ص",
        isMine: false,
      },
      {
        id: "2",
        body: "وعليكم السلام، السعر قابل للتفاوض بالمعقول",
        time: "9:12 ص",
        isMine: true,
      },
      {
        id: "3",
        body: "زين، راح أتواصل وياك عالواتساب",
        time: "9:18 ص",
        isMine: false,
      },
    ],
  },
  {
    id: "sattar-alsaadi",
    name: "ستار السعدي",
    initials: "س",
    listing: "جمل هجين للبيع",
    lastMessage: "العفو أخي، تحت أمرك",
    time: "أمس",
    messages: [
      {
        id: "1",
        body: "أريد أعرف عمر الجمل وإذا عنده فحص بيطري",
        time: "6:20 م",
        isMine: true,
      },
      {
        id: "2",
        body: "عمره أربع سنوات وفحصه موجود ومحدث",
        time: "6:28 م",
        isMine: false,
      },
      {
        id: "3",
        body: "ممنون منك",
        time: "6:31 م",
        isMine: true,
      },
      {
        id: "4",
        body: "العفو أخي، تحت أمرك",
        time: "6:32 م",
        isMine: false,
      },
    ],
  },
]

export const getConversationById = (id: string) =>
  conversations.find((conversation) => conversation.id === id)
