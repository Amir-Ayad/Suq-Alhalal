# `@repo/assets`

Shared, typed visual assets for React and React Native.

## Livestock icons

Import only the component you need for the smallest bundle:

```tsx
import { SheepIcon } from "@repo/assets/livestock/sheep"

<SheepIcon size={24} />
<SheepIcon width={32} height={20} color="#4F6C4E" strokeWidth={2} />
```

Or resolve an icon from shared data:

```tsx
import { livestockIcons } from "@repo/assets/livestock"

const Icon = livestockIcons[animal.icon]
return <Icon size={20} accessibilityLabel={animal.nameEn} />
```

The public component API is identical on both platforms. React renders native
`<svg>` markup; React Native renders through `react-native-svg`. Original SVG
source files are retained under `svg/livestock` for inspection and design work.
