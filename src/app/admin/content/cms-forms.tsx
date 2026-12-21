"use client";

import Image from "next/image";
import { startTransition, useActionState, useState } from "react";
import type { FormEvent } from "react";
import type { Database } from "@/lib/supabase/database.types";
import {
  legacyServiceCategoryValues,
  serviceCategoryOptions,
} from "@/lib/service-categories";
import {
  restoreFaqText,
  saveFaqText,
  saveCarDetailingChecklist,
  saveServiceAbout,
  saveCarDetailingPage,
  saveResidentialPage,
  saveCommercialPage,
  saveMoveInMoveOutPage,
  restoreServiceRequestImage,
  saveServiceRequestImage,
  saveServiceRequestPage,
  restoreAboutPageMainImage,
  restoreAboutPageSecondImage,
  saveAboutPageMainCopy,
  saveAboutPageMainImage,
  saveAboutPageSecondCopy,
  saveAboutPageSecondImage,
  deleteService,
  deleteFaqOption,
  deleteHomepageBeforeAfterPair,
  deleteHomepageGalleryImage,
  deleteServiceArea,
  restoreDefaultHomepageAboutImage,
  restoreDefaultHomepageHeroImage,
  saveCarDetailingLevels,
  saveContactSettings,
  saveCustomerFeedback,
  saveFaqNode,
  saveFaqOption,
  saveHomepageAboutCopy,
  saveHomepageAboutImage,
  saveHomepageBeforeAfterPair,
  saveHomepageGalleryImage,
  saveHomepageHeroImage,
  saveHomeCleaningOptions,
  saveHomeCopy,
  saveHomeServiceArea,
  saveLightDeepPage,
  saveService,
  saveSatisfactionGuarantee,
  saveResidentialCleaningOptions,
  saveServiceArea,
  saveServiceHowItWorks,
  saveServicePageArea,
  uploadServiceImage,
  type ContentActionState,
} from "@/app/admin/content/actions";
import { ToastResult } from "@/app/admin/cms-feedback";
import type { HomepageAboutSettings } from "@/lib/homepage-about";
import type { AboutPageSection, AboutPageSectionKey } from "@/lib/about-page";
import type { CarDetailingChecklistSettings } from "@/lib/car-detailing-checklist";
import type { EditableFaqNode } from "@/lib/faq-text";
import type { CarDetailingPageSettings } from "@/lib/car-detailing-page";
import type { CommercialPageSettings } from "@/lib/commercial-page";
import type { ResidentialPageSettings } from "@/lib/residential-page";
import type { ServiceAboutSettings, ServiceAboutSlug } from "@/lib/service-about";
import type { MoveInMoveOutPageSettings } from "@/lib/move-in-move-out-page";
import type {
  ServiceHeroImageSlug,
  ServiceRequestImageSettings,
  ServiceRequestPageSettings,
  ServiceRequestPageSlug,
} from "@/lib/service-request-page";
import type { HomepageHeroSettings } from "@/lib/homepage-hero";
import {
  defaultCustomerFeedbackSettings,
  type CustomerFeedbackSettings,
} from "@/lib/customer-feedback";
import { defaultHomeCleaningOptionsSettings } from "@/lib/home-cleaning-options";
import { defaultResidentialCleaningOptionsSettings } from "@/lib/residential-cleaning-options";
import {
  defaultServicePageAreaSettings,
  type ServicePageAreaSettings,
} from "@/lib/service-page-area";
import {
  defaultCarDetailingLevelsSettings,
  type CarDetailingLevelsSettings,
} from "@/lib/car-detailing-levels";
import {
  defaultSatisfactionGuaranteeSettings,
  type SatisfactionGuaranteeSettings,
} from "@/lib/satisfaction-guarantee";
import {
  SERVICE_PAGE_OPTIONS,
  contractServiceFieldName,
  defaultServiceHowItWorksSettings,
  type ServiceHowItWorksSettings,
} from "@/lib/service-how-it-works";
import { defaultHomeServiceAreaSettings } from "@/lib/home-service-area";
import type { HomeServiceAreaSettings } from "@/lib/home-service-area";
import type { HomeCleaningOptionsSettings } from "@/lib/home-cleaning-options";
import {
  LIGHT_DEEP_PAGE_LIMITS,
  defaultLightDeepPageSettings,
} from "@/lib/light-deep-page";
import type {
  ChecklistGroup,
  ChecklistItem,
  LightDeepPageSettings,
} from "@/lib/light-deep-page";

const emptyState: ContentActionState = {};
type ServiceRow = Omit<Database["public"]["Tables"]["services"]["Row"], "pricing_display">;
type AreaRow = Database["public"]["Tables"]["service_areas"]["Row"];
type FaqNodeRow = Database["public"]["Tables"]["faq_nodes"]["Row"];
type FaqOptionRow = Database["public"]["Tables"]["faq_options"]["Row"];
type GalleryImageRow = Database["public"]["Tables"]["homepage_gallery_images"]["Row"];
type BeforeAfterPairRow = Database["public"]["Tables"]["homepage_before_after_pairs"]["Row"];
const legacyServiceCategorySet: ReadonlySet<string> = new Set(legacyServiceCategoryValues);

function Result({
  state,
  tone,
}: {
  state: ContentActionState;
  tone?: "success" | "delete";
}) {
  return <ToastResult state={state} tone={tone} />;
}

