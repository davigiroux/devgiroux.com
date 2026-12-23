import type { CSSProperties, ReactNode } from 'react';

const companies = {
  coinbase: 'https://www.coinbase.com',
  slate: 'https://slateteams.com',
  riot: 'https://www.riotgames.com',
  pagbank: 'https://pagbank.com.br',
  nibo: 'https://www.nibo.com.br',
  digix: 'https://www.digix.com.br',
  solana: 'https://solana.org',
};

type Company = keyof typeof companies;

interface CompanyLinkProps {
  company: Company;
  children: ReactNode;
  style?: CSSProperties;
}

export function CompanyLink({ company, children, style }: CompanyLinkProps) {
  return (
    <a href={companies[company]} className="company" style={style}>
      {children}
    </a>
  );
}

/** Links the name when it's a company, and leaves entries like "Earlier work" as text. */
export function CompanyName({ id, children }: { id: string; children: ReactNode }) {
  return id in companies ? <CompanyLink company={id as Company}>{children}</CompanyLink> : children;
}

/** Tags for `t.rich`, so a message can say `<coinbase>Coinbase</coinbase>`. */
export const companyTags = Object.fromEntries(
  Object.keys(companies).map((id) => [
    id,
    (chunks: ReactNode) => <CompanyLink company={id as Company}>{chunks}</CompanyLink>,
  ])
) as Record<Company, (chunks: ReactNode) => ReactNode>;
