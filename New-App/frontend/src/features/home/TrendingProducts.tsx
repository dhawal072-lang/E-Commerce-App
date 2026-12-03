
import { useState } from 'react'
import {
  Heart,
  ShoppingCart,
  ArrowRight,
  Star,
} from 'lucide-react'

import './TrendingProducts.css'

import jacketImage from '../../assets/images/products/product-mens-casual-jacket.jpg'
import sweaterImage from '../../assets/images/products/product-womens-knit-sweater.jpg'
import sneakersImage from '../../assets/images/products/product-everyday-sneakers.jpg'
import bagImage from '../../assets/images/products/product-classic-leather-bag.jpg'
import headphonesImage from '../../assets/images/products/product-wireless-headphones.jpg'
import watchImage from '../../assets/images/products/product-smart-watch.jpg'
import sunglassesImage from '../../assets/images/products/product-polarized-sunglasses.jpg'
import hoodieImage from '../../assets/images/products/product-unisex-hoodie.jpg'

const products = [
  {
    id: 1,
    name: "Men's Casual Jacket",
    image: jacketImage,
    price: 1499,
    originalPrice: 2149,
    discount: 30,
    rating: 4.8,
    reviews: '2.3K',
  },
  {
    id: 2,
    name: "Women's Knit Sweater",
    image: sweaterImage,
    price: 1299,
    originalPrice: 1749,
    discount: 25,
    rating: 4.7,
    reviews: '1.8K',
  },
  {
    id: 3,
    name: 'Everyday Sneakers',
    image: sneakersImage,
    price: 1899,
    originalPrice: 2399,
    discount: 20,
    rating: 4.6,
    reviews: '3.1K',
  },
  {
    id: 4,
    name: 'Classic Leather Bag',
    image: bagImage,
    price: 1699,
    originalPrice: 1999,
    discount: 15,
    rating: 4.7,
    reviews: '1.2K',
  },
  {
    id: 5,
    name: 'Wireless Headphones',
    image: headphonesImage,
    price: 2399,
    originalPrice: 3999,
    discount: 40,
    rating: 4.8,
    reviews: '2.6K',
  },
  {
    id: 6,
    name: 'Smart Watch',
    image: watchImage,
    price: 1999,
    originalPrice: 3099,
    discount: 35,
    rating: 4.7,
    reviews: '1.9K',
  },
  {
    id: 7,
    name: 'Polarized Sunglasses',
    image: sunglassesImage,
    price: 799,
    originalPrice: 1149,
    discount: 30,
    rating: 4.6,
    reviews: '1.5K',
  },
  {
    id: 8,
    name: 'Unisex Hoodie',
    image: hoodieImage,
    price: 1399,
    originalPrice: 1899,
    discount: 25,
    rating: 4.7,
    reviews: '2.1K',
  },
]

function formatPrice(price: number) {
  return `₹${price.toLocaleString('en-IN')}`
}

function TrendingProducts() {
  const [wishlist, setWishlist] = useState<number[]>([])
  const [addedProducts, setAddedProducts] = useState<number[]>([])

  const toggleWishlist = (productId: number) => {
    setWishlist((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId],
    )
  }

  const handleAddToCart = (productId: number) => {
    setAddedProducts((current) =>
      current.includes(productId)
        ? current
        : [...current, productId],
    )
  }

  return (
    <section
      className="trending-section"
      aria-labelledby="trending-heading"
    >
      <div className="trending-heading">
        <span className="trending-eyebrow">
          TRENDING PRODUCTS
        </span>

        <h2 id="trending-heading">
          Trending Products
        </h2>

        <p>
          The styles everyone's talking about.
        </p>
      </div>

      <div className="trending-grid">
        {products.map((product) => {
          const isWishlisted = wishlist.includes(product.id)
          const isAdded = addedProducts.includes(product.id)

          return (
            <article className="product-card" key={product.id}>
              <div className="product-image-wrapper">
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                  loading="lazy"
                />

                <span className="product-discount">
                  {product.discount}% OFF
                </span>

                <button
                  type="button"
                  className={`product-wishlist ${
                    isWishlisted ? 'is-active' : ''
                  }`}
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={
                    isWishlisted
                      ? `Remove ${product.name} from wishlist`
                      : `Add ${product.name} to wishlist`
                  }
                  aria-pressed={isWishlisted}
                >
                  <Heart
                    size={21}
                    fill={isWishlisted ? 'currentColor' : 'none'}
                  />
                </button>
              </div>

              <div className="product-info">
                <h3>{product.name}</h3>

                <div className="product-rating">
                  <span className="product-stars" aria-label="Rated">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={16}
                        fill="currentColor"
                        strokeWidth={0}
                      />
                    ))}
                  </span>

                  <span className="rating-value">
                    {product.rating}
                  </span>

                  <span className="review-count">
                    ({product.reviews})
                  </span>
                </div>

                <div className="product-bottom">
                  <div className="product-pricing">
                    <strong>{formatPrice(product.price)}</strong>

                    <del>
                      {formatPrice(product.originalPrice)}
                    </del>
                  </div>

                  <button
                    type="button"
                    className={`add-cart-button ${
                      isAdded ? 'added' : ''
                    }`}
                    onClick={() => handleAddToCart(product.id)}
                    aria-label={`Add ${product.name} to cart`}
                  >
                    <ShoppingCart size={17} />
                    {isAdded ? 'Added' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <div className="trending-footer">
        <a href="/products" className="view-all-button">
          View All Products
          <ArrowRight size={19} />
        </a>
      </div>
    </section>
  )
}

export default TrendingProducts
