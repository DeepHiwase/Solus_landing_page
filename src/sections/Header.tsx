export default function Header() {
  return (
    <header>
      <div className="container mt-10 mb-[30px] flex h-[91px] w-full max-w-[1240px] items-center justify-between max-lg:hidden">
        <ul className="flex w-full items-center justify-between text-lg tracking-wide">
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

        <div className="mx-50 w-[138px] translate-x-6 text-center text-[50px] leading-[91px] font-bold tracking-wide">
          Solus
        </div>

        <ul className="flex w-full items-center justify-between gap-16 text-lg tracking-wide">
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
      <div className="container mt-10 mb-[30px] hidden h-[91px] w-full max-w-[1240px] grid-cols-[1fr_3fr] items-center justify-between px-7 max-lg:grid max-sm:mt-0 max-sm:mb-5 max-sm:h-[70px]">
        <div className="w-[138px] text-center text-[50px] leading-[91px] font-bold tracking-wide max-md:text-[40px]">
          Solus
        </div>
        <ul className="flex w-full items-center justify-between text-lg tracking-wide max-md:hidden">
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

        <div className="hidden justify-end max-md:flex">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="text-foreground size-8 stroke-2"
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
