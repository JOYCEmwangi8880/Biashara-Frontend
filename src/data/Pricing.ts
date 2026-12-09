
export type PricingPlan = {
  name: string
  description: string
  oneOffPrice: string
  monthlyPrice: string
  priceNote: string
  features: string[]
  buttonLabel: string
  popular?: boolean
  custom?: boolean
}

export const pricingPlans: PricingPlan[] = [
  {
    name: 'Starter',
    description: 'For small shops and freelancers getting online.',
    oneOffPrice: 'KES 25,000',
    monthlyPrice: 'KES 2,500',
    priceNote: 'one-off',
    features: [
      'One-page website',
      'Mobile-friendly design',
      'WhatsApp chat button',
      '1 month of support',
    ],
    buttonLabel: 'Choose Starter',
  },
  {
    name: 'Business',
    description: 'For growing businesses that sell online.',
    oneOffPrice: 'KES 60,000',
    monthlyPrice: 'KES 6,000',
    priceNote: 'one-off',
    features: [
      'Up to 8 pages',
      'Edit content yourself (CMS)',
      'M-PESA payments',
      'Basic SEO setup',
      '3 months of support',
    ],
    buttonLabel: 'Choose Business',
    popular: true,
  },
  {
    name: 'Custom',
    description: 'For web apps, systems and integrations.',
    oneOffPrice: "Let's talk",
    monthlyPrice: "Let's talk",
    priceNote: 'Quoted after a free consultation',
    features: [
      'Web or mobile app',
      'Integrations (M-PESA, ERP, APIs)',
      'Dedicated project lead',
      'Ongoing support plans',
    ],
    buttonLabel: 'Book a call',
    custom: true,
  },
]
