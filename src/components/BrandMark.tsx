export function BrandMark({ className }: { className?: string }) {
  return (
    <img
      src="/images/logo.webp"
      width={512}
      height={516}
      className={className}
      alt=""
      aria-hidden="true"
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
      <BrandMark />
    </div>
  );
}
