"use client";

import Script from "next/script";

/**
 * The only place that talks to the Featurable review widget. It uses
 * Featurable's own embed script, so the layout, title and review summary are
 * set in the Featurable dashboard. To switch widgets later, change the widget
 * ID in the admin (Site content, Customer feedback), not this file.
 */
export default function FeaturableReviews({
  featurableId,
}: {
  featurableId: string;
  /** Kept so existing pages still compile. The rating summary is part of the widget. */
  showBadge?: boolean;
}) {
  return (
    <div className="crown-feedback-widget">
      <div id={`featurable-${featurableId}`} data-featurable-async />
      <Script
        src="https://cdn.featurable.com/widget/v2/embed.js"
        strategy="afterInteractive"
        charSet="UTF-8"
      />
    </div>
  );
}
