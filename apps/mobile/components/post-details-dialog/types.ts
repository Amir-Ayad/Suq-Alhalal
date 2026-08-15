export type PostAttribute = {
  label: string
  value: string
}

export type PostDetails = {
  id: string
  title: string
  location: string
  publishedAt: string
  price: string
  image: string
  photoCount: number
  description: string
  isVerified?: boolean
  isPromoted?: boolean
  isOwnedByCurrentUser?: boolean
  attributes: PostAttribute[]
  seller: {
    name: string
    phone: string
    initials: string
  }
}
