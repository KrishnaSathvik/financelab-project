export function BrandMark({ className }: { className?: string }) {
  return (
    // A 333-byte SVG: next/image would add a wrapper and loader for no gain.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo.svg"
      alt=""
      width={44}
      height={44}
      className={className}
      aria-hidden="true"
      draggable={false}
    />
  );
}
