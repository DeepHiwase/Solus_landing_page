import Illustration1 from "@/assets/Illustration_1.svg";
import Illustration2 from "@/assets/Illustration_2.svg";

export default function Hero() {
  return (
    <section className="mb-[100px]">
      <div className="container relative overflow-clip bg-[#F9E6D0] rounded-[70px] max-sm:rounded-none h-[668px] max-sm:h-[400px] flex items-center justify-center max-sm:justify-end">
        <div className="flex flex-col items-center z-20">
          <h1 className="text-[70px] font-bold w-[640px] leading-[84px] text-center max-sm:text-4xl max-sm:w-[360px] max-sm:leading-10">
            Support for Your Mental Well-being
          </h1>
          <p className="max-w-[564px] inline-flex text-2xl text-center max-sm:text-end mt-[15px] tracking-wide max-sm:text-xs max-sm:max-w-[250px]">
            Connect with licensed therapists, counselors, and wellness coaches
            to support your journey.
          </p>

          <div className="mt-[45px] max-sm:mt-8 max-sm:translate-x-8">
            <button className="bg-foreground text-background rounded-full py-[15px] px-[39px] max-sm:py-[7px] max-sm:text-xs max-sm:px-[25px] text-xl font-semibold">
              Get started
            </button>
          </div>
        </div>

        <div className="absolute top-0 right-0 max-sm:hidden">
          <Illustration1 />
        </div>
        <div className="absolute top-[108px] -left-[0px] max-lg:hidden max-sm:block max-sm:top-40 z-10 ">
          <Illustration2 />
        </div>
      </div>
    </section>
  );
}
