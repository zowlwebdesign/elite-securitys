import type { ReactNode } from "react";
import type { BreadcrumbItem } from "../data/seo";
import { Breadcrumbs } from "./Breadcrumbs";

interface PageHeroProps {
  title: ReactNode;
  lead: string;
  icon?: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
}

export function PageHero({ title, lead, icon, breadcrumbs }: PageHeroProps) {
  return (
    <div className="phero dark">
      <div className="wrap">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        {icon ? (
          <div className="svh">
            <span className="ico big">{icon}</span>
            <h1 className="h1">{title}</h1>
          </div>
        ) : (
          <h1 className="h1">{title}</h1>
        )}
        <p className="lead">{lead}</p>
      </div>
    </div>
  );
}
