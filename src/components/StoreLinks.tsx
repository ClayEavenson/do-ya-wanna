import Image from "next/image";

const STORES = [
  {
    name: "App Store",
    label: "Download on the App Store",
    badge: "/brand/app-store-badge.svg",
    badgeWidth: 120,
    badgeHeight: 40,
    destination: process.env.WANNA_APP_STORE_URL,
    hostname: "apps.apple.com",
    listing: /(?:^|\/)id\d+\/?$/,
  },
  {
    name: "Google Play",
    label: "Get it on Google Play",
    badge: "/brand/google-play-badge.png",
    badgeWidth: 646,
    badgeHeight: 250,
    destination: process.env.WANNA_GOOGLE_PLAY_URL,
    hostname: "play.google.com",
    listing: /^\/store\/apps\/details$/,
  },
];

function listingUrl(store: (typeof STORES)[number]) {
  if (!store.destination) return undefined;

  try {
    const url = new URL(store.destination);
    if (
      url.origin !== `https://${store.hostname}` ||
      url.username ||
      url.password ||
      !store.listing.test(url.pathname) ||
      (store.name === "Google Play" && !url.searchParams.get("id"))
    ) {
      return undefined;
    }

    return url.href;
  } catch {
    return undefined;
  }
}

export default function StoreLinks() {
  return (
    <div className="store-links" role="group" aria-label="Download Wanna">
      {STORES.map((store) => {
        const url = listingUrl(store);
        const badge = (
          <Image
            src={store.badge}
            alt={store.label}
            className={store.name === "Google Play" ? "google-play-badge" : undefined}
            width={store.badgeWidth}
            height={store.badgeHeight}
            unoptimized
          />
        );

        return url ? (
          <a key={store.name} className="store-link" href={url}>
            {badge}
          </a>
        ) : (
          <button key={store.name} className="store-link" type="button" disabled>
            {badge}
          </button>
        );
      })}
    </div>
  );
}
