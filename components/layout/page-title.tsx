export function PageTitle({ children }: { children: string }) {
  return (
    <h1 className="gutter pt-16 text-[clamp(40px,7.6vw,112px)] leading-[1.02] font-semibold tracking-[-0.04em] break-words sm:pt-28">
      {children}
    </h1>
  );
}
