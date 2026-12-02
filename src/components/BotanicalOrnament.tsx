export function FloatingLeafAccent({
  className = '',
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${flip ? '-scale-x-100' : ''} ${className}`}
    >
      <path
        d="M22 96C34 54 62 28 102 18C94 58 68 88 22 96Z"
        fill="url(#leafGrad)"
        fillOpacity="0.22"
      />
      <path
        d="M22 96C48 70 72 46 102 18"
        stroke="#5B9144"
        strokeOpacity="0.35"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="leafGrad" x1="22" y1="96" x2="102" y2="18" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6FA358" />
          <stop offset="1" stopColor="#467633" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function BotanicalDivider() {
  return (
    <div className="flex items-center justify-center gap-3 my-2" aria-hidden="true">
      <span className="h-px w-12 sm:w-16 bg-[#5B9144]/25" />
      <svg
        width="22"
        height="16"
        viewBox="0 0 36 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M18 23C18 14.5 19.5 6.5 24.5 2C24 9.5 22 16 18 23Z"
          stroke="#5B9144"
          strokeWidth="1.4"
        />
        <path
          d="M16.5 23.5C11.5 18 6.5 13.5 2.5 11.5C7.5 12 13 15.5 16.5 23.5Z"
          stroke="#6FA358"
          strokeWidth="1.4"
        />
        <path
          d="M19.5 23.5C23.5 18.5 29 14.5 33.5 13C28 16.5 24 19.5 19.5 23.5Z"
          stroke="#5B9144"
          strokeWidth="1.4"
        />
      </svg>
      <span className="h-px w-12 sm:w-16 bg-[#5B9144]/25" />
    </div>
  );
}
