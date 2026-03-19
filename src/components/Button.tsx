const Button = ({ label }: { label: string }) => {
  return (
    <button className="bg-foreground text-background rounded-full px-[39px] py-[14px] text-xl font-semibold max-sm:px-[25px] max-sm:py-[7px] max-sm:text-xs">
      {label}
    </button>
  );
};

export default Button;
