import { CAFE_INFO, buildWhatsAppUrl } from "../content";
import { GummyOrderButton } from "./GummyOrderButton";

const CURRENT_YEAR = new Date().getFullYear();

export function OrderSection() {
  return (
    <>
      <section id="order" className="order-section" aria-labelledby="order-heading">
        <div className="order-section__inner">
          <p className="eyebrow">SELF-PICKUP · WHATSAPP</p>
          <h2 id="order-heading" className="order-section__title">
            Skip the Queue
          </h2>
          <p className="order-section__copy">
            Place your order ahead on WhatsApp for effortless counter pickup, or enquire about
            today&apos;s freshly baked batches.
          </p>

          <GummyOrderButton href={buildWhatsAppUrl()} />

          <div className="order-details">
            <div>
              <span className="order-detail__label">Pickup Counter</span>
              <p className="order-detail__value">{CAFE_INFO.location}</p>
            </div>
            <div>
              <span className="order-detail__label">Preparation</span>
              <p className="order-detail__value">{CAFE_INFO.pickupNote}</p>
            </div>
            <div>
              <span className="order-detail__label">Operating Hours</span>
              <p className="order-detail__value">
                Mon – Wed & Fri: 10:30 – 17:00
                <br />
                Sat: 09:30 – 16:30 · Sun: 12:30 – 17:00 · Thu: Closed
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer__grid">
          <div>
            <span className="wordmark">{CAFE_INFO.brand}</span>
            <p className="footer__bio">{CAFE_INFO.heroSubtitle}</p>
          </div>

          <div>
            <h3 className="footer__heading">Explore</h3>
            <ul className="footer__list">
              <li>
                <a href="#hero">Home</a>
              </li>
              <li>
                <a href="#story">Our Story</a>
              </li>
              <li>
                <a href="#menu">The Menu</a>
              </li>
              <li>
                <a href="#order">Order Ahead</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Hours</h3>
            <ul className="footer__list">
              {CAFE_INFO.hours.map((row) => (
                <li key={row.days}>
                  {row.days}: {row.time}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Visit Us</h3>
            <ul className="footer__list">
              <li>{CAFE_INFO.location}</li>
              <li>
                <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                  WhatsApp Ordering →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {CURRENT_YEAR} {CAFE_INFO.fullName}. All rights reserved.
          </span>
          <div className="footer__legal">
            <a href="#hero">Back to Top</a>
            <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
