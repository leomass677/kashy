import Image from "next/image";
import { primary, wrap } from "./SiteChrome";
import { Plus } from "lucide-react";

const rails = ["Anchor", "Mono", "NUBAN", "CBN KYC", "NDPA"];

export default function HeroSection() {
  return (
    <section className="bg-linear-to-b relative from-bg to-tint pt-20 text-center">
      <div className={`{wrap} relative`}>
        {/* card */}

        <div className="max-w-58 flex flex-col gap-4
         md:max-w-1/6 w-full absolute card-linear left-1/3 md:backdrop-blur-xs! shadow-2xl! ml-10 -translate-x-1/2 -bottom-6 p-3 bg-">
          <div className="flex justify-between items-center ">
            <Image src={""} alt={""}></Image>
            <p>Tier 1</p>
          </div>
          {/* border */}
          <div className="bordor-[#FBFCFB] border rounded-[8px]  flex flex-col gap-1 p-2 text-[#233A28] text-start">
            <div className="flex justify-between items-center"><h4>Kashy Wallet <span></span></h4>
            <button className="text-[10px] flex gap-1 border border-[#FBFCFB;] py-1 justify-center font-medium leading-0 px-1 pl-1.5 rounded-2xl items-center gap-1 ">Add money <Plus size={14}/></button></div>
            <h6>₦3,333.33</h6>
            <span className="flex items-center gap-2">
              <p>5582 5574 8376 5487</p>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="8"
                height="8"
                viewBox="0 0 8 8"
                fill="none"
              >
                <path
                  d="M5.65131 1.96663H1.22676C1.16157 1.96663 1.09905 1.99253 1.05295 2.03863C1.00685 2.08472 0.980957 2.14725 0.980957 2.21244V6.63698C0.980957 6.70217 1.00685 6.7647 1.05295 6.81079C1.09905 6.85689 1.16157 6.88279 1.22676 6.88279H5.65131C5.7165 6.88279 5.77902 6.85689 5.82512 6.81079C5.87122 6.7647 5.89712 6.70217 5.89712 6.63698V2.21244C5.89712 2.14725 5.87122 2.08472 5.82512 2.03863C5.77902 1.99253 5.7165 1.96663 5.65131 1.96663ZM5.4055 6.39117H1.47257V2.45825H5.4055V6.39117ZM6.88035 1.22921V5.65375C6.88035 5.71894 6.85445 5.78146 6.80835 5.82756C6.76225 5.87366 6.69973 5.89956 6.63454 5.89956C6.56935 5.89956 6.50682 5.87366 6.46073 5.82756C6.41463 5.78146 6.38873 5.71894 6.38873 5.65375V1.47501H2.21C2.1448 1.47501 2.08228 1.44912 2.03618 1.40302C1.99009 1.35692 1.96419 1.2944 1.96419 1.22921C1.96419 1.16401 1.99009 1.10149 2.03618 1.05539C2.08228 1.0093 2.1448 0.983398 2.21 0.983398H6.63454C6.69973 0.983398 6.76225 1.0093 6.80835 1.05539C6.85445 1.10149 6.88035 1.16401 6.88035 1.22921Z"
                  fill="#536655"
                />
              </svg>
            </span>
          </div>
        </div>
        <h1 className="font-heading text-5xl font-medium leading-none tracking-tight md:text-7xl">
          All your money,
          <br />
          in one place
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-muted text-pretty">
          Your NGN wallet and every bank balance in one view. Split bills to the
          exact kobo, backed by an AI that only sees what you allow.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#get" className={primary}>
            Get started
          </a>
          <a
            href="#features"
            className="rounded-full border border-line bg-card px-6 py-3 text-sm font-semibold"
          >
            See how it works
          </a>
        </div>
        <Image
          src="/hero-img.png"
          alt="Kashy app showing wallet balance and linked banks"
          width={720}
          height={380}
          priority
          className="mx-auto mt-12 h-auto w-full lg:max-w-63.5 xl:max-w-80.5"
        />
      </div>

      <div className="border-t border-line py-6">
        <p className="text-sm text-muted">Built on trusted Nigerian rails</p>
        <ul className="mt-3 flex flex-wrap justify-center gap-x-10 gap-y-2 px-5 font-heading text-lg font-semibold text-muted">
          {rails.map((rail) => (
            <li key={rail}>{rail}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
