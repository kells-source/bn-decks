import type { NextConfig } from "next";
import { defaultDeckSlug } from "./lib/decks";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // Decks used to be served from `/`. Keep links already sent to clients
        // working. 307 rather than 308 so changing the default deck later isn't
        // permanently cached in anyone's browser.
        source: "/",
        destination: `/${defaultDeckSlug}`,
        permanent: false,
      },
      {
        // The old Download button pointed here before the PDF moved into
        // `public/decks/<slug>/`.
        source: "/deck.pdf",
        destination: `/decks/${defaultDeckSlug}/deck.pdf`,
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
