interface LogoBadgeProps {
  size?: 'sm' | 'md' | 'lg';
}

export function LogoBadge({ size = 'md' }: LogoBadgeProps) {
  const dims =
    size === 'sm'
      ? 'w-9 h-9 rounded-xl text-sm'
      : size === 'lg'
        ? 'w-14 h-14 rounded-2xl text-2xl'
        : 'w-11 h-11 rounded-xl text-base';

  return (
    <div
      className={`${dims} bg-[#1B5E32] text-white font-heading font-extrabold flex flex-col items-center justify-center shrink-0 relative shadow-sm select-none`}
      aria-label="Nisarg Agro Logo"
    >
      <svg
        viewBox="0 0 24 12"
        className={size === 'lg' ? 'w-6 h-3 -mb-0.5' : 'w-4 h-2 -mb-0.5'}
        fill="none"
      >
        <path d="M12 10C9 5 4 4 2 6C4 10 9 11 12 10Z" fill="#7AD96E" />
        <path d="M12 10C15 5 20 4 22 6C20 10 15 11 12 10Z" fill="#A5EA9B" />
      </svg>
      <span className="leading-none tracking-tight">NA</span>
    </div>
  );
}
