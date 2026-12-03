
import { ArrowRight } from 'lucide-react'
import './CategorySection.css'

import menImage from '../../assets/images/category-men.jpg'
import womenImage from '../../assets/images/category-women.jpg'
import kidsImage from '../../assets/images/category-kids.jpg'
import accessoriesImage from '../../assets/images/category-accessories.jpg'

const categories = [
  {
    id: 'men',
    name: 'Men',
    image: menImage,
    link: '/categories/men',
    description: 'Explore Collection',
  },
  {
    id: 'women',
    name: 'Women',
    image: womenImage,
    link: '/categories/women',
    description: 'Explore Collection',
  },
  {
    id: 'kids',
    name: 'Kids',
    image: kidsImage,
    link: '/categories/kids',
    description: 'Explore Collection',
  },
  {
    id: 'accessories',
    name: 'Accessories',
    image: accessoriesImage,
    link: '/categories/accessories',
    description: 'Explore Collection',
  },
]

function CategorySection() {
  return (
    <section className="category-section" aria-labelledby="category-heading">
      <div className="category-heading">
        <span className="category-eyebrow">SHOP BY CATEGORY</span>

        <h2 id="category-heading">Shop by Category</h2>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <a
            href={category.link}
            className={`category-card category-card-${category.id}`}
            key={category.id}
            aria-label={`Explore ${category.name} collection`}
          >
            <img
              src={category.image}
              alt={`${category.name} fashion collection`}
              className="category-image"
              loading="lazy"
            />

            <div className="category-overlay" />

            <div className="category-card-content">
              <h3>{category.name}</h3>

              <span className="category-link">
                {category.description}
                <ArrowRight size={19} />
              </span>

              <span className="category-underline" />
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

export default CategorySection
