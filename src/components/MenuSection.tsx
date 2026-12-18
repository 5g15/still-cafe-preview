import { useState } from "react";
import {
  CAFE_INFO,
  CATEGORY_GROUPS,
  HERO_MEDIA,
  MENU_CATEGORIES,
  MENU_ITEMS,
  buildWhatsAppUrl,
  type MenuCategory,
} from "../content";

type FilterValue = "All" | MenuCategory;

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<FilterValue>("All");

  const visibleGroups =
    activeCategory === "All"
      ? CATEGORY_GROUPS
      : CATEGORY_GROUPS.filter((g) => g.category === activeCategory);

  return (
    <section id="menu" className="menu-section" aria-labelledby="menu-heading">
      <div className="menu-section__wrap">
        <div className="menu-section__top">
          <div>
            <p className="eyebrow">OUR SMALL BUT CURATED MENU</p>
            <h2 id="menu-heading" className="section-title">
              Menu
            </h2>
          </div>

          <div className="menu-filters" role="tablist" aria-label="Filter menu by category">
            {MENU_CATEGORIES.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-tab${isActive ? " filter-tab--active" : ""}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="paper-menu"
          style={{ backgroundImage: `url(${HERO_MEDIA.menuPaperSrc})` }}
        >
          <div className="paper-menu__masthead">
            <p className="paper-menu__kicker">MENU</p>
            <h3 className="paper-menu__brand">{CAFE_INFO.brand}</h3>
            <p className="paper-menu__sub">{CAFE_INFO.heroEyebrow}</p>
          </div>

          {visibleGroups.map(({ roman, category, priceHeader, addons }) => {
            const items = MENU_ITEMS.filter((item) => item.category === category);
            return (
              <div key={category} className="paper-menu__group">
                <div className="paper-menu__group-header">
                  <h4 className="paper-menu__group-title">
                    {roman} {category}
                  </h4>
                  <span className="paper-menu__group-rule" aria-hidden="true" />
                  {priceHeader && <span className="paper-menu__hc">{priceHeader}</span>}
                </div>

                <ul className="paper-menu__list">
                  {items.map((item) => {
                    const itemOrderUrl = buildWhatsAppUrl(
                      `Hi Still Cafe! I'd like to order 1x ${item.name} ($${item.price}) for pickup.`
                    );

                    return (
                      <li key={item.id} className="paper-item">
                        <div className="paper-item__row">
                          <span className="paper-item__title-wrap">
                            <span className="paper-item__name">{item.name}</span>
                            {item.detail && (
                              <span className="paper-item__detail">({item.detail})</span>
                            )}
                          </span>
                          <span className="paper-item__leader" aria-hidden="true" />
                          <span className="paper-item__price">{item.price}</span>
                          <a
                            href={itemOrderUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="paper-item__order"
                          >
                            Order →
                          </a>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                {addons && addons.length > 0 && (
                  <div className="paper-menu__addons">
                    {addons.map((addon) => (
                      <span key={addon.label} className="paper-menu__addon">
                        <span>{addon.label}</span>
                        <span className="paper-menu__addon-price">{addon.price}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <div className="paper-menu__foot">
            h / c = hot / cold · Oat milk +1 · Additional Espresso shot +1 · Prices in SGD
          </div>
        </div>
      </div>
    </section>
  );
}
