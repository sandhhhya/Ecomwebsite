import { getProducts } from '@/lib/products'
import { notFound } from 'next/navigation'
import ProductDetailClient from '@/components/ProductDetailClient'

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ category: string; id: string }>
}) {
  const { category, id } = await params
  const products = await getProducts()
  const product = products.find((p) => p.id === id)

  if (!product || product.category !== category) {
    notFound()
  }

  return <ProductDetailClient product={product} category={category} />
}

