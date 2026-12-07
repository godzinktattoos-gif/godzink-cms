import {ServicePage, serviceMetadata} from '@/components/ServicePage'

export const revalidate = 60
type Props = {params: Promise<{slug: string}>}

export async function generateMetadata({params}: Props) {
  return serviceMetadata('piercing', (await params).slug)
}

export default async function Page({params}: Props) {
  return <ServicePage serviceType="piercing" slug={(await params).slug} />
}
