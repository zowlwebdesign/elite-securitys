import { SERVICE_ORDER, SERVICES, type ServiceSlug } from "../data/services";
import { Card3D } from "./Card3D";
import type { RingItem } from "./Ring3D";
import { ServiceIcon } from "./ServiceIcon";

export function buildServiceRingItems(): RingItem[] {
  return SERVICE_ORDER.map((slug) => {
    const service = SERVICES[slug];
    return {
      key: slug,
      name: service.n,
      tabLabel: service.short,
      content: (
        <Card3D to={`/${slug}`}>
          <span className="ico l1">
            <ServiceIcon slug={slug} />
          </span>
          <div className="l2">
            <h3>{service.n}</h3>
            <p>{service.s}</p>
          </div>
          <span className="more l3">
            Ver servicio <i aria-hidden="true">→</i>
          </span>
        </Card3D>
      ),
    };
  });
}

export function buildGalleryRingItems(
  entries: Array<{ slug: ServiceSlug; label: string }>
): RingItem[] {
  return entries.map(({ slug, label }, idx) => ({
    key: `${slug}-${label}-${idx}`,
    name: label,
    tabLabel: label.split(" ")[0] ?? label,
    content: (
      <Card3D>
        <span className="ico l1">
          <ServiceIcon slug={slug} />
        </span>
        <div className="l2">
          <h3>{label}</h3>
          <p>Fotografía por entregar</p>
        </div>
      </Card3D>
    ),
  }));
}
