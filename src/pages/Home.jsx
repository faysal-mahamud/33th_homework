import { Link } from 'react-router-dom'
import heroTeam from '../assets/hero-team.jpg'

function Home() {
  return (
    <section className="relative z-10 py-10 pb-20">
      <div className="mx-auto flex max-w-[1180px] flex-col items-center justify-between gap-10 px-6 md:flex-row">
        <div className="max-w-[500px] flex-1 text-center md:text-left">
          <h1 className="mb-6 text-5xl leading-[1.08] font-bold text-[#331B3B] lg:text-[62px]">
            We Help you
            <span className="block font-light">
              to grow your
              <br />
              <span className="relative inline-block">
                <span className="relative z-10">Business</span>
                <span className="absolute right-0 bottom-1.5 left-0 -z-0 h-[11px] bg-[#FDC221]"></span>
              </span>
            </span>
          </h1>

          <p className="mx-auto mb-8 max-w-[440px] text-base leading-relaxed text-[#5A4A5E] md:mx-0">
            Simple, clean, and responsive digital design for modern brands.
            Built with React Router and Tailwind CSS.
          </p>

          <Link
            to="/contact"
            className="inline-block rounded-[10px] bg-[#331B3B] px-9 py-4 text-[13px] font-bold tracking-[0.8px] text-white uppercase transition-colors hover:bg-[#4A2856]"
          >
            Get Started
          </Link>
        </div>

        <div className="relative flex min-h-[380px] flex-1 items-center justify-center md:min-h-[420px]">
          <div className="absolute z-0 h-[340px] w-[340px] rounded-full border-2 border-dashed border-[#331B3B]/20 md:h-[400px] md:w-[400px]"></div>

          <div className="absolute top-2 right-4 z-0 h-[210px] w-[210px] rounded-[62%_38%_46%_54%/58%_42%_58%_42%] bg-[#FDC221] md:right-7 md:h-[240px] md:w-[240px]"></div>

          <div className="absolute right-20 bottom-3 z-[1] h-[90px] w-[135px] rounded-[45%_55%_60%_40%/50%_45%_55%_50%] bg-[#FDC221] md:right-28"></div>

          <img
            src={heroTeam}
            alt="Agency team working together"
            className="relative z-[2] h-[270px] w-full max-w-[430px] rounded-[52%_48%_46%_54%/44%_56%_44%_56%] object-cover shadow-[0_18px_40px_rgba(51,27,59,0.14)] md:h-[330px]"
          />
        </div>
      </div>
    </section>
  )
}

export default Home
