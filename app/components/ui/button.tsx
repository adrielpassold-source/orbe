type ButtonProps = {
  children: React.ReactNode;
};

export default function Button({ children }: ButtonProps) {
  return (
    <button
      className="
        w-full
        rounded-2xl
        bg-[#234E70]
        py-4
        text-white
        font-medium
        transition-all
        hover:scale-[1.02]
        active:scale-95
      "
    >
      {children}
    </button>
  );
}