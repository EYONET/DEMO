"use client";

import { useEffect } from "react";

const EMBED_SRC = "https://cdn.featurable.com/widget/v2/embed.js";

/**
 * The only place that talks to the Featurable review widget. It uses
 * Featurable's own embed script, so the layout, title and review summary are
 * set in the Featurable dashboard. To switch widgets later, change the widget
 * ID in the admin (Site content, Customer feedback), not this file.
 *
 * The embed script only looks for widgets once, when it loads. Because the
 * site changes pages without a full reload, the script is loaded again each
 * time this component appears, so the widget also shows after moving between
 * the homepage and the Customer Feedback page.
 */
export default function FeaturableReviews({
  featurableId,
}: {
  featurableId: string;
  /** Kept so existing pages still compile. The rating summary is part of the widget. */
  showBadge?: boolean;
}) {
  useEffect(() => {
    document
      .querySelectorAll('script[data-featurable-loader], script[src*="cdn.featurable.com"]')
      .forEach((element) => element.remove());

    const script = document.createElement("script");
    script.src = EMBED_SRC;
    script.async = true;
    script.charset = "UTF-8";
    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, [featurableId]);

  return (
    <div className="crown-feedback-widget" style={{ minHeight: 360 }}>
      <div id={`featurable-${featurableId}`} data-featurable-async />
    </div>
  );
}
