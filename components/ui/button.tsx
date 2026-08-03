type ButtonProps = {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
};

export default function Button({
  children,
  className = "",
  onClick,
  type = "button",
  disabled = false,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        flex items-center justify-center
        rounded-2xl
        bg-[#234E70]
        text-white
        font-medium
        transition-all
        hover:opacity-90
        active:scale-95
        disabled:opacity-50
        disabled:pointer-events-none
        ${className}
      `}
    >
      {children}
    </button>
  );
}