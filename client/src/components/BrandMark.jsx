export default function BrandMark({ size = 34 }) {
  return (
    <span className="logo-mark" style={{ width: size, height: size, flex: '0 0 auto', overflow: 'hidden' }} aria-hidden="true">
      <img
        src="/logo.svg?v=school-emblem-optical-20261222"
        alt=""
        width={size}
        height={size}
        decoding="async"
        loading="eager"
        style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
      />
    </span>
  );
}