function ServiceEditor({
  service,
  isAdmin,
}: {
  service: ServiceRow | null;
  isAdmin: boolean;
}) {
  const [state, action, pending] = useActionState(saveService, emptyState);
  const [deleteState, deleteAction, deletePending] = useActionState(
    deleteService,
    emptyState,
  );
  return (
    <div className="cms-editor">
    <form
      className="cms-form"
      action={service ? undefined : action}
      onSubmit={service ? submitWithoutReset(action) : undefined}
    >
      <input type="hidden" name="id" value={service?.id ?? ""} />
      <div className="form-row">
        <label>Title<input name="title" required maxLength={120} defaultValue={service?.title ?? ""} /></label>
        <label>URL slug<input name="slug" required pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength={100} defaultValue={service?.slug ?? ""} /></label>
      </div>
      <div className="form-row">
        <label>Category<select name="category" defaultValue={service?.category ?? "car_detailing"}>
          {service && legacyServiceCategorySet.has(service.category) && (
            <optgroup label="Archived legacy service">
              <option value={service.category}>Legacy category ({service.category})</option>
            </optgroup>
          )}
          <optgroup label="Company-provided service list">
            {serviceCategoryOptions.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
          </optgroup>
        </select></label>
        <label>Publication status<select name="status" defaultValue={service?.status ?? "draft"}><option value="draft">Draft</option><option value="published">Published</option><option value="archived">Archived</option></select></label>
      </div>
      <label>Display order<input type="number" name="sort_order" min={0} max={10000} defaultValue={service?.sort_order ?? 0} /></label>
      <label>Short summary<textarea name="summary" required rows={2} maxLength={300} defaultValue={service?.summary ?? ""} /></label>
      <label>Description<textarea name="description" required rows={5} maxLength={10000} defaultValue={service?.description ?? ""} /></label>
      <div className="form-row">
        <label>Inclusions <span className="optional">(one per line)</span><textarea name="inclusions" rows={4} maxLength={4000} defaultValue={stringList(service?.inclusions)} /></label>
        <label>Exclusions <span className="optional">(one per line)</span><textarea name="exclusions" rows={4} maxLength={4000} defaultValue={stringList(service?.exclusions)} /></label>
      </div>
      <Result state={state} />
      <button className="button button-dark" disabled={pending}>{pending ? "Saving…" : service ? "Save service" : "Add service"}</button>
    </form>
    {service && isAdmin && (
      <form
        className="cms-delete-service"
        action={deleteAction}
        onSubmit={(event) => {
          const confirmed = window.confirm(
            `Permanently delete "${service.title}" (${service.slug})? This cannot be undone. Existing inquiry records remain, but their live service link will be cleared. The service URL will no longer exist.`,
          );
          if (!confirmed) event.preventDefault();
        }}
      >
        <input type="hidden" name="service_id" value={service.id} />
        <button className="cms-delete-button" type="submit" disabled={deletePending}>
          {deletePending ? "Deleting…" : "Permanently delete service"}
        </button>
        <Result state={deleteState} tone="delete" />
      </form>
    )}
    </div>
  );
}

function stringList(value: unknown) {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string").join("\n") : "";
}

function ServiceImageForm({ service }: { service: ServiceRow }) {
  const [state, action, pending] = useActionState(uploadServiceImage, emptyState);
  return (
    <form className="cms-form cms-image-form" action={action}>
      <input type="hidden" name="service_id" value={service.id} />
      <h4>Service image</h4>
      {service.image_path && <p>Current image is set. Uploading a replacement removes the previous file. Leave the file empty to change only the alt text.</p>}
      <label>Image file<input type="file" name="image" accept="image/jpeg,image/png,image/webp,image/avif" required={!service.image_path} /></label>
      <label>Descriptive alt text<input name="image_alt" required maxLength={300} defaultValue={service.image_alt ?? ""} /></label>
      <p className="cms-help">JPEG, PNG, WebP, or AVIF; maximum 5 MB. These files are publicly readable; upload only photos approved for public use and remove location metadata first.</p>
      <Result state={state} />
      <button className="button button-small button-outline" disabled={pending}>{pending ? "Saving…" : service.image_path ? "Save image" : "Upload image"}</button>
    </form>
  );
}

function GalleryImageForm({
  image,
  imageUrl,
}: {
  image: GalleryImageRow | null;
  imageUrl?: string;
}) {
  const [state, action, pending] = useActionState(saveHomepageGalleryImage, emptyState);
  const [deleteState, deleteAction, deletePending] = useActionState(deleteHomepageGalleryImage, emptyState);

  return (
    <div className="cms-project-photo-editor">
      {imageUrl && (
        <Image
          className="cms-project-photo-preview"
          src={imageUrl}
          alt={image?.image_alt ?? ""}
          width={480}
          height={320}
          unoptimized
        />
      )}
      <form className="cms-form" action={action}>
        <input type="hidden" name="id" value={image?.id ?? ""} />
        <label>Image file<input type="file" name="image" accept="image/jpeg,image/png,image/webp,image/avif" required={!image} /></label>
        <label>Descriptive alt text<input name="image_alt" required maxLength={300} defaultValue={image?.image_alt ?? ""} /></label>
        <label>Caption<input name="caption" required maxLength={160} defaultValue={image?.caption ?? ""} /></label>
        <label>Display order<input type="number" name="sort_order" min={0} max={10000} defaultValue={image?.sort_order ?? 0} /></label>
        <p className="cms-help">JPEG, PNG, WebP, or AVIF; maximum 5 MB. These files are publicly readable even while the section is hidden. Upload only genuine Crown project photos approved for public use; remove location metadata and avoid faces, addresses, or private belongings.</p>
        <Result state={state} />
        <button className="button button-small button-outline" disabled={pending}>{pending ? "Saving…" : image ? "Save gallery image" : "Add gallery image"}</button>
      </form>
      {image && (
        <form action={deleteAction} onSubmit={(event) => {
          if (!window.confirm(`Delete the gallery image "${image.caption}"?`)) event.preventDefault();
        }}>
          <input type="hidden" name="id" value={image.id} />
          <button className="cms-delete-button" type="submit" disabled={deletePending}>{deletePending ? "Deleting…" : "Delete image"}</button>
          <Result state={deleteState} tone="delete" />
        </form>
      )}
    </div>
  );
}

function BeforeAfterPairForm({
  pair,
  beforeImageUrl,
  afterImageUrl,
}: {
  pair: BeforeAfterPairRow | null;
  beforeImageUrl?: string;
  afterImageUrl?: string;
}) {
  const [state, action, pending] = useActionState(saveHomepageBeforeAfterPair, emptyState);
  const [deleteState, deleteAction, deletePending] = useActionState(deleteHomepageBeforeAfterPair, emptyState);

  return (
    <div className="cms-project-photo-editor">
      <div className="cms-project-photo-pair">
        {beforeImageUrl && (
          <Image
            className="cms-project-photo-preview"
            src={beforeImageUrl}
            alt={pair?.before_image_alt ?? ""}
            width={480}
            height={320}
            unoptimized
          />
        )}
        {afterImageUrl && (
          <Image
            className="cms-project-photo-preview"
            src={afterImageUrl}
            alt={pair?.after_image_alt ?? ""}
            width={480}
            height={320}
            unoptimized
          />
        )}
      </div>
      <form className="cms-form" action={action}>
        <input type="hidden" name="id" value={pair?.id ?? ""} />
        <div className="form-row">
          <label>Before photo<input type="file" name="before_image" accept="image/jpeg,image/png,image/webp,image/avif" required={!pair} /></label>
          <label>After photo<input type="file" name="after_image" accept="image/jpeg,image/png,image/webp,image/avif" required={!pair} /></label>
        </div>
        <div className="form-row">
          <label>Before photo alt text<input name="before_image_alt" required maxLength={300} defaultValue={pair?.before_image_alt ?? ""} /></label>
          <label>After photo alt text<input name="after_image_alt" required maxLength={300} defaultValue={pair?.after_image_alt ?? ""} /></label>
        </div>
        <label>Caption<input name="caption" required maxLength={160} defaultValue={pair?.caption ?? ""} /></label>
        <label>Display order<input type="number" name="sort_order" min={0} max={10000} defaultValue={pair?.sort_order ?? 0} /></label>
        <p className="cms-help">JPEG, PNG, WebP, or AVIF; each file maximum 5 MB. These files are publicly readable even while the section is hidden. Upload only genuine Crown project photos approved for public use; remove location metadata and avoid faces, addresses, or private belongings.</p>
        <Result state={state} />
        <button className="button button-small button-outline" disabled={pending}>{pending ? "Saving…" : pair ? "Save photo pair" : "Add photo pair"}</button>
      </form>
      {pair && (
        <form action={deleteAction} onSubmit={(event) => {
          if (!window.confirm(`Delete the before-and-after pair "${pair.caption}"?`)) event.preventDefault();
        }}>
          <input type="hidden" name="id" value={pair.id} />
          <button className="cms-delete-button" type="submit" disabled={deletePending}>{deletePending ? "Deleting…" : "Delete pair"}</button>
          <Result state={deleteState} tone="delete" />
        </form>
      )}
    </div>
  );
}

function ContactForm({
  email,
  phone,
  alternatePhone,
  businessHours,
}: {
  email: string;
  phone: string;
  alternatePhone: string;
  businessHours: string;
}) {
  const [state, action, pending] = useActionState(saveContactSettings, emptyState);
  return (
    <form className="cms-form" onSubmit={submitWithoutReset(action)}>
      <p className="cms-help">Only publish business contact details that are approved for the public website.</p>
      <label>Public email<input type="email" name="email" maxLength={320} defaultValue={email} /></label>
      <label>Public phone<input type="tel" name="phone" maxLength={30} defaultValue={phone} /></label>
      <label>Additional phone<input type="tel" name="alternatePhone" maxLength={30} defaultValue={alternatePhone} /></label>
      <label>Business hours<input name="businessHours" maxLength={160} defaultValue={businessHours} /></label>
      <Result state={state} />
      <button className="button button-dark" disabled={pending}>{pending ? "Saving…" : "Save contact details"}</button>
    </form>
  );
}

function HomeCopyForm({
  eyebrow,
  headline,
  introduction,
  galleryEnabled,
  beforeAfterEnabled,
}: {
  eyebrow: string;
  headline: string;
  introduction: string;
  galleryEnabled: boolean;
  beforeAfterEnabled: boolean;
}) {
  const [state, action, pending] = useActionState(saveHomeCopy, emptyState);
  return (
    <form className="cms-form" onSubmit={submitWithoutReset(action)}>
      <p className="cms-help">Public homepage text. Do not add unapproved claims, prices, testimonials, or service promises.</p>
      <label>Small heading<input name="eyebrow" required maxLength={120} defaultValue={eyebrow} /></label>
      <label>Main headline<input name="headline" required maxLength={240} defaultValue={headline} /></label>
      <label>Introduction<textarea name="introduction" required rows={4} maxLength={600} defaultValue={introduction} /></label>
      <fieldset className="cms-fieldset">
        <legend>Optional homepage sections</legend>
        <p className="cms-help">Keep these sections hidden until approved Crown project photos are ready. You can enable them here later.</p>
        <label className="cms-checkbox"><input type="checkbox" name="gallery_enabled" defaultChecked={galleryEnabled} /> Show the Evidence of Craft gallery</label>
        <label className="cms-checkbox"><input type="checkbox" name="before_after_enabled" defaultChecked={beforeAfterEnabled} /> Show before-and-after photos</label>
      </fieldset>
      <Result state={state} />
      <button className="button button-dark" disabled={pending}>{pending ? "Saving…" : "Save homepage settings"}</button>
    </form>
  );
}

function HomeAboutCopyForm({
  eyebrow,
  headline,
  body,
}: {
  eyebrow: string;
  headline: string;
  body: string;
}) {
  const [state, action, pending] = useActionState(saveHomepageAboutCopy, emptyState);
  return (
    <form className="cms-form" onSubmit={submitWithoutReset(action)}>
      <p className="cms-help">
        Plain-text copy for the homepage About Crown section. Separate paragraphs
        with a blank line; do not add unapproved claims, prices, or HTML.
      </p>
      <label>Section eyebrow<input name="eyebrow" required maxLength={120} defaultValue={eyebrow} /></label>
      <label>Section headline<input name="headline" required maxLength={240} defaultValue={headline} /></label>
      <label>About text<textarea name="body" required rows={6} maxLength={2000} defaultValue={body} /></label>
      <Result state={state} />
      <button className="button button-dark" disabled={pending}>{pending ? "Saving…" : "Save About Crown copy"}</button>
    </form>
  );
}

function HomepageSingleImageForm({
  imagePath,
  imageAlt,
  isProjectPhoto,
  imageUrl,
  saveAction,
  restoreAction,
  hiddenFields,
  fileLabel,
  submitLabel,
  restoreLabel,
  restoreConfirm,
}: {
  imagePath: string | null;
  imageAlt: string;
  isProjectPhoto: boolean;
  imageUrl: string;
  saveAction: (previous: ContentActionState, formData: FormData) => Promise<ContentActionState>;
  restoreAction: (previous: ContentActionState, formData: FormData) => Promise<ContentActionState>;
  /** Extra hidden fields sent with both forms (for example which page it is). */
  hiddenFields?: Record<string, string>;
  fileLabel: string;
  submitLabel: string;
  restoreLabel: string;
  restoreConfirm: string;
}) {
  const [state, action, pending] = useActionState(saveAction, emptyState);
  const [resetState, resetAction, resetPending] = useActionState(
    restoreAction,
    emptyState,
  );

  return (
    <div className="cms-project-photo-editor">
      <div>
        <Image
          className="cms-project-photo-preview"
          src={imageUrl}
          alt={imageAlt}
          width={720}
          height={450}
          sizes="(max-width: 760px) 100vw, 600px"
        />
        <span className="status-pill">
          {isProjectPhoto
            ? "Approved Crown project photo"
            : "Illustrative stock image"}
        </span>
      </div>
      <form className="cms-form" action={action}>
        {Object.entries(hiddenFields ?? {}).map(([name, fieldValue]) => (
          <input key={name} type="hidden" name={name} value={fieldValue} />
        ))}
        <label>
          {fileLabel}
          <input
            type="file"
            name="image"
            accept="image/jpeg,image/png,image/webp,image/avif"
          />
        </label>
        <label>
          Descriptive alt text
          <input
            name="image_alt"
            required
            maxLength={300}
            defaultValue={imageAlt}
          />
        </label>
        <label className="cms-checkbox">
          <input
            type="checkbox"
            name="is_project_photo"
            defaultChecked={isProjectPhoto}
          />
          Approved Crown project photo; permission to publish is confirmed
        </label>
        <p className="cms-help">
          To change only the alt text, leave the file empty and save. 
          JPEG, PNG, WebP, or AVIF; maximum 5 MB. Without the approval box, the
          image is labeled as illustrative stock, not Crown project work. Upload
          only licensed or permission-approved images and remove location
          metadata first.
        </p>
        <Result state={state} />
        <button className="button button-small button-outline" disabled={pending}>
          {pending ? "Uploading…" : submitLabel}
        </button>
      </form>
      {imagePath && (
        <form
          action={resetAction}
          onSubmit={(event) => {
            if (!window.confirm(restoreConfirm)) {
              event.preventDefault();
            }
          }}
        >
          <input type="hidden" name="restore_default" value="true" />
          {Object.entries(hiddenFields ?? {}).map(([name, fieldValue]) => (
            <input key={name} type="hidden" name={name} value={fieldValue} />
          ))}
          <button className="cms-delete-button" disabled={resetPending}>
            {resetPending ? "Restoring…" : restoreLabel}
          </button>
          <Result state={resetState} />
        </form>
      )}
    </div>
  );
}

/**
 * Submit handler for forms whose checkboxes are controlled by React state.
 * React 19 resets a form after a <form action> finishes, which snaps
 * controlled checkboxes back to the state they were first rendered with until
 * the page is reloaded. Submitting through onSubmit keeps what the user sees.
 */
function submitWithoutReset(formAction: (formData: FormData) => void) {
  return (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  };
}

type DraftItem = ChecklistItem & { key: string };
type DraftGroup = { key: string; title: string; items: DraftItem[] };
type DraftAddon = { key: string; label: string };

type LightDeepTextFields = {
  hero_eyebrow: string;
  hero_title_lead: string;
  hero_title_accent: string;
  hero_intro: string;
  supplies_note: string;
  checklist_eyebrow: string;
  checklist_heading: string;
  standard_label: string;
  deep_label: string;
  addons_label: string;
  vehicle_eyebrow: string;
  vehicle_heading: string;
  vehicle_body: string;
  vehicle_button_label: string;
  cta_text: string;
  cta_button_label: string;
};

function lightDeepTextFields(settings: LightDeepPageSettings): LightDeepTextFields {
  return {
    hero_eyebrow: settings.hero.eyebrow,
    hero_title_lead: settings.hero.titleLead,
    hero_title_accent: settings.hero.titleAccent,
    hero_intro: settings.hero.intro,
    supplies_note: settings.suppliesNote,
    checklist_eyebrow: settings.checklist.eyebrow,
    checklist_heading: settings.checklist.heading,
    standard_label: settings.checklist.standardLabel,
    deep_label: settings.checklist.deepLabel,
    addons_label: settings.addons.label,
    vehicle_eyebrow: settings.vehicleNote.eyebrow,
    vehicle_heading: settings.vehicleNote.heading,
    vehicle_body: settings.vehicleNote.body,
    vehicle_button_label: settings.vehicleNote.buttonLabel,
    cta_text: settings.cta.text,
    cta_button_label: settings.cta.buttonLabel,
  };
}

function toDraftGroups(groups: ChecklistGroup[], prefix: string): DraftGroup[] {
  return groups.map((group, groupIndex) => ({
    key: `${prefix}-g${groupIndex}`,
    title: group.title,
    items: group.items.map((item, itemIndex) => ({
      ...item,
      key: `${prefix}-g${groupIndex}-i${itemIndex}`,
    })),
  }));
}

function toDraftAddons(items: string[], prefix: string): DraftAddon[] {
  return items.map((label, index) => ({ key: `${prefix}-a${index}`, label }));
}

function moveEntry<T>(list: T[], from: number, to: number): T[] {
  if (to < 0 || to >= list.length) return list;
  const next = [...list];
  const [entry] = next.splice(from, 1);
  next.splice(to, 0, entry);
  return next;
}

function CmsTextField({
  label,
  name,
  value,
  max,
  rows,
  required = true,
  onChange,
}: {
  label: string;
  name: keyof LightDeepTextFields;
  value: string;
  max: number;
  rows?: number;
  required?: boolean;
  onChange: (name: keyof LightDeepTextFields, value: string) => void;
}) {
  return (
    <label>
      {label}
      {rows ? (
        <textarea
          name={name}
          rows={rows}
          maxLength={max}
          required={required}
          value={value}
          onChange={(event) => onChange(name, event.target.value)}
        />
      ) : (
        <input
          name={name}
          maxLength={max}
          required={required}
          value={value}
          onChange={(event) => onChange(name, event.target.value)}
        />
      )}
    </label>
  );
}

function RowControls({
  label,
  canMoveUp,
  canMoveDown,
  canRemove,
  onMoveUp,
  onMoveDown,
  onRemove,
}: {
  label: string;
  canMoveUp: boolean;
  canMoveDown: boolean;
  canRemove: boolean;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onRemove: () => void;
}) {
  return (
    <span className="cms-row-controls">
      <button
        type="button"
        className="cms-icon-button"
        onClick={onMoveUp}
        disabled={!canMoveUp}
        aria-label={`Move ${label} up`}
        title="Move up"
      >
        ↑
      </button>
      <button
        type="button"
        className="cms-icon-button"
        onClick={onMoveDown}
        disabled={!canMoveDown}
        aria-label={`Move ${label} down`}
        title="Move down"
      >
        ↓
      </button>
      <button
        type="button"
        className="cms-icon-button cms-icon-button-danger"
        onClick={onRemove}
        disabled={!canRemove}
        aria-label={`Remove ${label}`}
        title="Remove"
      >
        ✕
      </button>
    </span>
  );
}

function LightDeepPageEditor({ settings }: { settings: LightDeepPageSettings }) {
  const [state, action, pending] = useActionState(saveLightDeepPage, emptyState);
  const [fields, setFields] = useState<LightDeepTextFields>(() =>
    lightDeepTextFields(settings),
  );
  const [vehicleEnabled, setVehicleEnabled] = useState(settings.vehicleNote.enabled);
  const [groups, setGroups] = useState<DraftGroup[]>(() =>
    toDraftGroups(settings.checklist.groups, "saved"),
  );
  const [addons, setAddons] = useState<DraftAddon[]>(() =>
    toDraftAddons(settings.addons.items, "saved"),
  );

  function setField(name: keyof LightDeepTextFields, value: string) {
    setFields((previous) => ({ ...previous, [name]: value }));
  }

  function updateGroup(groupIndex: number, patch: Partial<Pick<DraftGroup, "title">>) {
    setGroups((previous) =>
      previous.map((group, index) =>
        index === groupIndex ? { ...group, ...patch } : group,
      ),
    );
  }

  function updateItem(
    groupIndex: number,
    itemIndex: number,
    patch: Partial<ChecklistItem>,
  ) {
    setGroups((previous) =>
      previous.map((group, gIndex) =>
        gIndex === groupIndex
          ? {
              ...group,
              items: group.items.map((item, iIndex) =>
                iIndex === itemIndex ? { ...item, ...patch } : item,
              ),
            }
          : group,
      ),
    );
  }

  function addGroup() {
    setGroups((previous) => [
      ...previous,
      {
        key: crypto.randomUUID(),
        title: "",
        items: [{ key: crypto.randomUUID(), label: "", standard: true, deep: true }],
      },
    ]);
  }

  function removeGroup(groupIndex: number) {
    const group = groups[groupIndex];
    const name = group.title.trim() || "this group";
    if (!window.confirm(`Remove ${name} and its ${group.items.length} item(s)?`)) return;
    setGroups((previous) => previous.filter((_, index) => index !== groupIndex));
  }

  function addItem(groupIndex: number) {
    setGroups((previous) =>
      previous.map((group, index) =>
        index === groupIndex
          ? {
              ...group,
              items: [
                ...group.items,
                { key: crypto.randomUUID(), label: "", standard: true, deep: true },
              ],
            }
          : group,
      ),
    );
  }

  function removeItem(groupIndex: number, itemIndex: number) {
    setGroups((previous) =>
      previous.map((group, gIndex) =>
        gIndex === groupIndex
          ? { ...group, items: group.items.filter((_, iIndex) => iIndex !== itemIndex) }
          : group,
      ),
    );
  }

  function moveItem(groupIndex: number, itemIndex: number, delta: number) {
    setGroups((previous) =>
      previous.map((group, gIndex) =>
        gIndex === groupIndex
          ? { ...group, items: moveEntry(group.items, itemIndex, itemIndex + delta) }
          : group,
      ),
    );
  }

  function resetToDefaults() {
    if (
      !window.confirm(
        "Load the original approved content into this form? Nothing is changed on the website until you click Save.",
      )
    ) {
      return;
    }
    setFields(lightDeepTextFields(defaultLightDeepPageSettings));
    setVehicleEnabled(defaultLightDeepPageSettings.vehicleNote.enabled);
    setGroups(toDraftGroups(defaultLightDeepPageSettings.checklist.groups, "default"));
    setAddons(toDraftAddons(defaultLightDeepPageSettings.addons.items, "default"));
  }

  const checklistJson = JSON.stringify(
    groups.map((group) => ({
      title: group.title,
      items: group.items.map(({ label, standard, deep }) => ({ label, standard, deep })),
    })),
  );
  const addonsJson = JSON.stringify(addons.map((addon) => addon.label));

  return (
    <form className="cms-form cms-light-deep-form" onSubmit={submitWithoutReset(action)}>
      <p className="cms-help">
        Plain-text content for the public Standard and Deep Cleaning page. Do not
        add unapproved claims, prices, or HTML. Changes appear on the website
        after you save.
      </p>
      <input type="hidden" name="checklist_groups" value={checklistJson} />
      <input type="hidden" name="addon_items" value={addonsJson} />

      <fieldset className="cms-fieldset">
        <legend>Page heading</legend>
        <CmsTextField label="Small heading" name="hero_eyebrow" value={fields.hero_eyebrow} max={80} onChange={setField} />
        <div className="form-row">
          <CmsTextField label="Title (first line)" name="hero_title_lead" value={fields.hero_title_lead} max={80} onChange={setField} />
          <CmsTextField label="Title (highlighted line)" name="hero_title_accent" value={fields.hero_title_accent} max={80} onChange={setField} />
        </div>
        <CmsTextField label="Introduction" name="hero_intro" value={fields.hero_intro} max={600} rows={4} onChange={setField} />
      </fieldset>

      <fieldset className="cms-fieldset">
        <legend>Supplies note</legend>
        <CmsTextField label="Note shown above the checklist (leave empty to hide)" name="supplies_note" value={fields.supplies_note} max={300} rows={2} required={false} onChange={setField} />
      </fieldset>

      <fieldset className="cms-fieldset">
        <legend>Checklist table</legend>
        <CmsTextField label="Small heading" name="checklist_eyebrow" value={fields.checklist_eyebrow} max={80} onChange={setField} />
        <CmsTextField label="Heading" name="checklist_heading" value={fields.checklist_heading} max={120} onChange={setField} />
        <div className="form-row">
          <CmsTextField label="Standard column heading" name="standard_label" value={fields.standard_label} max={40} onChange={setField} />
          <CmsTextField label="Deep column heading" name="deep_label" value={fields.deep_label} max={40} onChange={setField} />
        </div>
        <p className="cms-help">
          Tick Standard and/or Deep for each item. An unticked box shows a dash on
          the website. Use the arrows to reorder and ✕ to remove.
        </p>
        {groups.map((group, groupIndex) => (
          <div className="cms-checklist-group" key={group.key}>
            <div className="cms-checklist-row cms-checklist-group-head">
              <label className="cms-checklist-grow">
                Group heading
                <input
                  value={group.title}
                  maxLength={120}
                  required
                  onChange={(event) => updateGroup(groupIndex, { title: event.target.value })}
                />
              </label>
              <RowControls
                label={`group ${group.title.trim() || groupIndex + 1}`}
                canMoveUp={groupIndex > 0}
                canMoveDown={groupIndex < groups.length - 1}
                canRemove={groups.length > 1}
                onMoveUp={() => setGroups((previous) => moveEntry(previous, groupIndex, groupIndex - 1))}
                onMoveDown={() => setGroups((previous) => moveEntry(previous, groupIndex, groupIndex + 1))}
                onRemove={() => removeGroup(groupIndex)}
              />
            </div>
            {group.items.map((item, itemIndex) => (
              <div className="cms-checklist-row" key={item.key}>
                <label className="cms-checklist-grow">
                  <span className="sr-only">Item name</span>
                  <input
                    value={item.label}
                    maxLength={120}
                    required
                    placeholder="Item name"
                    onChange={(event) =>
                      updateItem(groupIndex, itemIndex, { label: event.target.value })
                    }
                  />
                </label>
                <label className="cms-checkbox">
                  <input
                    type="checkbox"
                    checked={item.standard}
                    onChange={(event) =>
                      updateItem(groupIndex, itemIndex, { standard: event.target.checked })
                    }
                  />{" "}
                  Standard
                </label>
                <label className="cms-checkbox">
                  <input
                    type="checkbox"
                    checked={item.deep}
                    onChange={(event) =>
                      updateItem(groupIndex, itemIndex, { deep: event.target.checked })
                    }
                  />{" "}
                  Deep
                </label>
                <RowControls
                  label={`item ${item.label.trim() || itemIndex + 1}`}
                  canMoveUp={itemIndex > 0}
                  canMoveDown={itemIndex < group.items.length - 1}
                  canRemove={group.items.length > 1}
                  onMoveUp={() => moveItem(groupIndex, itemIndex, -1)}
                  onMoveDown={() => moveItem(groupIndex, itemIndex, 1)}
                  onRemove={() => removeItem(groupIndex, itemIndex)}
                />
              </div>
            ))}
            <button
              type="button"
              className="button button-small button-outline"
              onClick={() => addItem(groupIndex)}
              disabled={group.items.length >= LIGHT_DEEP_PAGE_LIMITS.maxItemsPerGroup}
            >
              Add item
            </button>
          </div>
        ))}
        <button
          type="button"
          className="button button-small button-outline"
          onClick={addGroup}
          disabled={groups.length >= LIGHT_DEEP_PAGE_LIMITS.maxGroups}
        >
          Add group
        </button>
      </fieldset>

      <fieldset className="cms-fieldset">
        <legend>Add-ons</legend>
        <CmsTextField label="Label" name="addons_label" value={fields.addons_label} max={120} onChange={setField} />
        <p className="cms-help">Remove every add-on to hide this row on the website.</p>
        {addons.map((addon, addonIndex) => (
          <div className="cms-checklist-row" key={addon.key}>
            <label className="cms-checklist-grow">
              <span className="sr-only">Add-on name</span>
              <input
                value={addon.label}
                maxLength={60}
                required
                placeholder="Add-on name"
                onChange={(event) =>
                  setAddons((previous) =>
                    previous.map((entry, index) =>
                      index === addonIndex ? { ...entry, label: event.target.value } : entry,
                    ),
                  )
                }
              />
            </label>
            <RowControls
              label={`add-on ${addon.label.trim() || addonIndex + 1}`}
              canMoveUp={addonIndex > 0}
              canMoveDown={addonIndex < addons.length - 1}
              canRemove
              onMoveUp={() => setAddons((previous) => moveEntry(previous, addonIndex, addonIndex - 1))}
              onMoveDown={() => setAddons((previous) => moveEntry(previous, addonIndex, addonIndex + 1))}
              onRemove={() =>
                setAddons((previous) => previous.filter((_, index) => index !== addonIndex))
              }
            />
          </div>
        ))}
        <button
          type="button"
          className="button button-small button-outline"
          onClick={() =>
            setAddons((previous) => [...previous, { key: crypto.randomUUID(), label: "" }])
          }
          disabled={addons.length >= LIGHT_DEEP_PAGE_LIMITS.maxAddons}
        >
          Add add-on
        </button>
      </fieldset>

      <fieldset className="cms-fieldset">
        <legend>Car detailing note</legend>
        <label className="cms-checkbox">
          <input
            type="checkbox"
            name="vehicle_enabled"
            checked={vehicleEnabled}
            onChange={(event) => setVehicleEnabled(event.target.checked)}
          />{" "}
          Show this note on the page
        </label>
        <CmsTextField label="Small heading" name="vehicle_eyebrow" value={fields.vehicle_eyebrow} max={80} onChange={setField} />
        <CmsTextField label="Heading" name="vehicle_heading" value={fields.vehicle_heading} max={160} onChange={setField} />
        <CmsTextField label="Text" name="vehicle_body" value={fields.vehicle_body} max={600} rows={3} onChange={setField} />
        <CmsTextField label="Button label (links to the Car Detailing page)" name="vehicle_button_label" value={fields.vehicle_button_label} max={60} onChange={setField} />
      </fieldset>

      <fieldset className="cms-fieldset">
        <legend>Estimate bar</legend>
        <CmsTextField label="Text" name="cta_text" value={fields.cta_text} max={200} onChange={setField} />
        <CmsTextField label="Button label (links to the estimate form)" name="cta_button_label" value={fields.cta_button_label} max={60} onChange={setField} />
      </fieldset>

      <Result state={state} />
      <div className="cms-light-deep-actions">
        <button className="button button-dark" disabled={pending}>
          {pending ? "Saving…" : "Save Standard & Deep page"}
        </button>
        <button
          type="button"
          className="button button-small button-outline"
          onClick={resetToDefaults}
          disabled={pending}
        >
          Load original content
        </button>
      </div>
    </form>
  );
}

type HomeCleaningOptionsFields = {
  eyebrow: string;
  heading_lead: string;
  heading_accent: string;
  intro: string;
  standard_label: string;
  standard_title: string;
  standard_body: string;
  standard_note: string;
  deep_label: string;
  deep_title: string;
  deep_body: string;
  deep_note: string;
  button_label: string;
};

function homeCleaningOptionsFields(
  settings: HomeCleaningOptionsSettings,
): HomeCleaningOptionsFields {
  return {
    eyebrow: settings.eyebrow,
    heading_lead: settings.headingLead,
    heading_accent: settings.headingAccent,
    intro: settings.intro,
    standard_label: settings.standard.label,
    standard_title: settings.standard.title,
    standard_body: settings.standard.body,
    standard_note: settings.standard.note,
    deep_label: settings.deep.label,
    deep_title: settings.deep.title,
    deep_body: settings.deep.body,
    deep_note: settings.deep.note,
    button_label: settings.buttonLabel,
  };
}

function HomeCleaningOptionsEditor({
  settings,
  saveAction,
  defaults,
  help,
  saveLabel,
}: {
  settings: HomeCleaningOptionsSettings;
  saveAction: (previous: ContentActionState, formData: FormData) => Promise<ContentActionState>;
  defaults: HomeCleaningOptionsSettings;
  help: string;
  saveLabel: string;
}) {
  const [state, action, pending] = useActionState(saveAction, emptyState);
  const [fields, setFields] = useState<HomeCleaningOptionsFields>(() =>
    homeCleaningOptionsFields(settings),
  );

  function setField(name: keyof HomeCleaningOptionsFields, value: string) {
    setFields((previous) => ({ ...previous, [name]: value }));
  }

  function resetToDefaults() {
    if (
      !window.confirm(
        "Load the original content into this form? Nothing changes on the website until you click Save.",
      )
    ) {
      return;
    }
    setFields(homeCleaningOptionsFields(defaults));
  }

  return (
    <form className="cms-form" onSubmit={submitWithoutReset(action)}>
      <p className="cms-help">{help}</p>
      <fieldset className="cms-fieldset">
        <legend>Section heading</legend>
        <label>Small heading<input name="eyebrow" required maxLength={80} value={fields.eyebrow} onChange={(event) => setField("eyebrow", event.target.value)} /></label>
        <div className="form-row">
          <label>Heading (first line)<input name="heading_lead" required maxLength={80} value={fields.heading_lead} onChange={(event) => setField("heading_lead", event.target.value)} /></label>
          <label>Heading (highlighted line)<input name="heading_accent" required maxLength={80} value={fields.heading_accent} onChange={(event) => setField("heading_accent", event.target.value)} /></label>
        </div>
        <label>Introduction<textarea name="intro" required rows={3} maxLength={500} value={fields.intro} onChange={(event) => setField("intro", event.target.value)} /></label>
      </fieldset>
      <fieldset className="cms-fieldset">
        <legend>Standard card</legend>
        <label>Card label<input name="standard_label" required maxLength={60} value={fields.standard_label} onChange={(event) => setField("standard_label", event.target.value)} /></label>
        <label>Card title<input name="standard_title" required maxLength={120} value={fields.standard_title} onChange={(event) => setField("standard_title", event.target.value)} /></label>
        <label>Card text<textarea name="standard_body" required rows={3} maxLength={400} value={fields.standard_body} onChange={(event) => setField("standard_body", event.target.value)} /></label>
        <label>Card note (bottom line)<input name="standard_note" required maxLength={200} value={fields.standard_note} onChange={(event) => setField("standard_note", event.target.value)} /></label>
      </fieldset>
      <fieldset className="cms-fieldset">
        <legend>Deep card</legend>
        <label>Card label<input name="deep_label" required maxLength={60} value={fields.deep_label} onChange={(event) => setField("deep_label", event.target.value)} /></label>
        <label>Card title<input name="deep_title" required maxLength={120} value={fields.deep_title} onChange={(event) => setField("deep_title", event.target.value)} /></label>
        <label>Card text<textarea name="deep_body" required rows={3} maxLength={400} value={fields.deep_body} onChange={(event) => setField("deep_body", event.target.value)} /></label>
        <label>Card note (bottom line)<input name="deep_note" required maxLength={200} value={fields.deep_note} onChange={(event) => setField("deep_note", event.target.value)} /></label>
      </fieldset>
      <fieldset className="cms-fieldset">
        <legend>Button</legend>
        <label>Button label (links to the Standard &amp; Deep page)<input name="button_label" required maxLength={40} value={fields.button_label} onChange={(event) => setField("button_label", event.target.value)} /></label>
      </fieldset>
      <Result state={state} />
      <div className="cms-light-deep-actions">
        <button className="button button-dark" disabled={pending}>{pending ? "Saving…" : saveLabel}</button>
        <button type="button" className="button button-small button-outline" onClick={resetToDefaults} disabled={pending}>Load original content</button>
      </div>
    </form>
  );
}

type HomeServiceAreaFields = {
  eyebrow: string;
  heading_lead: string;
  heading_accent: string;
  body: string;
  primary_area: string;
  zip_note: string;
};

function homeServiceAreaFields(settings: HomeServiceAreaSettings): HomeServiceAreaFields {
  return {
    eyebrow: settings.eyebrow,
    heading_lead: settings.headingLead,
    heading_accent: settings.headingAccent,
    body: settings.body,
    primary_area: settings.primaryArea,
    zip_note: settings.zipNote,
  };
}

function HomeServiceAreaEditor({ settings }: { settings: HomeServiceAreaSettings }) {
  const [state, action, pending] = useActionState(saveHomeServiceArea, emptyState);
  const [fields, setFields] = useState<HomeServiceAreaFields>(() =>
    homeServiceAreaFields(settings),
  );

  function setField(name: keyof HomeServiceAreaFields, value: string) {
    setFields((previous) => ({ ...previous, [name]: value }));
  }

  function resetToDefaults() {
    if (
      !window.confirm(
        "Load the original content into this form? Nothing changes on the website until you click Save.",
      )
    ) {
      return;
    }
    setFields(homeServiceAreaFields(defaultHomeServiceAreaSettings));
  }

  return (
    <form className="cms-form" onSubmit={submitWithoutReset(action)}>
      <p className="cms-help">
        Plain-text content for the homepage Service area section. The section
        number is set automatically. Other cities in the list come from the
        &quot;Service areas&quot; section below. Do not add unapproved claims or HTML.
      </p>
      <label>Small heading<input name="eyebrow" required maxLength={80} value={fields.eyebrow} onChange={(event) => setField("eyebrow", event.target.value)} /></label>
      <div className="form-row">
        <label>Heading (first line)<input name="heading_lead" required maxLength={80} value={fields.heading_lead} onChange={(event) => setField("heading_lead", event.target.value)} /></label>
        <label>Heading (highlighted line)<input name="heading_accent" required maxLength={80} value={fields.heading_accent} onChange={(event) => setField("heading_accent", event.target.value)} /></label>
      </div>
      <label>Paragraph<textarea name="body" required rows={4} maxLength={600} value={fields.body} onChange={(event) => setField("body", event.target.value)} /></label>
      <label>Main service area <span className="optional">(first item in the list; leave empty to hide)</span><input name="primary_area" maxLength={120} value={fields.primary_area} onChange={(event) => setField("primary_area", event.target.value)} /></label>
      <label>ZIP code note <span className="optional">(under the list; leave empty to hide)</span><input name="zip_note" maxLength={120} value={fields.zip_note} onChange={(event) => setField("zip_note", event.target.value)} /></label>
      <Result state={state} />
      <div className="cms-light-deep-actions">
        <button className="button button-dark" disabled={pending}>{pending ? "Saving…" : "Save Service area section"}</button>
        <button type="button" className="button button-small button-outline" onClick={resetToDefaults} disabled={pending}>Load original content</button>
      </div>
    </form>
  );
}

type CustomerFeedbackFields = {
  widget_id: string;
  home_heading_lead: string;
  home_heading_accent: string;
  home_button_label: string;
  page_eyebrow: string;
  page_title_lead: string;
  page_title_accent: string;
  page_intro: string;
};

function customerFeedbackFields(settings: CustomerFeedbackSettings): CustomerFeedbackFields {
  return {
    widget_id: settings.widgetId,
    home_heading_lead: settings.homeHeadingLead,
    home_heading_accent: settings.homeHeadingAccent,
    home_button_label: settings.homeButtonLabel,
    page_eyebrow: settings.pageEyebrow,
    page_title_lead: settings.pageTitleLead,
    page_title_accent: settings.pageTitleAccent,
    page_intro: settings.pageIntro,
  };
}

function CustomerFeedbackEditor({ settings }: { settings: CustomerFeedbackSettings }) {
  const [state, action, pending] = useActionState(saveCustomerFeedback, emptyState);
  const [fields, setFields] = useState<CustomerFeedbackFields>(() =>
    customerFeedbackFields(settings),
  );

  function setField(name: keyof CustomerFeedbackFields, value: string) {
    setFields((previous) => ({ ...previous, [name]: value }));
  }

  function resetToDefaults() {
    if (
      !window.confirm(
        "Load the original text into this form? The widget ID is kept. Nothing changes on the website until you click Save.",
      )
    ) {
      return;
    }
    setFields({
      ...customerFeedbackFields(defaultCustomerFeedbackSettings),
      widget_id: fields.widget_id,
    });
  }

  return (
    <form className="cms-form" onSubmit={submitWithoutReset(action)}>
      <p className="cms-help">
        Reviews come from a Featurable widget. Paste only the widget ID (from
        the Featurable dashboard, API tab), not the whole embed code. While the
        ID is empty, the homepage keeps its placeholder cards and the
        Customer Feedback page says reviews are coming soon.
      </p>
      <fieldset className="cms-fieldset">
        <legend>Reviews widget</legend>
        <label>Featurable widget ID <span className="optional">(leave empty to hide the widget)</span><input name="widget_id" maxLength={80} value={fields.widget_id} onChange={(event) => setField("widget_id", event.target.value)} /></label>
      </fieldset>
      <fieldset className="cms-fieldset">
        <legend>Homepage section</legend>
        <div className="form-row">
          <label>Heading (first line)<input name="home_heading_lead" required maxLength={80} value={fields.home_heading_lead} onChange={(event) => setField("home_heading_lead", event.target.value)} /></label>
          <label>Heading (highlighted line)<input name="home_heading_accent" required maxLength={80} value={fields.home_heading_accent} onChange={(event) => setField("home_heading_accent", event.target.value)} /></label>
        </div>
        <label>Button label (links to the Customer Feedback page)<input name="home_button_label" required maxLength={40} value={fields.home_button_label} onChange={(event) => setField("home_button_label", event.target.value)} /></label>
      </fieldset>
      <fieldset className="cms-fieldset">
        <legend>Customer Feedback page</legend>
        <label>Small heading<input name="page_eyebrow" required maxLength={80} value={fields.page_eyebrow} onChange={(event) => setField("page_eyebrow", event.target.value)} /></label>
        <div className="form-row">
          <label>Title (first line)<input name="page_title_lead" required maxLength={80} value={fields.page_title_lead} onChange={(event) => setField("page_title_lead", event.target.value)} /></label>
          <label>Title (highlighted line)<input name="page_title_accent" required maxLength={80} value={fields.page_title_accent} onChange={(event) => setField("page_title_accent", event.target.value)} /></label>
        </div>
        <label>Introduction<textarea name="page_intro" required rows={3} maxLength={400} value={fields.page_intro} onChange={(event) => setField("page_intro", event.target.value)} /></label>
      </fieldset>
      <Result state={state} />
      <div className="cms-light-deep-actions">
        <button className="button button-dark" disabled={pending}>{pending ? "Saving…" : "Save customer feedback"}</button>
        <button type="button" className="button button-small button-outline" onClick={resetToDefaults} disabled={pending}>Load original text</button>
      </div>
    </form>
  );
}

type ServiceHowItWorksFields = {
  eyebrow: string;
  heading_lead: string;
  heading_accent: string;
  send_title: string;
  send_body: string;
  discuss_title: string;
  discuss_body: string;
  contract_title: string;
  contract_body: string;
  confirm_title: string;
  confirm_body: string;
};

function serviceHowItWorksFields(settings: ServiceHowItWorksSettings): ServiceHowItWorksFields {
  return {
    eyebrow: settings.eyebrow,
    heading_lead: settings.headingLead,
    heading_accent: settings.headingAccent,
    send_title: settings.send.title,
    send_body: settings.send.body,
    discuss_title: settings.discuss.title,
    discuss_body: settings.discuss.body,
    contract_title: settings.contract.title,
    contract_body: settings.contract.body,
    confirm_title: settings.confirm.title,
    confirm_body: settings.confirm.body,
  };
}

function ServiceHowItWorksEditor({ settings }: { settings: ServiceHowItWorksSettings }) {
  const [state, action, pending] = useActionState(saveServiceHowItWorks, emptyState);
  const [fields, setFields] = useState<ServiceHowItWorksFields>(() =>
    serviceHowItWorksFields(settings),
  );
  const [contractServices, setContractServices] = useState<string[]>(settings.contractServices);
  // React resets a form after its action finishes, which would untick the
  // checkboxes. Re-mounting the group after each result shows the real state.
  const [seenState, setSeenState] = useState(state);
  const [syncKey, setSyncKey] = useState(0);
  if (seenState !== state) {
    setSeenState(state);
    setSyncKey((key) => key + 1);
  }

  function setField(name: keyof ServiceHowItWorksFields, value: string) {
    setFields((previous) => ({ ...previous, [name]: value }));
  }

  function toggleContractService(slug: string, checked: boolean) {
    setContractServices((previous) =>
      checked ? [...previous.filter((item) => item !== slug), slug] : previous.filter((item) => item !== slug),
    );
  }

  function resetToDefaults() {
    if (
      !window.confirm(
        "Load the original content into this form? Nothing changes on the website until you click Save.",
      )
    ) {
      return;
    }
    setFields(serviceHowItWorksFields(defaultServiceHowItWorksSettings));
    setContractServices(defaultServiceHowItWorksSettings.contractServices);
  }

  return (
    <form className="cms-form" onSubmit={submitWithoutReset(action)}>
      <p className="cms-help">
        One How it works section shared by the homepage and all seven service pages. The step
        numbers and arrows are set automatically. Do not add unapproved claims,
        prices, or HTML.
      </p>
      <fieldset className="cms-fieldset">
        <legend>Section heading</legend>
        <label>Small heading<input name="eyebrow" required maxLength={80} value={fields.eyebrow} onChange={(event) => setField("eyebrow", event.target.value)} /></label>
        <div className="form-row">
          <label>Heading (first line)<input name="heading_lead" required maxLength={80} value={fields.heading_lead} onChange={(event) => setField("heading_lead", event.target.value)} /></label>
          <label>Heading (highlighted line)<input name="heading_accent" required maxLength={80} value={fields.heading_accent} onChange={(event) => setField("heading_accent", event.target.value)} /></label>
        </div>
      </fieldset>
      <fieldset className="cms-fieldset">
        <legend>Step 1</legend>
        <label>Title<input name="send_title" required maxLength={60} value={fields.send_title} onChange={(event) => setField("send_title", event.target.value)} /></label>
        <label>Text<textarea name="send_body" required rows={3} maxLength={400} value={fields.send_body} onChange={(event) => setField("send_body", event.target.value)} /></label>
      </fieldset>
      <fieldset className="cms-fieldset">
        <legend>Step 2</legend>
        <label>Title<input name="discuss_title" required maxLength={60} value={fields.discuss_title} onChange={(event) => setField("discuss_title", event.target.value)} /></label>
        <label>Text<textarea name="discuss_body" required rows={3} maxLength={400} value={fields.discuss_body} onChange={(event) => setField("discuss_body", event.target.value)} /></label>
      </fieldset>
      <fieldset className="cms-fieldset" key={syncKey}>
        <legend>Optional step: contract signing</legend>
        <p className="cms-help">
          Shown as step 3, between the second step and the last step, only on the
          services ticked below. Every other service shows three steps.
        </p>
        <label>Title<input name="contract_title" required maxLength={60} value={fields.contract_title} onChange={(event) => setField("contract_title", event.target.value)} /></label>
        <label>Text<textarea name="contract_body" required rows={3} maxLength={400} value={fields.contract_body} onChange={(event) => setField("contract_body", event.target.value)} /></label>
        {SERVICE_PAGE_OPTIONS.map((option) => (
          <label className="cms-checkbox" key={option.slug}>
            <input
              type="checkbox"
              name={contractServiceFieldName(option.slug)}
              checked={contractServices.includes(option.slug)}
              onChange={(event) => toggleContractService(option.slug, event.target.checked)}
            />{" "}
            Show on {option.label}
          </label>
        ))}
      </fieldset>
      <fieldset className="cms-fieldset">
        <legend>Last step</legend>
        <label>Title<input name="confirm_title" required maxLength={60} value={fields.confirm_title} onChange={(event) => setField("confirm_title", event.target.value)} /></label>
        <label>Text<textarea name="confirm_body" required rows={3} maxLength={400} value={fields.confirm_body} onChange={(event) => setField("confirm_body", event.target.value)} /></label>
      </fieldset>
      <Result state={state} />
      <div className="cms-light-deep-actions">
        <button className="button button-dark" disabled={pending}>{pending ? "Saving…" : "Save How it works"}</button>
        <button type="button" className="button button-small button-outline" onClick={resetToDefaults} disabled={pending}>Load original content</button>
      </div>
    </form>
  );
}

type SatisfactionGuaranteeFields = {
  mark_text: string;
  eyebrow: string;
  heading: string;
  body: string;
};

function satisfactionGuaranteeFields(settings: SatisfactionGuaranteeSettings): SatisfactionGuaranteeFields {
  return {
    mark_text: settings.markText,
    eyebrow: settings.eyebrow,
    heading: settings.heading,
    body: settings.body,
  };
}

function SatisfactionGuaranteeEditor({ settings }: { settings: SatisfactionGuaranteeSettings }) {
  const [state, action, pending] = useActionState(saveSatisfactionGuarantee, emptyState);
  const [fields, setFields] = useState<SatisfactionGuaranteeFields>(() =>
    satisfactionGuaranteeFields(settings),
  );

  function setField(name: keyof SatisfactionGuaranteeFields, value: string) {
    setFields((previous) => ({ ...previous, [name]: value }));
  }

  function resetToDefaults() {
    if (
      !window.confirm(
        "Load the original content into this form? Nothing changes on the website until you click Save.",
      )
    ) {
      return;
    }
    setFields(satisfactionGuaranteeFields(defaultSatisfactionGuaranteeSettings));
  }

  return (
    <form className="cms-form" onSubmit={submitWithoutReset(action)}>
      <p className="cms-help">
        One guarantee band shared by the homepage and all seven service pages.
        Do not add unapproved claims or HTML.
      </p>
      <label>Seal text <span className="optional">(shown in the round seal, up to 6 characters)</span><input name="mark_text" required maxLength={6} value={fields.mark_text} onChange={(event) => setField("mark_text", event.target.value)} /></label>
      <label>Small heading<input name="eyebrow" required maxLength={80} value={fields.eyebrow} onChange={(event) => setField("eyebrow", event.target.value)} /></label>
      <label>Heading<input name="heading" required maxLength={120} value={fields.heading} onChange={(event) => setField("heading", event.target.value)} /></label>
      <label>Text<textarea name="body" required rows={4} maxLength={500} value={fields.body} onChange={(event) => setField("body", event.target.value)} /></label>
      <Result state={state} />
      <div className="cms-light-deep-actions">
        <button className="button button-dark" disabled={pending}>{pending ? "Saving…" : "Save guarantee"}</button>
        <button type="button" className="button button-small button-outline" onClick={resetToDefaults} disabled={pending}>Load original content</button>
      </div>
    </form>
  );
}

type CarDetailingLevelsFields = {
  eyebrow: string;
  heading_lead: string;
  heading_accent: string;
  intro: string;
  standard_label: string;
  standard_title: string;
  standard_heading: string;
  standard_body: string;
  deep_label: string;
  deep_title: string;
  deep_heading: string;
  deep_body: string;
  note: string;
};

function carDetailingLevelsFields(settings: CarDetailingLevelsSettings): CarDetailingLevelsFields {
  return {
    eyebrow: settings.eyebrow,
    heading_lead: settings.headingLead,
    heading_accent: settings.headingAccent,
    intro: settings.intro,
    standard_label: settings.standard.label,
    standard_title: settings.standard.title,
    standard_heading: settings.standard.heading,
    standard_body: settings.standard.body,
    deep_label: settings.deep.label,
    deep_title: settings.deep.title,
    deep_heading: settings.deep.heading,
    deep_body: settings.deep.body,
    note: settings.note,
  };
}

function CarDetailingLevelsEditor({ settings }: { settings: CarDetailingLevelsSettings }) {
  const [state, action, pending] = useActionState(saveCarDetailingLevels, emptyState);
  const [fields, setFields] = useState<CarDetailingLevelsFields>(() =>
    carDetailingLevelsFields(settings),
  );

  function setField(name: keyof CarDetailingLevelsFields, value: string) {
    setFields((previous) => ({ ...previous, [name]: value }));
  }

  function resetToDefaults() {
    if (
      !window.confirm(
        "Load the original content into this form? Nothing changes on the website until you click Save.",
      )
    ) {
      return;
    }
    setFields(carDetailingLevelsFields(defaultCarDetailingLevelsSettings));
  }

  return (
    <form className="cms-form" onSubmit={submitWithoutReset(action)}>
      <p className="cms-help">
        Plain-text content for the &quot;two levels&quot; section of the Car Detailing page.
        The card numbers (01, 02) are set automatically. Do not add unapproved
        claims, prices, or HTML.
      </p>
      <fieldset className="cms-fieldset">
        <legend>Section heading</legend>
        <label>Small heading<input name="eyebrow" required maxLength={80} value={fields.eyebrow} onChange={(event) => setField("eyebrow", event.target.value)} /></label>
        <div className="form-row">
          <label>Heading (first line)<input name="heading_lead" required maxLength={80} value={fields.heading_lead} onChange={(event) => setField("heading_lead", event.target.value)} /></label>
          <label>Heading (highlighted line)<input name="heading_accent" required maxLength={80} value={fields.heading_accent} onChange={(event) => setField("heading_accent", event.target.value)} /></label>
        </div>
        <label>Introduction<textarea name="intro" required rows={3} maxLength={500} value={fields.intro} onChange={(event) => setField("intro", event.target.value)} /></label>
      </fieldset>
      <fieldset className="cms-fieldset">
        <legend>Card 1 (Standard)</legend>
        <label>Small label (after the number)<input name="standard_label" required maxLength={60} value={fields.standard_label} onChange={(event) => setField("standard_label", event.target.value)} /></label>
        <label>Title<input name="standard_title" required maxLength={120} value={fields.standard_title} onChange={(event) => setField("standard_title", event.target.value)} /></label>
        <label>Subtitle<input name="standard_heading" required maxLength={120} value={fields.standard_heading} onChange={(event) => setField("standard_heading", event.target.value)} /></label>
        <label>Text<textarea name="standard_body" required rows={3} maxLength={400} value={fields.standard_body} onChange={(event) => setField("standard_body", event.target.value)} /></label>
      </fieldset>
      <fieldset className="cms-fieldset">
        <legend>Card 2 (Deep)</legend>
        <label>Small label (after the number)<input name="deep_label" required maxLength={60} value={fields.deep_label} onChange={(event) => setField("deep_label", event.target.value)} /></label>
        <label>Title<input name="deep_title" required maxLength={120} value={fields.deep_title} onChange={(event) => setField("deep_title", event.target.value)} /></label>
        <label>Subtitle<input name="deep_heading" required maxLength={120} value={fields.deep_heading} onChange={(event) => setField("deep_heading", event.target.value)} /></label>
        <label>Text<textarea name="deep_body" required rows={3} maxLength={400} value={fields.deep_body} onChange={(event) => setField("deep_body", event.target.value)} /></label>
      </fieldset>
      <fieldset className="cms-fieldset">
        <legend>Note under the cards</legend>
        <label>Note <span className="optional">(leave empty to hide)</span><textarea name="note" rows={2} maxLength={300} value={fields.note} onChange={(event) => setField("note", event.target.value)} /></label>
      </fieldset>
      <Result state={state} />
      <div className="cms-light-deep-actions">
        <button className="button button-dark" disabled={pending}>{pending ? "Saving…" : "Save Car Detailing levels"}</button>
        <button type="button" className="button button-small button-outline" onClick={resetToDefaults} disabled={pending}>Load original content</button>
      </div>
    </form>
  );
}

type ServicePageAreaFields = {
  eyebrow: string;
  heading_lead: string;
  heading_accent: string;
  body: string;
  button_label: string;
};

function servicePageAreaFields(settings: ServicePageAreaSettings): ServicePageAreaFields {
  return {
    eyebrow: settings.eyebrow,
    heading_lead: settings.headingLead,
    heading_accent: settings.headingAccent,
    body: settings.body,
    button_label: settings.buttonLabel,
  };
}

function ServicePageAreaEditor({ settings }: { settings: ServicePageAreaSettings }) {
  const [state, action, pending] = useActionState(saveServicePageArea, emptyState);
  const [fields, setFields] = useState<ServicePageAreaFields>(() =>
    servicePageAreaFields(settings),
  );

  function setField(name: keyof ServicePageAreaFields, value: string) {
    setFields((previous) => ({ ...previous, [name]: value }));
  }

  function resetToDefaults() {
    if (
      !window.confirm(
        "Load the original content into this form? Nothing changes on the website until you click Save.",
      )
    ) {
      return;
    }
    setFields(servicePageAreaFields(defaultServicePageAreaSettings));
  }

  return (
    <form className="cms-form" onSubmit={submitWithoutReset(action)}>
      <p className="cms-help">
        The text on the left of the Service area section, shared by all seven
        service pages. The list on the right is not edited here: the main area
        and the ZIP note come from Homepage → Service area section, and the
        other places come from the Service areas list below. Do not add
        unapproved claims or HTML.
      </p>
      <label>Small heading<input name="eyebrow" required maxLength={80} value={fields.eyebrow} onChange={(event) => setField("eyebrow", event.target.value)} /></label>
      <div className="form-row">
        <label>Heading (first line)<input name="heading_lead" required maxLength={80} value={fields.heading_lead} onChange={(event) => setField("heading_lead", event.target.value)} /></label>
        <label>Heading (highlighted line)<input name="heading_accent" required maxLength={80} value={fields.heading_accent} onChange={(event) => setField("heading_accent", event.target.value)} /></label>
      </div>
      <label>Paragraph<textarea name="body" required rows={4} maxLength={600} value={fields.body} onChange={(event) => setField("body", event.target.value)} /></label>
      <label>Button label (links to the Contact page)<input name="button_label" required maxLength={40} value={fields.button_label} onChange={(event) => setField("button_label", event.target.value)} /></label>
      <Result state={state} />
      <div className="cms-light-deep-actions">
        <button className="button button-dark" disabled={pending}>{pending ? "Saving…" : "Save Service area text"}</button>
        <button type="button" className="button button-small button-outline" onClick={resetToDefaults} disabled={pending}>Load original content</button>
      </div>
    </form>
  );
}

function AreaEditor({ area }: { area: AreaRow | null }) {
  const [state, action, pending] = useActionState(saveServiceArea, emptyState);
  const [deleteState, deleteAction, deletePending] = useActionState(deleteServiceArea, emptyState);
  return (
    <>
    <form
      className="cms-form cms-area-form"
      action={area ? undefined : action}
      onSubmit={area ? submitWithoutReset(action) : undefined}
    >
      <input type="hidden" name="id" value={area?.id ?? ""} />
      <div className="form-row">
        <label>City<input name="city" required maxLength={120} defaultValue={area?.city ?? ""} /></label>
        <label>State / region<input name="state" required maxLength={80} defaultValue={area?.state ?? ""} /></label>
      </div>
      <label>Postal codes <span className="optional">(comma-separated, optional)</span><input name="postal_codes" maxLength={2000} defaultValue={area?.postal_codes.join(", ") ?? ""} /></label>
      <label>Map link <span className="optional">(HTTPS only)</span><input type="url" name="map_url" defaultValue={area?.map_url ?? ""} /></label>
      <label className="cms-checkbox"><input type="checkbox" name="is_active" defaultChecked={area?.is_active ?? false} /> Publish this service area</label>
      <Result state={state} />
      <button className="button button-small button-outline" disabled={pending}>{pending ? "Saving…" : area ? "Save area" : "Add area"}</button>
    </form>
    {area && (
      <form action={deleteAction} onSubmit={(event) => {
        if (!window.confirm(`Delete the service area "${area.city}, ${area.state}" permanently? To keep it but hide it from the website, untick "Publish this service area" instead.`)) event.preventDefault();
      }}>
        <input type="hidden" name="id" value={area.id} />
        <button className="cms-delete-button" type="submit" disabled={deletePending}>{deletePending ? "Deleting…" : "Delete area"}</button>
        <Result state={deleteState} tone="delete" />
      </form>
    )}
    </>
  );
}

function FaqNodeEditor({
  node,
  nodes,
  options,
  isAdmin,
}: {
  node: FaqNodeRow;
  nodes: FaqNodeRow[];
  options: FaqOptionRow[];
  isAdmin: boolean;
}) {
  const [nodeState, nodeAction, nodePending] = useActionState(saveFaqNode, emptyState);
  return (
    <article className="cms-faq-node">
      <form className="cms-form" onSubmit={submitWithoutReset(nodeAction)}>
        <input type="hidden" name="id" value={node.id} />
        <div className="form-row">
          <label>Node slug<input name="slug" required maxLength={100} defaultValue={node.slug} /></label>
          <label>Sort order<input type="number" name="sort_order" min={0} max={10000} defaultValue={node.sort_order} /></label>
        </div>
        <label>Visitor question<textarea name="prompt" required rows={2} maxLength={300} defaultValue={node.prompt} /></label>
        <div className="form-row">
          <label>Status<select name="status" defaultValue={node.status}><option value="draft">Draft</option><option value="published">Published</option><option value="archived">Archived</option></select></label>
          <label className="cms-checkbox"><input type="checkbox" name="is_root" defaultChecked={node.is_root} /> This is the FAQ start question</label>
        </div>
        <Result state={nodeState} />
        <button className="button button-small button-outline" disabled={nodePending}>{nodePending ? "Saving…" : "Save question"}</button>
      </form>
      <div className="cms-options">
        <h4>Choices and answers</h4>
        {options.map((option) => (
          <FaqOptionEditor key={option.id} option={option} nodeId={node.id} nodes={nodes} isAdmin={isAdmin} />
        ))}
        <FaqOptionEditor nodeId={node.id} nodes={nodes} isAdmin={isAdmin} />
      </div>
    </article>
  );
}

function FaqOptionEditor({
  option,
  nodeId,
  nodes,
  isAdmin,
}: {
  option?: FaqOptionRow;
  nodeId: string;
  nodes: FaqNodeRow[];
  isAdmin: boolean;
}) {
  const [state, action, pending] = useActionState(saveFaqOption, emptyState);
  const [deleteState, deleteAction, deletePending] = useActionState(
    deleteFaqOption,
    emptyState,
  );
  const destination = option?.next_node_id
    ? `node:${option.next_node_id}`
    : option?.action ?? "quote";
  return (
    <div className="cms-faq-option">
      <form
        className="cms-form"
        action={option ? undefined : action}
        onSubmit={option ? submitWithoutReset(action) : undefined}
      >
        <input type="hidden" name="id" value={option?.id ?? ""} />
        <input type="hidden" name="node_id" value={nodeId} />
        <label>Button label<input name="label" required maxLength={160} defaultValue={option?.label ?? ""} /></label>
        <label>Predefined answer<textarea name="answer" required rows={3} maxLength={4000} defaultValue={option?.answer ?? ""} /></label>
        <div className="form-row">
          <label>After this answer<select name="destination" defaultValue={destination}>
            <optgroup label="Go to another question">{nodes.filter((node) => node.id !== nodeId).map((node) => <option key={node.id} value={`node:${node.id}`}>{node.prompt}</option>)}</optgroup>
            <optgroup label="Finish or open a page"><option value="quote">Go to estimate request</option><option value="contact">Open contact page</option><option value="end">End conversation</option></optgroup>
          </select></label>
          <label>Sort order<input type="number" name="sort_order" min={0} max={10000} defaultValue={option?.sort_order ?? 0} /></label>
        </div>
        <Result state={state} />
        <button className="button button-small button-outline" disabled={pending}>{pending ? "Saving…" : option ? "Save choice" : "Add choice"}</button>
      </form>
      {option && isAdmin && (
        <form action={deleteAction} onSubmit={(event) => {
          if (!window.confirm("Delete this FAQ choice?")) event.preventDefault();
        }}>
          <input type="hidden" name="id" value={option.id} />
          <button className="cms-delete-button" type="submit" disabled={deletePending}>
            {deletePending ? "Deleting…" : "Delete choice"}
          </button>
          <Result state={deleteState} tone="delete" />
        </form>
      )}
    </div>
  );
}

export function ServiceForm({
  service,
  isAdmin,
}: {
  service: ServiceRow | null;
  isAdmin: boolean;
}) {
  return (
    <div className="cms-editor">
      <ServiceEditor service={service} isAdmin={isAdmin} />
      {service && <ServiceImageForm service={service} />}
    </div>
  );
}

export function ContactSettingsForm(props: {
  email: string;
  phone: string;
  alternatePhone: string;
  businessHours: string;
}) {
  return <ContactForm {...props} />;
}

export function HomeCopySettingsForm(props: {
  eyebrow: string;
  headline: string;
  introduction: string;
  galleryEnabled: boolean;
  beforeAfterEnabled: boolean;
}) {
  return <HomeCopyForm {...props} />;
}

export function HomepageHeroImageSettingsForm({
  hero,
  imageUrl,
}: {
  hero: HomepageHeroSettings;
  imageUrl: string;
}) {
  return (
    <HomepageSingleImageForm
      imagePath={hero.imagePath}
      imageAlt={hero.imageAlt}
      isProjectPhoto={hero.isProjectPhoto}
      imageUrl={imageUrl}
      saveAction={saveHomepageHeroImage}
      restoreAction={restoreDefaultHomepageHeroImage}
      fileLabel="Hero image"
      submitLabel="Upload hero image"
      restoreLabel="Restore licensed stock image"
      restoreConfirm="Restore the licensed stock hero image and remove the current CMS image?"
    />
  );
}

export function HomeAboutCopySettingsForm(props: {
  eyebrow: string;
  headline: string;
  body: string;
}) {
  return <HomeAboutCopyForm {...props} />;
}

export function HomepageAboutImageSettingsForm({
  about,
  imageUrl,
}: {
  about: HomepageAboutSettings;
  imageUrl: string;
}) {
  return (
    <HomepageSingleImageForm
      imagePath={about.imagePath}
      imageAlt={about.imageAlt}
      isProjectPhoto={about.isProjectPhoto}
      imageUrl={imageUrl}
      saveAction={saveHomepageAboutImage}
      restoreAction={restoreDefaultHomepageAboutImage}
      fileLabel="About section image"
      submitLabel="Upload about image"
      restoreLabel="Restore illustrative stock image"
      restoreConfirm="Restore the illustrative stock About image and remove the current CMS image?"
    />
  );
}

export function HomeServiceAreaForm({ settings }: { settings: HomeServiceAreaSettings }) {
  return <HomeServiceAreaEditor settings={settings} />;
}

export function HomeCleaningOptionsForm({ settings }: { settings: HomeCleaningOptionsSettings }) {
  return (
    <HomeCleaningOptionsEditor
      settings={settings}
      saveAction={saveHomeCleaningOptions}
      defaults={defaultHomeCleaningOptionsSettings}
      saveLabel="Save Standard & Deep section"
      help="Plain-text content for the homepage Standard & Deep Cleaning section. This text covers both residential cleaning and car detailing. The section number and the button link are set automatically. Do not add unapproved claims, prices, or HTML."
    />
  );
}

export function ServicePageAreaForm({ settings }: { settings: ServicePageAreaSettings }) {
  return <ServicePageAreaEditor settings={settings} />;
}

export function CarDetailingLevelsForm({ settings }: { settings: CarDetailingLevelsSettings }) {
  return <CarDetailingLevelsEditor settings={settings} />;
}

export function ResidentialCleaningOptionsForm({ settings }: { settings: HomeCleaningOptionsSettings }) {
  return (
    <HomeCleaningOptionsEditor
      settings={settings}
      saveAction={saveResidentialCleaningOptions}
      defaults={defaultResidentialCleaningOptionsSettings}
      saveLabel="Save Residential section"
      help="Plain-text content for the Standard & Deep Cleaning section on the Residential Deep Cleaning page only. Talk about home cleaning only; the homepage text is separate. The button link is set automatically. Do not add unapproved claims, prices, or HTML."
    />
  );
}

export function CustomerFeedbackForm({ settings }: { settings: CustomerFeedbackSettings }) {
  return <CustomerFeedbackEditor settings={settings} />;
}

export function SatisfactionGuaranteeForm({ settings }: { settings: SatisfactionGuaranteeSettings }) {
  return <SatisfactionGuaranteeEditor settings={settings} />;
}

export function ServiceHowItWorksForm({ settings }: { settings: ServiceHowItWorksSettings }) {
  return <ServiceHowItWorksEditor settings={settings} />;
}

export function LightDeepPageForm({ settings }: { settings: LightDeepPageSettings }) {
  return <LightDeepPageEditor settings={settings} />;
}

export function ServiceAreaForm({ area }: { area: AreaRow | null }) {
  return <AreaEditor area={area} />;
}

export function HomepageGalleryImageForm(props: {
  image: GalleryImageRow | null;
  imageUrl?: string;
}) {
  return <GalleryImageForm {...props} />;
}

export function HomepageBeforeAfterPairForm(props: {
  pair: BeforeAfterPairRow | null;
  beforeImageUrl?: string;
  afterImageUrl?: string;
}) {
  return <BeforeAfterPairForm {...props} />;
}

export function FaqNodeForm(props: {
  node: FaqNodeRow;
  nodes: FaqNodeRow[];
  options: FaqOptionRow[];
  isAdmin: boolean;
}) {
  return <FaqNodeEditor {...props} />;
}

export function NewFaqNodeForm() {
  const [state, action, pending] = useActionState(saveFaqNode, emptyState);
  return (
    <form className="cms-form cms-new-faq" action={action}>
      <input type="hidden" name="id" value="" />
      <input type="hidden" name="status" value="draft" />
      <input type="hidden" name="sort_order" value="0" />
      <label>Question slug<input name="slug" required maxLength={100} placeholder="service-options" /></label>
      <label>Question prompt<textarea name="prompt" required rows={2} maxLength={300} /></label>
      <label className="cms-checkbox"><input type="checkbox" name="is_root" /> Make this the root question</label>
      <Result state={state} />
      <button className="button button-small button-outline" disabled={pending}>{pending ? "Adding…" : "Add draft question"}</button>
    </form>
  );
}

const aboutPageCopyActions = {
  main: saveAboutPageMainCopy,
  second: saveAboutPageSecondCopy,
} as const;

function AboutPageCopyEditor({
  section,
  values,
}: {
  section: AboutPageSectionKey;
  values: AboutPageSection;
}) {
  const [state, action, pending] = useActionState(aboutPageCopyActions[section], emptyState);
  return (
    <form className="cms-form" onSubmit={submitWithoutReset(action)}>
      <p className="cms-help">
        Plain text for this block of the About page. Separate paragraphs with a
        blank line. The highlighted heading line is optional. Do not add
        unapproved claims, prices, or HTML.
      </p>
      <label>Small heading<input name="eyebrow" required maxLength={120} defaultValue={values.eyebrow} /></label>
      <label>Heading (first line)<input name="heading_lead" required maxLength={120} defaultValue={values.headingLead} /></label>
      <label>Heading (highlighted line, optional)<input name="heading_accent" maxLength={120} defaultValue={values.headingAccent} /></label>
      <label>Text<textarea name="body" required rows={10} maxLength={4000} defaultValue={values.body} /></label>
      <Result state={state} />
      <button className="button button-dark" disabled={pending}>{pending ? "Saving…" : "Save text"}</button>
    </form>
  );
}

export function AboutPageCopyForm(props: {
  section: AboutPageSectionKey;
  values: AboutPageSection;
}) {
  return <AboutPageCopyEditor {...props} />;
}

export function AboutPageImageForm({
  section,
  values,
  imageUrl,
}: {
  section: AboutPageSectionKey;
  values: AboutPageSection;
  imageUrl: string;
}) {
  return (
    <HomepageSingleImageForm
      imagePath={values.imagePath}
      imageAlt={values.imageAlt}
      isProjectPhoto={values.isProjectPhoto}
      imageUrl={imageUrl}
      saveAction={section === "main" ? saveAboutPageMainImage : saveAboutPageSecondImage}
      restoreAction={
        section === "main" ? restoreAboutPageMainImage : restoreAboutPageSecondImage
      }
      fileLabel={section === "main" ? "Main block image" : "Second block image"}
      submitLabel="Upload image"
      restoreLabel="Restore illustrative stock image"
      restoreConfirm="Restore the illustrative stock image and remove the current CMS image?"
    />
  );
}

export function ServiceRequestPageForm({
  slug,
  values,
}: {
  slug: ServiceRequestPageSlug;
  values: ServiceRequestPageSettings;
}) {
  const [state, action, pending] = useActionState(saveServiceRequestPage, emptyState);
  const { hero, details } = values;
  return (
    <form className="cms-form" onSubmit={submitWithoutReset(action)}>
      <input type="hidden" name="slug" value={slug} />
      <p className="cms-help">
        Plain text only. Do not add unapproved claims, prices, or HTML. The
        sections shared by every service page (How it works, guarantee, Service
        area, contact strip) are edited in their own cards.
      </p>
      <p className="cms-help"><strong>Top of the page</strong></p>
      <label>Small heading<input name="hero_eyebrow" required maxLength={80} defaultValue={hero.eyebrow} /></label>
      <label>Heading (first line)<input name="hero_heading_lead" required maxLength={80} defaultValue={hero.headingLead} /></label>
      <label>Heading (highlighted line, optional)<input name="hero_heading_accent" maxLength={80} defaultValue={hero.headingAccent} /></label>
      <label>Line under the heading (optional)<input name="hero_heading_small" maxLength={80} defaultValue={hero.headingSmall} /></label>
      <label>Introduction<textarea name="hero_intro" required rows={4} maxLength={500} defaultValue={hero.intro} /></label>
      <label>Button label<input name="hero_button_label" required maxLength={40} defaultValue={hero.buttonLabel} /></label>
      <p className="cms-help"><strong>Details section</strong></p>
      <label>Small heading<input name="details_eyebrow" required maxLength={80} defaultValue={details.eyebrow} /></label>
      <label>Heading (first line)<input name="details_heading_lead" required maxLength={80} defaultValue={details.headingLead} /></label>
      <label>Heading (highlighted line, optional)<input name="details_heading_accent" maxLength={80} defaultValue={details.headingAccent} /></label>
      <label>Introduction<textarea name="details_intro" required rows={3} maxLength={500} defaultValue={details.intro} /></label>
      <label>Details (one per line, 1 to 8)<textarea name="details_items" required rows={6} defaultValue={details.items.join("\n")} /></label>
      <label>Note under the details (optional)<textarea name="details_note" rows={3} maxLength={500} defaultValue={details.note} /></label>
      <Result state={state} />
      <button className="button button-dark" disabled={pending}>{pending ? "Saving…" : "Save page text"}</button>
    </form>
  );
}

export function ServiceRequestImageForm({
  slug,
  values,
  imageUrl,
}: {
  slug: ServiceHeroImageSlug;
  values: ServiceRequestImageSettings;
  imageUrl: string;
}) {
  return (
    <HomepageSingleImageForm
      imagePath={values.imagePath}
      imageAlt={values.imageAlt}
      isProjectPhoto={values.isProjectPhoto}
      imageUrl={imageUrl}
      saveAction={saveServiceRequestImage}
      restoreAction={restoreServiceRequestImage}
      hiddenFields={{ slug }}
      fileLabel="Page background image"
      submitLabel="Upload image"
      restoreLabel="Restore illustrative stock image"
      restoreConfirm="Restore the illustrative stock image and remove the current CMS image?"
    />
  );
}

export function MoveInMoveOutPageForm({ values }: { values: MoveInMoveOutPageSettings }) {
  const [state, action, pending] = useActionState(saveMoveInMoveOutPage, emptyState);
  const { hero, options, reasons, about } = values;
  return (
    <form className="cms-form" onSubmit={submitWithoutReset(action)}>
      <p className="cms-help">
        Plain text only. Do not add unapproved claims, prices, or HTML. The
        sections shared by every service page (guarantee, How it works, Service
        area, contact strip) are edited in their own cards. The estimate form
        is fixed.
      </p>
      <p className="cms-help"><strong>Top of the page</strong></p>
      <label>Small heading<input name="hero_eyebrow" required maxLength={80} defaultValue={hero.eyebrow} /></label>
      <label>Heading (first line)<input name="hero_heading_lead" required maxLength={80} defaultValue={hero.headingLead} /></label>
      <label>Heading (highlighted line, optional)<input name="hero_heading_accent" maxLength={80} defaultValue={hero.headingAccent} /></label>
      <label>Line under the heading (optional)<input name="hero_heading_small" maxLength={80} defaultValue={hero.headingSmall} /></label>
      <label>Introduction<textarea name="hero_intro" required rows={4} maxLength={500} defaultValue={hero.intro} /></label>
      <label>Button label<input name="hero_button_label" required maxLength={40} defaultValue={hero.buttonLabel} /></label>

      <p className="cms-help"><strong>Move-out / move-in section</strong></p>
      <label>Small heading<input name="options_eyebrow" required maxLength={80} defaultValue={options.eyebrow} /></label>
      <label>Heading (first line)<input name="options_heading_lead" required maxLength={80} defaultValue={options.headingLead} /></label>
      <label>Heading (highlighted line, optional)<input name="options_heading_accent" maxLength={80} defaultValue={options.headingAccent} /></label>
      <label>Introduction<textarea name="options_intro" required rows={3} maxLength={500} defaultValue={options.intro} /></label>
      {options.cards.map((card, index) => (
        <fieldset className="cms-fieldset" key={index}>
          <legend>Card {index + 1} ({index === 0 ? "move-out" : "move-in"})</legend>
          <label>Label (the number is added automatically)<input name={`option_${index + 1}_label`} required maxLength={40} defaultValue={card.label} /></label>
          <label>Title<input name={`option_${index + 1}_title`} required maxLength={100} defaultValue={card.title} /></label>
          <label>Text<textarea name={`option_${index + 1}_body`} required rows={4} maxLength={400} defaultValue={card.body} /></label>
          <label>Link label<input name={`option_${index + 1}_link_label`} required maxLength={60} defaultValue={card.linkLabel} /></label>
        </fieldset>
      ))}

      <p className="cms-help"><strong>&quot;Make space&quot; section (3 cards)</strong></p>
      <label>Small heading<input name="reasons_eyebrow" required maxLength={80} defaultValue={reasons.eyebrow} /></label>
      <label>Heading (first line)<input name="reasons_heading_lead" required maxLength={80} defaultValue={reasons.headingLead} /></label>
      <label>Heading (highlighted line, optional)<input name="reasons_heading_accent" maxLength={80} defaultValue={reasons.headingAccent} /></label>
      <label>Introduction<textarea name="reasons_intro" required rows={3} maxLength={500} defaultValue={reasons.intro} /></label>
      {reasons.cards.map((card, index) => (
        <fieldset className="cms-fieldset" key={index}>
          <legend>Card {index + 1}</legend>
          <label>Title<input name={`reason_${index + 1}_title`} required maxLength={100} defaultValue={card.title} /></label>
          <label>Text<textarea name={`reason_${index + 1}_body`} required rows={4} maxLength={400} defaultValue={card.body} /></label>
        </fieldset>
      ))}

      <p className="cms-help"><strong>About this service</strong></p>
      <label>Small heading<input name="about_eyebrow" required maxLength={80} defaultValue={about.eyebrow} /></label>
      <label>Heading (first line)<input name="about_heading_lead" required maxLength={80} defaultValue={about.headingLead} /></label>
      <label>Heading (highlighted line, optional)<input name="about_heading_accent" maxLength={80} defaultValue={about.headingAccent} /></label>
      <label>Text (blank line = new paragraph)<textarea name="about_body" required rows={8} maxLength={2000} defaultValue={about.body} /></label>
      <label>Button label<input name="about_button_label" required maxLength={40} defaultValue={about.buttonLabel} /></label>
      <Result state={state} />
      <button className="button button-dark" disabled={pending}>{pending ? "Saving…" : "Save page text"}</button>
    </form>
  );
}

export function CommercialPageForm({ values }: { values: CommercialPageSettings }) {
  const [state, action, pending] = useActionState(saveCommercialPage, emptyState);
  const { hero, facilities, scope } = values;
  return (
    <form className="cms-form" onSubmit={submitWithoutReset(action)}>
      <p className="cms-help">
        Plain text only. Do not add unapproved claims, prices, or HTML. The
        sections shared by every service page (guarantee, How it works, Service
        area, contact strip) are edited in their own cards. The estimate form
        is fixed.
      </p>
      <p className="cms-help"><strong>Top of the page</strong></p>
      <label>Small heading<input name="hero_eyebrow" required maxLength={80} defaultValue={hero.eyebrow} /></label>
      <label>Heading (first line)<input name="hero_heading_lead" required maxLength={80} defaultValue={hero.headingLead} /></label>
      <label>Heading (highlighted line, optional)<input name="hero_heading_accent" maxLength={80} defaultValue={hero.headingAccent} /></label>
      <label>Line under the heading (optional)<input name="hero_heading_small" maxLength={80} defaultValue={hero.headingSmall} /></label>
      <label>Introduction<textarea name="hero_intro" required rows={4} maxLength={500} defaultValue={hero.intro} /></label>
      <label>Button label<input name="hero_button_label" required maxLength={40} defaultValue={hero.buttonLabel} /></label>

      <p className="cms-help"><strong>Facility types section</strong></p>
      <label>Small heading<input name="facilities_eyebrow" required maxLength={80} defaultValue={facilities.eyebrow} /></label>
      <label>Heading (first line)<input name="facilities_heading_lead" required maxLength={80} defaultValue={facilities.headingLead} /></label>
      <label>Heading (highlighted line, optional)<input name="facilities_heading_accent" maxLength={80} defaultValue={facilities.headingAccent} /></label>
      <label>Introduction<textarea name="facilities_intro" required rows={3} maxLength={500} defaultValue={facilities.intro} /></label>
      <label>Facility types (one per line, 1 to 12)<textarea name="facilities_items" required rows={7} defaultValue={facilities.items.join("\n")} /></label>

      <p className="cms-help"><strong>Cleaning checklist section (4 cards)</strong></p>
      <label>Small heading<input name="scope_eyebrow" required maxLength={80} defaultValue={scope.eyebrow} /></label>
      <label>Heading (first line)<input name="scope_heading_lead" required maxLength={80} defaultValue={scope.headingLead} /></label>
      <label>Heading (highlighted line, optional)<input name="scope_heading_accent" maxLength={80} defaultValue={scope.headingAccent} /></label>
      <label>Introduction<textarea name="scope_intro" required rows={3} maxLength={500} defaultValue={scope.intro} /></label>
      {scope.cards.map((card, index) => (
        <fieldset className="cms-fieldset" key={index}>
          <legend>Card {index + 1}</legend>
          <label>Title<input name={`area_${index + 1}_title`} required maxLength={100} defaultValue={card.title} /></label>
          <label>Checklist (one line per task, 1 to 10)<textarea name={`area_${index + 1}_tasks`} required rows={6} defaultValue={card.tasks.join("\n")} /></label>
        </fieldset>
      ))}
      <Result state={state} />
      <button className="button button-dark" disabled={pending}>{pending ? "Saving…" : "Save page text"}</button>
    </form>
  );
}

export function ResidentialPageForm({ values }: { values: ResidentialPageSettings }) {
  const [state, action, pending] = useActionState(saveResidentialPage, emptyState);
  const { hero, apartments } = values;
  return (
    <form className="cms-form" onSubmit={submitWithoutReset(action)}>
      <p className="cms-help">
        Plain text only. Do not add unapproved claims, prices, or HTML. The
        Standard &amp; Deep section is edited in its own card (Residential:
        Standard &amp; Deep), and the sections shared by every service page in
        theirs. The estimate form is fixed.
      </p>
      <p className="cms-help"><strong>Top of the page</strong></p>
      <label>Small heading<input name="hero_eyebrow" required maxLength={80} defaultValue={hero.eyebrow} /></label>
      <label>Heading (first line)<input name="hero_heading_lead" required maxLength={80} defaultValue={hero.headingLead} /></label>
      <label>Heading (second line, optional)<input name="hero_heading_accent" maxLength={80} defaultValue={hero.headingAccent} /></label>
      <label>Introduction<textarea name="hero_intro" required rows={7} maxLength={800} defaultValue={hero.intro} /></label>
      <label>Main button label<input name="hero_primary_button_label" required maxLength={40} defaultValue={hero.primaryButtonLabel} /></label>
      <label>Second button label<input name="hero_secondary_button_label" required maxLength={40} defaultValue={hero.secondaryButtonLabel} /></label>

      <p className="cms-help"><strong>Apartment cleaning section (3 cards)</strong></p>
      <label>Small heading<input name="apartments_eyebrow" required maxLength={80} defaultValue={apartments.eyebrow} /></label>
      <label>Heading (first line)<input name="apartments_heading_lead" required maxLength={80} defaultValue={apartments.headingLead} /></label>
      <label>Heading (second line, optional)<input name="apartments_heading_accent" maxLength={80} defaultValue={apartments.headingAccent} /></label>
      <label>Introduction<textarea name="apartments_intro" required rows={3} maxLength={500} defaultValue={apartments.intro} /></label>
      <label>Card link label (same on every card)<input name="apartments_link_label" required maxLength={40} defaultValue={apartments.linkLabel} /></label>
      {apartments.cards.map((card, index) => (
        <fieldset className="cms-fieldset" key={index}>
          <legend>Card {index + 1}</legend>
          <label>Title<input name={`apartment_${index + 1}_title`} required maxLength={100} defaultValue={card.title} /></label>
          <label>Text<textarea name={`apartment_${index + 1}_description`} required rows={5} maxLength={500} defaultValue={card.description} /></label>
        </fieldset>
      ))}
      <Result state={state} />
      <button className="button button-dark" disabled={pending}>{pending ? "Saving…" : "Save page text"}</button>
    </form>
  );
}

export function CarDetailingPageForm({ values }: { values: CarDetailingPageSettings }) {
  const [state, action, pending] = useActionState(saveCarDetailingPage, emptyState);
  const { hero } = values;
  return (
    <form className="cms-form" onSubmit={submitWithoutReset(action)}>
      <p className="cms-help">
        Plain text only. The two-level cards are edited in their own card (Car
        Detailing: levels). The estimate form is fixed.
      </p>
      <p className="cms-help"><strong>Top of the page</strong></p>
      <label>Small heading<input name="hero_eyebrow" required maxLength={80} defaultValue={hero.eyebrow} /></label>
      <label>Heading (first line)<input name="hero_heading_lead" required maxLength={80} defaultValue={hero.headingLead} /></label>
      <label>Heading (highlighted line, optional)<input name="hero_heading_accent" maxLength={80} defaultValue={hero.headingAccent} /></label>
      <label>Line under the heading (optional)<input name="hero_heading_small" maxLength={80} defaultValue={hero.headingSmall} /></label>
      <label>Introduction<textarea name="hero_intro" required rows={4} maxLength={500} defaultValue={hero.intro} /></label>
      <label>Button label<input name="hero_button_label" required maxLength={40} defaultValue={hero.buttonLabel} /></label>
      <Result state={state} />
      <button className="button button-dark" disabled={pending}>{pending ? "Saving…" : "Save page text"}</button>
    </form>
  );
}

export function ServiceAboutForm({
  slug,
  values,
}: {
  slug: ServiceAboutSlug;
  values: ServiceAboutSettings;
}) {
  const [state, action, pending] = useActionState(saveServiceAbout, emptyState);
  return (
    <form className="cms-form" onSubmit={submitWithoutReset(action)}>
      <input type="hidden" name="slug" value={slug} />
      <p className="cms-help">
        Plain text only. Separate paragraphs with a blank line. The button
        scrolls to the estimate form.
      </p>
      <label>Small heading<input name="eyebrow" required maxLength={80} defaultValue={values.eyebrow} /></label>
      <label>Heading (first line)<input name="heading_lead" required maxLength={80} defaultValue={values.headingLead} /></label>
      <label>Heading (highlighted line, optional)<input name="heading_accent" maxLength={80} defaultValue={values.headingAccent} /></label>
      <label>Text<textarea name="body" required rows={8} maxLength={1500} defaultValue={values.body} /></label>
      <label>Button label<input name="button_label" required maxLength={40} defaultValue={values.buttonLabel} /></label>
      <Result state={state} />
      <button className="button button-dark" disabled={pending}>{pending ? "Saving…" : "Save text"}</button>
    </form>
  );
}


export function CarDetailingChecklistForm({
  settings,
}: {
  settings: CarDetailingChecklistSettings;
}) {
  const [state, action, pending] = useActionState(saveCarDetailingChecklist, emptyState);
  const [enabled, setEnabled] = useState(settings.enabled);
  const [groups, setGroups] = useState<DraftGroup[]>(() =>
    toDraftGroups(settings.groups, "saved"),
  );

  function updateGroup(groupIndex: number, title: string) {
    setGroups((previous) =>
      previous.map((group, index) => (index === groupIndex ? { ...group, title } : group)),
    );
  }

  function updateItem(groupIndex: number, itemIndex: number, patch: Partial<ChecklistItem>) {
    setGroups((previous) =>
      previous.map((group, gIndex) =>
        gIndex === groupIndex
          ? {
              ...group,
              items: group.items.map((item, iIndex) =>
                iIndex === itemIndex ? { ...item, ...patch } : item,
              ),
            }
          : group,
      ),
    );
  }

  function addGroup() {
    setGroups((previous) => [
      ...previous,
      {
        key: crypto.randomUUID(),
        title: "",
        items: [{ key: crypto.randomUUID(), label: "", standard: true, deep: true }],
      },
    ]);
  }

  function removeGroup(groupIndex: number) {
    const group = groups[groupIndex];
    const name = group.title.trim() || "this group";
    if (!window.confirm(`Remove ${name} and its ${group.items.length} item(s)?`)) return;
    setGroups((previous) => previous.filter((_, index) => index !== groupIndex));
  }

  function addItem(groupIndex: number) {
    setGroups((previous) =>
      previous.map((group, index) =>
        index === groupIndex
          ? {
              ...group,
              items: [
                ...group.items,
                { key: crypto.randomUUID(), label: "", standard: true, deep: true },
              ],
            }
          : group,
      ),
    );
  }

  function removeItem(groupIndex: number, itemIndex: number) {
    setGroups((previous) =>
      previous.map((group, gIndex) =>
        gIndex === groupIndex
          ? { ...group, items: group.items.filter((_, iIndex) => iIndex !== itemIndex) }
          : group,
      ),
    );
  }

  function moveItem(groupIndex: number, itemIndex: number, delta: number) {
    setGroups((previous) =>
      previous.map((group, gIndex) =>
        gIndex === groupIndex
          ? { ...group, items: moveEntry(group.items, itemIndex, itemIndex + delta) }
          : group,
      ),
    );
  }

  const checklistJson = JSON.stringify(
    groups.map((group) => ({
      title: group.title,
      items: group.items.map(({ label, standard, deep }) => ({ label, standard, deep })),
    })),
  );

  return (
    <form className="cms-form cms-light-deep-form" onSubmit={submitWithoutReset(action)}>
      <p className="cms-help">
        Plain text only. Do not add unapproved claims, prices, or HTML. The
        section appears on the Standard &amp; Deep page, under the home cleaning
        checklist, only while it is switched on and has at least one group.
      </p>
      <input type="hidden" name="checklist_groups" value={checklistJson} />

      <label className="cms-checkbox">
        <input
          type="checkbox"
          name="enabled"
          checked={enabled}
          onChange={(event) => setEnabled(event.target.checked)}
        />{" "}
        Show the car detailing checklist on the page
      </label>

      <fieldset className="cms-fieldset">
        <legend>Explanation</legend>
        <label>Small heading<input name="eyebrow" required maxLength={80} defaultValue={settings.eyebrow} /></label>
        <label>Heading<input name="heading" required maxLength={120} defaultValue={settings.heading} /></label>
        <label>Explanation (optional, blank line between paragraphs)<textarea name="intro" rows={5} maxLength={1200} defaultValue={settings.intro} /></label>
        <label>Note under the table (optional)<textarea name="note" rows={2} maxLength={300} defaultValue={settings.note} /></label>
      </fieldset>

      <fieldset className="cms-fieldset">
        <legend>Checklist table</legend>
        <div className="form-row">
          <label>Standard column heading<input name="standard_label" required maxLength={40} defaultValue={settings.standardLabel} /></label>
          <label>Deep column heading<input name="deep_label" required maxLength={40} defaultValue={settings.deepLabel} /></label>
        </div>
        <p className="cms-help">
          Tick Standard and/or Deep for each item. An unticked box shows a dash on
          the website. Use the arrows to reorder and ✕ to remove.
        </p>
        {groups.map((group, groupIndex) => (
          <div className="cms-checklist-group" key={group.key}>
            <div className="cms-checklist-row cms-checklist-group-head">
              <label className="cms-checklist-grow">
                Group heading
                <input
                  value={group.title}
                  maxLength={120}
                  required
                  onChange={(event) => updateGroup(groupIndex, event.target.value)}
                />
              </label>
              <RowControls
                label={`group ${group.title.trim() || groupIndex + 1}`}
                canMoveUp={groupIndex > 0}
                canMoveDown={groupIndex < groups.length - 1}
                canRemove
                onMoveUp={() => setGroups((previous) => moveEntry(previous, groupIndex, groupIndex - 1))}
                onMoveDown={() => setGroups((previous) => moveEntry(previous, groupIndex, groupIndex + 1))}
                onRemove={() => removeGroup(groupIndex)}
              />
            </div>
            {group.items.map((item, itemIndex) => (
              <div className="cms-checklist-row" key={item.key}>
                <label className="cms-checklist-grow">
                  <span className="sr-only">Item name</span>
                  <input
                    value={item.label}
                    maxLength={120}
                    required
                    placeholder="Item name"
                    onChange={(event) =>
                      updateItem(groupIndex, itemIndex, { label: event.target.value })
                    }
                  />
                </label>
                <label className="cms-checkbox">
                  <input
                    type="checkbox"
                    checked={item.standard}
                    onChange={(event) =>
                      updateItem(groupIndex, itemIndex, { standard: event.target.checked })
                    }
                  />{" "}
                  Standard
                </label>
                <label className="cms-checkbox">
                  <input
                    type="checkbox"
                    checked={item.deep}
                    onChange={(event) =>
                      updateItem(groupIndex, itemIndex, { deep: event.target.checked })
                    }
                  />{" "}
                  Deep
                </label>
                <RowControls
                  label={`item ${item.label.trim() || itemIndex + 1}`}
                  canMoveUp={itemIndex > 0}
                  canMoveDown={itemIndex < group.items.length - 1}
                  canRemove={group.items.length > 1}
                  onMoveUp={() => moveItem(groupIndex, itemIndex, -1)}
                  onMoveDown={() => moveItem(groupIndex, itemIndex, 1)}
                  onRemove={() => removeItem(groupIndex, itemIndex)}
                />
              </div>
            ))}
            <button
              type="button"
              className="button button-small button-outline"
              onClick={() => addItem(groupIndex)}
              disabled={group.items.length >= LIGHT_DEEP_PAGE_LIMITS.maxItemsPerGroup}
            >
              Add item
            </button>
          </div>
        ))}
        <button
          type="button"
          className="button button-small button-outline"
          onClick={addGroup}
          disabled={groups.length >= LIGHT_DEEP_PAGE_LIMITS.maxGroups}
        >
          Add group
        </button>
      </fieldset>

      <Result state={state} />
      <button className="button button-dark" disabled={pending}>
        {pending ? "Saving…" : "Save car detailing checklist"}
      </button>
    </form>
  );
}

export function FaqTextForm({
  nodes,
  scopeNote,
  hasChanges,
}: {
  nodes: EditableFaqNode[];
  scopeNote: string;
  hasChanges: boolean;
}) {
  const [state, action, pending] = useActionState(saveFaqText, emptyState);
  const [resetState, resetAction, resetPending] = useActionState(restoreFaqText, emptyState);
  const sections = nodes.reduce<Record<string, EditableFaqNode[]>>((groups, node) => {
    (groups[node.section] ??= []).push(node);
    return groups;
  }, {});

  return (
    <div className="cms-editor">
      <form className="cms-form" onSubmit={submitWithoutReset(action)}>
        <p className="cms-help">
          This changes the words of the approved chatbot. The question flow and
          what each button opens stay as they are. Plain text only. Do not add
          unapproved claims, prices, or HTML. Phone, email and hours come from
          &quot;Contact details&quot;, and the quote-step choices (type of cleaning)
          are fixed.
        </p>
        <label>
          Pinned note at the top of the chat
          <textarea name="scope_note" required rows={2} maxLength={300} defaultValue={scopeNote} />
        </label>
        {Object.entries(sections).map(([section, sectionNodes]) => (
          <details className="cms-faq-section" key={section}>
            <summary>
              {section} <span className="optional">({sectionNodes.length})</span>
            </summary>
            {sectionNodes.map((node) => (
              <fieldset className="cms-fieldset" key={node.id}>
                <legend>{node.title}</legend>
                <label>
                  Chat messages <span className="optional">(one message per line)</span>
                  <textarea
                    name={`bubbles__${node.id}`}
                    required
                    rows={Math.min(8, node.bubbles.length + 2)}
                    defaultValue={node.bubbles.join("\n")}
                  />
                </label>
                {node.buttons.some((button) => button.editable) && (
                  <>
                    <p className="cms-help"><strong>Buttons</strong></p>
                    {node.buttons
                      .filter((button) => button.editable)
                      .map((button) => (
                        <label key={button.index}>
                          <span className="sr-only">Button {button.index + 1}</span>
                          <input
                            name={`button__${node.id}__${button.index}`}
                            required
                            maxLength={60}
                            defaultValue={button.label}
                          />
                        </label>
                      ))}
                  </>
                )}
              </fieldset>
            ))}
          </details>
        ))}
        <Result state={state} />
        <button className="button button-dark" disabled={pending}>
          {pending ? "Saving…" : "Save FAQ chatbot text"}
        </button>
      </form>
      {hasChanges && (
        <form
          action={resetAction}
          onSubmit={(event) => {
            if (
              !window.confirm(
                "Restore the original approved chatbot text? Your changes to the wording will be removed.",
              )
            ) {
              event.preventDefault();
            }
          }}
        >
          <input type="hidden" name="restore_default" value="true" />
          <button className="cms-delete-button" disabled={resetPending}>
            {resetPending ? "Restoring…" : "Restore the original text"}
          </button>
          <Result state={resetState} />
        </form>
      )}
    </div>
  );
}
