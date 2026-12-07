import { Link } from "react-router";
import { business, ui } from "../content/siteConfig";

interface Crumb {
  label: string;
  to?: string;
}

export function Breadcrumb({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ label: business.shortName, to: "/" }, ...items];
  return (
    <nav aria-label={ui.breadcrumbLabel} className="text-sm text-ardosia">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {all.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true" className="text-crua">/</span>}
            {item.to && i < all.length - 1 ? (
              <Link to={item.to} className="link-costura font-normal">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
