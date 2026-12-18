import { Link } from "../Link";

export interface MediaFigureCreditPartProps {
  label: string;
  href: string | undefined;
}

export function MediaFigureCreditPart({ label, href }: MediaFigureCreditPartProps) {
  if (!href) return <>{label}</>;
  return (
    <Link href={href} external size="xsmall" color="muted">
      {label}
    </Link>
  );
}
