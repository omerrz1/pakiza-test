// A realistic iPhone shell. Whatever you pass as `children` is rendered inside
// the screen (see AppScreens.tsx for the mock app surfaces). The device scales
// fluidly: the screen uses container-query units so its content keeps its
// proportions at any width.
export function PhoneMockup({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`phone ${className}`.trim()}>
      <span className="phone-btn phone-btn--mute" aria-hidden="true" />
      <span className="phone-btn phone-btn--vol phone-btn--vol-up" aria-hidden="true" />
      <span className="phone-btn phone-btn--vol phone-btn--vol-dn" aria-hidden="true" />
      <span className="phone-btn phone-btn--power" aria-hidden="true" />
      <div className="phone-frame">
        <div className="phone-island" aria-hidden="true" />
        <div className="phone-screen">{children}</div>
      </div>
    </div>
  );
}
