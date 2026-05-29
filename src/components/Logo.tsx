export default function Logo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 108" className={className}>
      <path 
        d="M 16 20 L 36 20 L 53 37 L 36 54 L 53 71 L 36 88 L 16 88" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="6" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      <path 
        d="M 16 54 L 36 54" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="6" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      <circle cx="16" cy="20" r="6" fill="#A855F7" />
      <circle cx="16" cy="54" r="6" fill="#A855F7" />
      <circle cx="16" cy="88" r="6" fill="#A855F7" />
    </svg>
  );
}