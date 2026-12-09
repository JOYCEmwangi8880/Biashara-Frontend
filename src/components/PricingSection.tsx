
import { useState } from 'react'
import { pricingPlans } from '../data/Pricing'
import PricingCard from './PricingCard'

type BillingPeriod = 'one-off' | 'monthly'

export default function PricingSection() {
  const [billingPeriod, setBillingPeriod] =
    useState<BillingPeriod>('one-off')

  const isMonthly = billingPeriod === 'monthly'

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="bg-[#F4EDFF] px-5 py-16 sm:py-20 md:px-8"
    >
      <div className="mx-auto max-w-[1140px]">
        <div className="mx-auto max-w-[620px] text-center">
          <p className="text-[12px] font-bold tracking-[0.5px] text-[#5E17EB]">
            PRICING
          </p>

          <h2
            id="pricing-heading"
            className="mt-3 text-[28px] leading-tight font-extrabold tracking-[-1px] text-[#1D0B45] sm:text-[36px]"
          >
            Simple pricing for every stage
          </h2>

          <p className="mx-auto mt-3 max-w-[540px] text-[14px] leading-6 text-[#5B5475] sm:text-[15px]">
            Pick a package that fits your business today. You can
            always grow into the next one.
          </p>

          {/* Billing period toggle */}
          <div
            className="mx-auto mt-6 inline-flex rounded-full bg-white p-1"
            role="group"
            aria-label="Choose billing period"
          >
            <button
              type="button"
              aria-pressed={!isMonthly}
              onClick={() => setBillingPeriod('one-off')}
              className={`rounded-full px-5 py-2 text-[12px] font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A1F] ${
                !isMonthly
                  ? 'bg-[#1D0B45] !text-white'
                  : 'text-[#5B5475] hover:bg-[#F4EDFF]'
              }`}
            >
              One-off
            </button>

            <button
              type="button"
              aria-pressed={isMonthly}
              onClick={() => setBillingPeriod('monthly')}
              className={`rounded-full px-5 py-2 text-[12px] font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A1F] ${
                isMonthly
                  ? 'bg-[#1D0B45] !text-white'
                  : 'text-[#5B5475] hover:bg-[#F4EDFF]'
              }`}
            >
              Monthly
            </button>
          </div>
        </div>

        {/* Pricing cards */}
        <div className="mt-9 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <div
              key={plan.name}
              className={plan.custom ? 'md:col-span-2 lg:col-span-1' : ''}
            >
              <PricingCard plan={plan} isMonthly={isMonthly} />
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-[11px] text-[#5B5475]">
          Prices shown are sample data for this task only.
        </p>
      </div>
    </section>
  )
}
