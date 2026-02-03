import { getProducts } from '@/lib/products'
import CategoryClient from '@/components/CategoryClient'

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>
}) {
  const { category } = await params
  const products = await getProducts()
  const categoryProducts = products.filter((p) => p.category === category)

  return <CategoryClient category={category} products={categoryProducts} />
}

