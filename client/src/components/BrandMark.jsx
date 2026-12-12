export default function BrandMark({ size = 34 }) {
  return (
    <span className="logo-mark" style={{ width: size, height: size }} aria-hidden="true">
      <img src="/logo.svg" alt="" width={size} height={size} />
    </span>
  );
}
