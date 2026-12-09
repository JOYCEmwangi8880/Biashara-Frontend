
import mascots from '../assets/mascots.png'

const benefits = [
  'Mobile-friendly',
  'M-PESA ready',
  'Local support',
]

export default function Hero() {
  return (
    <section
      id="home"
      className="bg-white"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto grid min-h-[520px] max-w-[1140px] items-center gap-10 px-5 py-12 md:px-8 lg:grid-cols-2 lg:gap-8 lg:py-16 xl:px-0">
        {/* Hero content */}
        <div className="text-center lg:text-left">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#FFF2E9] px-3 py-2 text-xs font-semibold text-[#B95713]">
            <span className="h-2 w-2 rounded-full bg-[#FF7A1F]" />
            Smart Tech For Business
          </div>

          <h1
            id="hero-heading"
            className="mx-auto max-w-[600px] text-[32px] leading-[1.12] font-extrabold tracking-[-1.5px] text-[#1D0B45] sm:text-[40px] lg:mx-0 lg:text-[48px] lg:leading-[1.08]"
          >
            Take your business{' '}
            <span className="text-[#5E17EB]">online</span>, the smart way.
          </h1>

          <p className="mx-auto mt-5 max-w-[520px] text-[15px] leading-6 text-[#5B5475] sm:text-base sm:leading-7 lg:mx-0">
            Websites, web apps and mobile apps for Kenyan businesses,
            built fast, ready for M-PESA, and supported by a local team.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <a
              href="#pricing"
              className="inline-flex min-h-[42px] items-center justify-center rounded-[10px] bg-[#5E17EB] px-5 py-3 text-sm font-semibold !text-white transition hover:bg-[#4B10C5]"
            >
              Start your project →
            </a>

            <a
              href="#pricing"
              className="inline-flex min-h-[42px] items-center justify-center rounded-[10px] border border-[#1D0B45] bg-white px-5 py-3 text-sm font-semibold text-[#1D0B45] transition hover:bg-[#F4EDFF]"
            >
              See our work
            </a>
          </div>

          <ul className="mt-6 flex flex-col items-center gap-3 text-[13px] font-medium text-[#1D0B45] sm:flex-row sm:justify-center sm:gap-5 lg:justify-start">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F4EDFF] text-xs font-bold text-[#5E17EB]"
                >
                  ✓
                </span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        {/* Mascot illustration */}
        <div className="relative mx-auto flex h-[300px] w-full max-w-[460px] items-center justify-center sm:h-[400px]">
          <div
            aria-hidden="true"
            className="absolute h-[250px] w-[250px] rounded-full bg-[#F4EDFF] sm:h-[340px] sm:w-[340px]"
          />

          <div
            aria-hidden="true"
            className="absolute top-[10px] right-[24%] h-10 w-10 rounded-full bg-[#FFE9CE] sm:top-[20px] sm:right-[22%] sm:h-12 sm:w-12"
          />

          <img
            src={mascots}
            alt="Biashara Softwares fox and purple cat mascots"
            className="relative z-10 h-[270px] w-full object-contain sm:h-[370px]"
          />

          {/* Floating notifications */}
          <div className="absolute left-0 top-[18%] z-20 hidden rounded-xl border border-[#E7E3F0] bg-white px-3 py-2 shadow-[0_8px_24px_rgba(29,11,69,0.08)] sm:block">
            <p className="text-[11px] font-semibold text-[#1D0B45]">
              <span className="mr-1 text-[#FF7A1F]">●</span>
              Site launched
            </p>
            <p className="mt-0.5 text-[10px] text-[#5B5475]">
              Kawa House · 2 min ago
            </p>
          </div>

          <div className="absolute bottom-[14%] right-0 z-20 hidden rounded-xl border border-[#E7E3F0] bg-white px-3 py-2 shadow-[0_8px_24px_rgba(29,11,69,0.08)] sm:block">
            <p className="text-[11px] font-semibold text-[#1D0B45]">
              New order via M-PESA
            </p>
            <p className="mt-0.5 text-[10px] text-[#5B5475]">
              KES 2,450 · Duka Fresh
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
