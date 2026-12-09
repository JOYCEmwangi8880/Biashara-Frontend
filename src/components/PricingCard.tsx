
import type { PricingPlan } from '../data/Pricing'

type PricingCardProps = {
  plan: PricingPlan
  isMonthly: boolean
}

export default function PricingCard({
  plan,
  isMonthly,
}: PricingCardProps) {
  const price = isMonthly ? plan.monthlyPrice : plan.oneOffPrice
  const priceNote = plan.custom
    ? plan.priceNote
    : isMonthly
      ? 'per month'
      : 'one-off'

  return (
    <article
      className={`relative flex h-full flex-col rounded-[18px] border bg-white p-6 ${
        plan.popular
          ? 'border-2 border-[#5E17EB]'
          : 'border-[#E7E3F0]'
      }`}
    >
      {plan.popular && (
        <span className="absolute -top-3 left-6 rounded-full bg-[#FF7A1F] px-3 py-1 text-[11px] font-semibold text-white">
          Most popular
        </span>
      )}

      <div>
        <h3 className="text-[18px] font-bold text-[#1D0B45]">
          {plan.name}
        </h3>

        <p className="mt-2 min-h-[44px] text-[13px] leading-5 text-[#5B5475]">
          {plan.description}
        </p>

        <div className="mt-5 flex flex-wrap items-baseline gap-2">
          <span className="text-[30px] leading-tight font-extrabold tracking-[-1px] text-[#1D0B45] sm:text-[32px]">
            {price}
          </span>

          {!plan.custom && (
            <span className="text-[12px] font-semibold text-[#5B5475]">
              {priceNote}
            </span>
          )}
        </div>

        <p className="mt-1 text-[12px] text-[#5B5475]">
          {plan.custom ? plan.priceNote : ''}
        </p>

        <ul className="mt-5 space-y-3">
          {plan.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-3 text-[13px] text-[#1D0B45]"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F4EDFF] text-[11px] font-bold text-[#5E17EB]"
              >
                ✓
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        className={`mt-auto w-full rounded-[10px] border px-4 py-3 text-[13px] font-semibold transition focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A1F] ${
          plan.popular
            ? 'mt-8 border-[#5E17EB] bg-[#5E17EB] !text-white hover:bg-[#4B10C5]'
            : 'mt-8 border-[#1D0B45] bg-white text-[#1D0B45] hover:bg-[#F4EDFF]'
        }`}
      >
        {plan.buttonLabel}
      </button>
    </article>
  )
}
