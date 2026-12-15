import type { ReactNode } from "react";
import type { BreadcrumbItem } from "../data/seo";
import { buildWebpSrcSet } from "../utils/media";
import { Breadcrumbs } from "./Breadcrumbs";

interface PageHeroMedia {
  src: string;
  width?: number;
  height?: number;
  alt: string;
}

interface PageHeroProps {
  title: ReactNode;
  lead: string;
  icon?: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  actions?: ReactNode;
  media?: PageHeroMedia;
}

export function PageHero({
  title,
  lead,
  icon,
  breadcrumbs,
  actions,
  media,
}: PageHeroProps) {
  return (
    <div className={`phero dark${media ? " phero-has-media" : ""}`}>
      <div className="wrap">
        <div className={media ? "phero-split" : undefined}>
          <div className="phero-copy">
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
            {actions && <div className="phero-actions">{actions}</div>}
          </div>

          {media && (
            <div className="phero-media">
              <img
                src={media.src}
                srcSet={buildWebpSrcSet(media.src, media.width)}
                sizes="(min-width: 900px) 340px, 85vw"
                width={media.width}
                height={media.height}
                alt={media.alt}
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
