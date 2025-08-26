export default function Header() {
  return (
    <header>
      <div className="container max-lg:hidden h-[91px] w-full max-w-[1240px] mt-10 flex items-center justify-between mb-[30px]">
        <ul className="text-lg w-full flex justify-between items-center tracking-wide">
          <li>
            <a href="#">Home</a>
          </li>
          <li>
            <a href="#">About</a>
          </li>
          <li>
            <a href="#">Services</a>
          </li>
        </ul>

        <div className="font-bold w-[138px] text-[50px] leading-[91px] tracking-wide text-center mx-50 translate-x-6">
          Solus
        </div>

        <ul className="text-lg w-full flex justify-between items-center tracking-wide gap-16">
          <li>
            <a href="#">Therapists</a>
          </li>
          <li>
            <a href="#">Resources</a>
          </li>
          <li>
            <a href="#">Contact</a>
          </li>
        </ul>
      </div>
      <div className="container hidden max-lg:grid grid-cols-[1fr_3fr] px-7 h-[91px] max-sm:h-[70px] w-full max-w-[1240px] mt-10 max-sm:mt-0  items-center justify-between mb-[30px] max-sm:mb-5">
        <div className="font-bold w-[138px] text-[50px] max-md:text-[40px] leading-[91px] tracking-wide text-center">
          Solus
        </div>
        <ul className="text-lg max-md:hidden w-full flex justify-between items-center tracking-wide">
          <li>
            <a href="#">Home</a>
          </li>
          <li>
            <a href="#">About</a>
          </li>
          <li>
            <a href="#">Services</a>
          </li>
          <li>
            <a href="#">Therapists</a>
          </li>
          <li>
            <a href="#">Resources</a>
          </li>
          <li>
            <a href="#">Contact</a>
          </li>
        </ul>

        <div className="hidden max-md:flex justify-end">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-8 stroke-2 text-foreground"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </div>
      </div>
    </header>
  );
}
