import Image from "next/image";
import { Link } from "@/lib/navigation";
import { YouTubeEmbed } from "./youtube-embed";
import { Callout } from "./callout";
import { CodeBlock } from "./code-block";

function CustomLink({
  href,
  children,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  // Heading self-links arrive with their own class and stay unstyled.
  const className = "underline hover:decoration-2";

  if (href?.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...props}>
        {children}
      </a>
    );
  }

  if (!href || href.startsWith("#")) {
    return (
      <a href={href} className={className} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} {...props}>
      {children}
    </Link>
  );
}

function CustomImage({ src, alt }: { src?: string; alt?: string }) {
  if (!src) return null;

  return <Image src={src} alt={alt || ""} width={800} height={400} className="my-8 h-auto w-full" />;
}

const headingStyles = {
  1: "display mt-16 mb-6 text-[36px]",
  2: "display mt-14 mb-5 text-[32px]",
  3: "mt-11 mb-3 text-[24px] leading-tight font-bold tracking-[-0.02em]",
  4: "mt-9 mb-2 font-bold",
  5: "mt-8 mb-2 font-bold",
  6: "mt-8 mb-2 font-bold",
};

const createHeading = (level: 1 | 2 | 3 | 4 | 5 | 6) => {
  const Tag = `h${level}` as const;
  const HeadingComponent = (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <Tag className={`${headingStyles[level]} scroll-mt-8`} {...props} />
  );

  HeadingComponent.displayName = `Heading${level}`;
  return HeadingComponent;
};

export const MDXComponents = {
  h1: createHeading(1),
  h2: createHeading(2),
  h3: createHeading(3),
  h4: createHeading(4),
  h5: createHeading(5),
  h6: createHeading(6),
  a: CustomLink,
  img: CustomImage,
  pre: CodeBlock,
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    // Fenced blocks carry data-language and take their colours from the block.
    <code
      className={
        "data-language" in props
          ? "grid font-mono"
          : "bg-code px-[0.3em] py-[0.1em] font-mono text-[0.88em]"
      }
      {...props}
    />
  ),
  blockquote: (props: React.BlockquoteHTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className="my-9 text-[26px] leading-[1.35] font-medium tracking-[-0.015em]"
      {...props}
    />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="my-6 ml-6 list-disc space-y-2.5" {...props} />
  ),
  ol: (props: React.OlHTMLAttributes<HTMLOListElement>) => (
    <ol className="my-6 ml-6 list-decimal space-y-2.5" {...props} />
  ),
  li: (props: React.LiHTMLAttributes<HTMLLIElement>) => <li className="pl-1" {...props} />,
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="mb-6 text-pretty" {...props} />
  ),
  hr: (props: React.HTMLAttributes<HTMLHRElement>) => (
    <hr className="my-12 border-t-2" {...props} />
  ),
  table: (props: React.TableHTMLAttributes<HTMLTableElement>) => (
    <div className="my-7 overflow-x-auto">
      <table className="w-full border-collapse border-b-2" {...props} />
    </div>
  ),
  th: (props: React.ThHTMLAttributes<HTMLTableCellElement>) => (
    <th className="border-b-2 py-2 pr-6 text-left font-bold" {...props} />
  ),
  td: (props: React.TdHTMLAttributes<HTMLTableCellElement>) => (
    <td className="border-t border-line py-2 pr-6 align-top" {...props} />
  ),
  YouTubeEmbed,
  Callout,
};
