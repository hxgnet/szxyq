export default function BrandMark({ size = 34 }) {
  return (
    <span className="logo-mark" style={{ width: size, height: size }} aria-hidden="true">
      <img src="/logo.svg?v=school-emblem-full-20261222" alt="" width={size} height={size} decoding="async" style={{ display: 'block', width: '100%', height: '100%', objectFit: 'contain' }} />
    </span>
  );
}
