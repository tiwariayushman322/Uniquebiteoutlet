import { useEffect, useRef } from 'react';

/**
 * Spinning 3D pizza built from CSS 3D transforms: a tilted disc with
 * a rotating topping ring, floating in place with a soft shadow.
 */
export default function Pizza3D() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) / rect.width;
      const dy = (e.clientY - (rect.top + rect.height / 2)) / rect.height;
      el.style.setProperty('--rx', `${(-dy * 14).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${(dx * 18).toFixed(2)}deg`);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div
      ref={ref}
      className="pizza-scene"
      style={{ ['--rx' as string]: '18deg', ['--ry' as string]: '0deg' }}
      aria-hidden="true"
    >
      <div className="pizza-3d">
        {/* The crust + cheese face */}
        <div className="pizza-face">
          <div className="pizza-crust" />
          <div className="pizza-sauce" />
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="pizza-pepperoni"
              style={{
                transform: `rotate(${i * 45}deg) translateX(72px) rotate(${-i * 45}deg)`,
              }}
            />
          ))}
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={`inner-${i}`}
              className="pizza-pepperoni pizza-pepperoni-inner"
              style={{
                transform: `rotate(${i * 72 + 36}deg) translateX(36px) rotate(${-(i * 72 + 36)}deg)`,
              }}
            />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <span
              key={`leaf-${i}`}
              className="pizza-basil"
              style={{
                transform: `rotate(${i * 60 + 15}deg) translateX(52px) rotate(${90}deg)`,
              }}
            />
          ))}
        </div>
        {/* Crust edge (thickness illusion) */}
        <div className="pizza-edge" />
      </div>
      <div className="pizza-shadow" />
    </div>
  );
}
