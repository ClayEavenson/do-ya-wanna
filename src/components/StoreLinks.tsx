const STORES = [
  {
    name: "App Store",
    action: "Download on the",
    destination: process.env.WANNA_APP_STORE_URL,
    hostname: "apps.apple.com",
    listing: /(?:^|\/)id\d+\/?$/,
  },
  {
    name: "Google Play",
    action: "Get it on",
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
        const label = (
          <>
            <span className="store-link-action">{store.action}</span>
            <span>{store.name}</span>
          </>
        );

        return url ? (
          <a key={store.name} className="store-link" href={url}>
            {label}
          </a>
        ) : (
          <button key={store.name} className="store-link" type="button" disabled>
            {label}
          </button>
        );
      })}
    </div>
  );
}
