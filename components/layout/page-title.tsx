/** A page title set across the black and white line, as large as its length allows. */
export function PageTitle({ children }: { children: string }) {
  const size = Math.min(15, 150 / children.length);

  return (
    <div className="split overflow-hidden">
      <h1
        className="display crossing pt-[2vw] pb-[4vw] text-center whitespace-nowrap"
        style={{ fontSize: `${size}vw`, letterSpacing: '-0.045em' }}
      >
        {children}
      </h1>
    </div>
  );
}
