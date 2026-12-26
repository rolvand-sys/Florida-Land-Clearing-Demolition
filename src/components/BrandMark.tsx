interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
}

export function BrandMark({ size = 'md', variant = 'dark' }: BrandMarkProps) {
  const dimensions =
    size === 'sm'
      ? 'w-11 h-11 rounded-lg'
      : size === 'lg'
        ? 'w-16 h-16 rounded-xl'
        : 'w-12 h-12 sm:w-14 sm:h-14 rounded-xl';

  const bg =
    variant === 'light'
      ? 'bg-[#141414] border-[#D71934] text-white'
      : 'bg-[#000000] border-[#F5CE12]/70 text-white';

  return (
    <span
      className={`inline-flex flex-col items-center justify-center ${dimensions} ${bg} border-2 shadow-sm shrink-0 select-none relative overflow-hidden`}
      aria-hidden="true"
    >
      <span className="w-6 h-1 rounded-full bg-[#D71934] mb-0.5" />
      <span
        className={`font-display font-black leading-none tracking-tight text-[#F5CE12] ${
          size === 'sm' ? 'text-[10px]' : size === 'lg' ? 'text-base' : 'text-[11px] sm:text-[12px]'
        }`}
      >
        FLCD
      </span>
    </span>
  );
}
