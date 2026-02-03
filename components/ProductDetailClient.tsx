'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useAppDispatch } from '@/lib/redux/hooks'
import { addToCart } from '@/lib/redux/slices/cartSlice'
import type { Product } from '@/lib/products'

interface ProductDetailClientProps {
  product: Product
  category: string
}

export default function ProductDetailClient({ product, category }: ProductDetailClientProps) {
  const dispatch = useAppDispatch()
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes?.[0] || '')
  const [showSuccess, setShowSuccess] = useState(false)

  const handleAddToCart = () => {
    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      alert('Please select a size')
      return
    }

    dispatch(addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      color: product.color,
      size: selectedSize || undefined,
    }))

    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        href={`/products/${category}`}
        className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-500 mb-4 inline-block"
      >
        ← Back to {category === 'men' ? "Men's" : "Women's"} Collection
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <div className="relative aspect-square bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
              {product.name}
            </h1>
            <p className="text-2xl font-semibold text-primary-600 dark:text-primary-400">
              ${product.price}
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Description
            </h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              {product.description}
            </p>
          </div>

          {product.sizes && product.sizes.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Size
              </h2>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border-2 rounded transition ${
                      selectedSize === size
                        ? 'border-primary-600 dark:border-primary-400 text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20'
                        : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-primary-600 dark:hover:border-primary-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Color
            </h2>
            <p className="text-gray-600 dark:text-gray-300">{product.color}</p>
          </div>

          {showSuccess && (
            <div className="bg-green-100 dark:bg-green-900/30 border border-green-400 dark:border-green-600 text-green-700 dark:text-green-300 px-4 py-3 rounded">
              Item added to cart successfully!
            </div>
          )}

          <button
            onClick={handleAddToCart}
            className="w-full bg-primary-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-primary-700 transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

