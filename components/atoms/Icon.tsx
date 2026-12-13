type IconName = "arrow" | "pin" | "clock" | "instagram" | "sun";

export function Icon({
  name,
  className = "",
}: {
  name: IconName;
  className?: string;
}) {
  const paths: Record<Exclude<IconName, "sun">, React.ReactNode> = {
    arrow: <path d="M4 12h15M13 5l7 7-7 7" />,
    pin: (
      <>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 6v6l4 2" />
      </>
    ),
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </>
    ),
  };
  return (
    <svg
      className={`icon ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === "sun" ? (
        <>
          <circle cx="12" cy="12" r="4" />
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d="M12 1v2" transform={`rotate(${i * 30} 12 12)`} />
          ))}
        </>
      ) : (
        paths[name]
      )}
    </svg>
  );
}
