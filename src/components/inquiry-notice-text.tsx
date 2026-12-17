import { Fragment } from "react";

const NOTICE_PATTERN =
  /((?:Submitting an|An) inquiry is not (?:a confirmed|an) appointment\.)/gi;

/**
 * Shows text as written, but makes the "an inquiry is not an appointment"
 * sentence bold wherever it appears, including in text the CMS can edit.
 */
export default function InquiryNoticeText({ text }: { text: string }) {
  const parts = text.split(NOTICE_PATTERN);
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <strong key={index}>{part}</strong>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}
