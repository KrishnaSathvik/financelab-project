import Script from "next/script";
import { GA_MEASUREMENT_ID } from "@/lib/site";

// EEA, UK and Switzerland: analytics storage stays denied (no cookies),
// so no consent banner is needed. Global Privacy Control is honoured everywhere.
const CONSENT_REGIONS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT",
  "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO",
  "GB", "CH",
];

export function SiteAnalytics() {
  if (!GA_MEASUREMENT_ID) return null;
  const id = JSON.stringify(GA_MEASUREMENT_ID);
  const bootstrap = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
var denyAll = navigator.globalPrivacyControl === true;
gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', region: ${JSON.stringify(CONSENT_REGIONS)} });
gtag('consent', 'default', { analytics_storage: denyAll ? 'denied' : 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
gtag('js', new Date());
gtag('config', ${id}, { allow_google_signals: false, allow_ad_personalization_signals: false });`;
  return (
    <>
      <Script id="ga-consent" strategy="afterInteractive">{bootstrap}</Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
    </>
  );
}
