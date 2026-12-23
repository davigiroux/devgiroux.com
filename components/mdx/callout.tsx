import { AlertCircle, AlertTriangle, Info, Lightbulb } from 'lucide-react';

const icons = {
  info: Info,
  tip: Lightbulb,
  warning: AlertTriangle,
  error: AlertCircle,
};

interface CalloutProps {
  type?: keyof typeof icons;
  children: React.ReactNode;
}

export function Callout({ type = 'info', children }: CalloutProps) {
  const Icon = icons[type];

  return (
    <div className="my-7 flex gap-3 border-2 p-5">
      <Icon aria-hidden="true" className="mt-0.5 size-6 shrink-0" />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
