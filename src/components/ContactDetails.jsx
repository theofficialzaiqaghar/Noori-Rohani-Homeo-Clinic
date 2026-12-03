import { useI18n } from "../providers/I18nProvider";
import { Icon } from "./Icon";
import { Button } from "./Button";
import {
  CLINIC_BRANCHES,
  CLINIC_HOURS_DAYS_EN,
  CLINIC_HOURS_DAYS_UR,
  CLINIC_NAME,
  CLINIC_PHONE_DISPLAY,
  CLINIC_PHONE_E164,
  CLINIC_WHATSAPP,
} from "../lib/clinicInfo";

export function ContactDetails({ variant = "compact" }) {
  const { t, lang } = useI18n();
  const isPage = variant === "page";
  const hoursDays = lang === "ur" ? CLINIC_HOURS_DAYS_UR : CLINIC_HOURS_DAYS_EN;
  const telHref = `tel:${CLINIC_PHONE_E164.replace(/\s/g, "")}`;

  const items = [
    {
      icon: "icon-building",
      label: lang === "ur" ? "کلینک" : "Clinic",
      value: CLINIC_NAME,
    },
    {
      icon: "icon-phone",
      label: t("footer.contact.phoneLabel"),
      value: CLINIC_PHONE_DISPLAY,
      href: telHref,
    },
    {
      icon: "icon-whatsapp",
      label: t("footer.contact.whatsappLabel"),
      value: CLINIC_PHONE_DISPLAY,
      href: `https://wa.me/${CLINIC_WHATSAPP}`,
      external: true,
    },
  ];

  const branchesBlock = (
    <div className="contact-branches">
      <p className="contact-hours__label">
        <strong>{lang === "ur" ? "برانچز" : "Branches"}</strong>
      </p>
      <ul className="contact-branches__list">
        {CLINIC_BRANCHES.map((branch) => (
          <li key={branch.id}>
            <strong>{lang === "ur" ? branch.nameUr : branch.nameEn}</strong>
            <span>{lang === "ur" ? branch.addressUr : branch.addressEn}</span>
            <span>
              {lang === "ur" ? branch.daysUr : branch.daysEn} — {lang === "ur" ? branch.hoursUr : branch.hoursEn}
            </span>
            <a href={branch.mapUrl} rel="noopener noreferrer">
              {lang === "ur" ? "گوگل میپس" : "Google Maps"}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );

  const hoursBlock = (
    <div className="contact-hours">
      <p className="contact-hours__label">
        <strong>{t("footer.contact.hoursLabel")}</strong>
      </p>
      <ul className="footer-hours__list">
        {hoursDays.map((row) => (
          <li key={row.day}>
            <span>{row.day}</span>
            <strong>{row.hours}</strong>
          </li>
        ))}
      </ul>
    </div>
  );

  if (!isPage) {
    return (
      <ul className="contact-grid__meta contact-grid__meta--rich">
        {items.map((item) => (
          <li key={item.label} className="contact-grid__meta-item">
            <strong>{item.label}:</strong>{" "}
            {item.href ? (
              <a
                href={item.href}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="contact-grid__meta-link"
              >
                {item.linkLabel || item.value}
              </a>
            ) : (
              <span>{item.value}</span>
            )}
          </li>
        ))}
        <li className="contact-grid__meta-item contact-grid__meta-item--hours">{branchesBlock}</li>
        <li className="contact-grid__meta-item contact-grid__meta-item--hours">{hoursBlock}</li>
      </ul>
    );
  }

  return (
    <div className="contact-details">
      <ul className="contact-details__list">
        {items.map((item) => (
          <li key={item.label} className="contact-details__item">
            <span className="contact-details__icon" aria-hidden="true">
              <Icon name={item.icon} />
            </span>
            <div>
              <p className="contact-details__label">{item.label}</p>
              {item.href ? (
                <a
                  href={item.href}
                  className="contact-details__value"
                  rel={item.external ? "noopener noreferrer" : undefined}
                >
                  {item.linkLabel ? `${item.value} — ${item.linkLabel}` : item.value}
                </a>
              ) : (
                <p className="contact-details__value">{item.value}</p>
              )}
            </div>
          </li>
        ))}
        <li className="contact-details__item">
          <span className="contact-details__icon" aria-hidden="true">
            <Icon name="icon-location" />
          </span>
          <div>{branchesBlock}</div>
        </li>
        <li className="contact-details__item">
          <span className="contact-details__icon" aria-hidden="true">
            <Icon name="icon-clock" />
          </span>
          <div>{hoursBlock}</div>
        </li>
      </ul>
      <div className="contact-details__actions">
        <Button as="a" href={telHref}>
          {t("footer.cta.callNow")}
        </Button>
        <Button as="a" variant="ghost" href={`https://wa.me/${CLINIC_WHATSAPP}`} rel="noopener noreferrer">
          {t("footer.cta.whatsapp")}
        </Button>
      </div>
    </div>
  );
}
