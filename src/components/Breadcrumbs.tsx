import type { BreadcrumbItem } from "../data/seo";
import { AppLink } from "../context/NavigationContext";

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  if (items.length <= 1) return null;

  return (
    <nav className="breadcrumbs" aria-label="Ruta de navegación">
      <ol>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.to}>
              {isLast ? (
                <span aria-current="page">{item.label}</span>
              ) : (
                <>
                  <AppLink to={item.to}>{item.label}</AppLink>
                  <span className="bc-sep" aria-hidden="true">
                    /
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
