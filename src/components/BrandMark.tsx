export function BrandMark({
  className,
  decorative = false,
}: {
  className?: string;
  decorative?: boolean;
}) {
  return (
    <img
      src="/images/logo.webp"
      width={512}
      height={516}
      className={className}
      alt={decorative ? "" : "Elite Securitys"}
      aria-hidden={decorative || undefined}
      decoding="async"
    />
  );
}

export function BrandWordmark({
  className = "",
  withUnderline = true,
}: {
  className?: string;
  withUnderline?: boolean;
}) {
  return (
    <span
      className={`brand-wordmark${withUnderline ? " with-line" : ""}${
        className ? ` ${className}` : ""
      }`}
    >
      Elite Securitys
    </span>
  );
}

export function CardShapeBackdrop() {
  return (
    <div className="shapewrap">
      <BrandMark decorative />
    </div>
  );
}
