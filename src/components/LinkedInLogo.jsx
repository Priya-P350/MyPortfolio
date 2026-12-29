export default function LinkedInLogo({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      role="img"
      aria-label="LinkedIn"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="24" height="24" rx="5" fill="#0A66C2" />
      <path
        d="M7.6 9.5H5.2v8h2.4v-8ZM6.4 5.9a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8Zm6.3 3.6h-2.3v8h2.4v-4.2c0-1.1.5-2 1.6-2 1 0 1.3.7 1.3 1.9v4.3h2.4v-4.8c0-2.2-1.2-3.4-2.9-3.4-1.2 0-2 .6-2.4 1.3h-.1V9.5Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
