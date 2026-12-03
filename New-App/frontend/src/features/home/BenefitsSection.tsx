
import {
  Truck,
  RefreshCcw,
  ShieldCheck,
  Headset,
} from 'lucide-react'

import './BenefitsSection.css'

const benefits = [
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'On orders above ₹999',
  },
  {
    icon: RefreshCcw,
    title: 'Easy Returns',
    description: 'Hassle-free return process',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Payments',
    description: 'Safe and secure checkout',
  },
  {
    icon: Headset,
    title: 'Customer Support',
    description: "We're here to help",
  },
]

function BenefitsSection() {
  return (
    <section className="benefits-section" aria-label="Shopping benefits">
      {benefits.map((benefit) => {
        const Icon = benefit.icon

        return (
          <div className="benefit-item" key={benefit.title}>
            <div className="benefit-icon">
              <Icon size={25} strokeWidth={1.7} />
            </div>

            <div className="benefit-content">
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </div>
          </div>
        )
      })}
    </section>
  )
}

export default BenefitsSection
