export function PageTitle({ children }: { children: string }) {
  return (
    <h1 className="gutter pt-12 text-[clamp(40px,8.4vw,116px)] leading-[1.02] font-semibold tracking-[-0.04em] break-words sm:pt-16">
      {children}
    </h1>
  );
}
