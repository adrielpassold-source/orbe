"use client";

import { Search } from "lucide-react";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export default function SearchBar({
  value,
  onChange,
}: Props) {
  return (
    <div className="relative">
      <Search
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        size={18}
      />

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Pesquisar lançamento..."
        className="
          h-14
          w-full
          rounded-2xl
          border
          bg-white
          pl-11
          pr-4
          shadow-sm
          outline-none
          focus:border-[#234E70]
        "
      />
    </div>
  );
}