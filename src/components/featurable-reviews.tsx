"use client";

import { ReactGoogleReviews } from "react-google-reviews";
import "react-google-reviews/dist/index.css";

/**
 * The only place that talks to the Featurable review widget. To switch to a
 * different widget later, change this file only.
 */
export default function FeaturableReviews({
  featurableId,
  showBadge = false,
}: {
  featurableId: string;
  showBadge?: boolean;
}) {
  return (
    <div className="crown-feedback-widget">
      {showBadge && (
        <div className="crown-feedback-badge">
          <ReactGoogleReviews layout="badge" featurableId={featurableId} />
        </div>
      )}
      <ReactGoogleReviews layout="carousel" featurableId={featurableId} />
    </div>
  );
}
