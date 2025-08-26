import Illustration1 from "@/assets/Illustration_1.svg";
import Illustration2 from "@/assets/Illustration_2.svg";

export default function Hero() {
  return (
    <section className="mb-[100px]">
      <div className="relative container flex h-[668px] items-center justify-center overflow-clip rounded-[70px] bg-[#F9E6D0] max-sm:h-[400px] max-sm:justify-end max-sm:rounded-none">
        <div className="z-20 flex flex-col items-center">
          <h1 className="w-[640px] text-center text-[70px] leading-[84px] font-bold max-sm:w-[360px] max-sm:text-4xl max-sm:leading-10">
            Support for Your Mental Well-being
          </h1>
          <p className="mt-[15px] inline-flex max-w-[564px] text-center text-2xl tracking-wide max-sm:max-w-[250px] max-sm:text-end max-sm:text-xs">
            Connect with licensed therapists, counselors, and wellness coaches
            to support your journey.
          </p>

          <div className="mt-[45px] max-sm:mt-8 max-sm:translate-x-8">
            <button className="bg-foreground text-background rounded-full px-[39px] py-[15px] text-xl font-semibold max-sm:px-[25px] max-sm:py-[7px] max-sm:text-xs">
              Get started
            </button>
          </div>
        </div>

        <div className="absolute top-0 right-0 max-sm:hidden">
          <Illustration1 />
        </div>
        <div className="absolute top-[108px] -left-[0px] z-10 max-lg:hidden max-sm:top-40 max-sm:block">
          <Illustration2 />
        </div>
      </div>
    </section>
  );
}
