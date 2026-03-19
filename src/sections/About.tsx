import Button from "@/components/Button";
import Illutration3 from "@/assets/Illustration_3.svg";

export default function About() {
  return (
    <section>
      <div className="container grid max-w-[1140px] grid-cols-[1fr_1fr] items-center">
        <div className="flex flex-col gap-[37px]">
          <div className="text-sm font-medium tracking-wide">HOW IT WORKS</div>
          <h2 className="max-w-[440px] text-[52px] leading-[62px] font-bold">
            We Help You Prioritize Your Mental Health
          </h2>
          <p className="max-w-[476px] text-[22px] leading-[34px] tracking-wide">
            Browse therapists, book a session, and start your healing journey
            with trusted professionals.
          </p>
          <div>
            <Button label="Find A Therapist" />
          </div>
        </div>
        <div className="flex justify-end">
          <div className="bg-foreground relative h-[564px] w-[550px] rounded-[60px] max-lg:scale-80">
            <Illutration3 className="absolute right-0 bottom-0 left-0 m-auto" />
          </div>
        </div>
      </div>
    </section>
  );
}
