type IconName = "arrow" | "pin" | "clock" | "whatsapp" | "sun";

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
    whatsapp: (
      <>
        <path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.4-4.7a8.5 8.5 0 1 1 16.1-4.2Z" />
        <path d="M8.1 7.6c-.7 1.2.1 3.1 1.7 4.8s3.6 2.5 4.8 1.9l1-1.3-2.4-1.2-.7.7c-1.1-.4-2-1.3-2.5-2.4l.7-.8-1.2-2.4Z" />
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
