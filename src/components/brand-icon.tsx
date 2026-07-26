const BrandIcon = () => (
  <svg viewBox="0 0 42 50" className="w-full h-full" role="img" aria-label="Vrund Upadhyay logo">
    <defs>
      <linearGradient id="brandGradient" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#a293ff" />
        <stop offset="100%" stopColor="#00f0ff" />
      </linearGradient>
    </defs>
    <path
      d="M2 4 L21 46 L40 4"
      fill="none"
      stroke="url(#brandGradient)"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default BrandIcon;
