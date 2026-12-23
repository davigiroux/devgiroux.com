interface ProjectRowProps {
  name: string;
  status: string;
  description: string;
  href: string;
}

export function ProjectRow({ name, status, description, href }: ProjectRowProps) {
  return (
    <li className="grid gap-x-10 gap-y-2 border-t-2 py-6 sm:py-9 md:grid-cols-[2fr_4fr_5fr]">
      <p className="font-semibold">{status}</p>
      <h3 className="text-[24px] sm:text-[28px] leading-[1.15] font-bold tracking-[-0.02em]">
        <a href={href} className="underline decoration-2 hover:no-underline">
          {name}
        </a>
      </h3>
      <p className="text-muted">{description}</p>
    </li>
  );
}
