export type ListingAttribute = {
  label: string
  value: string
}

export type ListingDetails = {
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
  attributes: ListingAttribute[]
  seller: {
    name: string
    phone: string
    initials: string
  }
}
