import Link from "next/link";
import { splitChecklistParagraphs } from "@/lib/car-detailing-checklist";
import {
  LIGHT_DEEP_VEHICLE_HREF,
  type ChecklistGroup,
  type LightDeepPageSettings,
} from "@/lib/light-deep-page";
import { getPublicCarDetailingChecklist } from "@/lib/site-content";

function TickCell({ included }: { included: boolean }) {
  return (
    <td>
      {included ? (
        <span aria-label="Included">✓</span>
      ) : (
        <span aria-label="Not included">—</span>
      )}
    </td>
  );
}

export default async function CleaningOptionsDetails({
  settings,
}: {
  settings: LightDeepPageSettings;
}) {
  const { suppliesNote, checklist, addons, vehicleNote } = settings;
  const carChecklist = await getPublicCarDetailingChecklist();

  return (
    <>
      {suppliesNote && (
        <p className="crown-supplies-note">
          <span aria-hidden="true">✦</span>
          {suppliesNote}
        </p>
      )}

      <div className="crown-cleaning-includes">
        <div>
          <span className="crown-cleaning-includes-label">{checklist.eyebrow}</span>
          <h2>{checklist.heading}</h2>
        </div>
        <div
          className="crown-cleaning-table-scroll"
          role="region"
          aria-label="Residential Standard and Deep Cleaning task comparison"
          tabIndex={0}
        >
          <table className="crown-cleaning-table">
            <caption className="sr-only">
              Tasks included with residential Standard and Deep Cleaning
            </caption>
            <thead>
              <tr>
                <th scope="col">Service</th>
                <th scope="col">{checklist.standardLabel}</th>
                <th scope="col">{checklist.deepLabel}</th>
              </tr>
            </thead>
            <tbody>
              {checklist.groups.map((group, groupIndex) => (
                <GroupRows key={`${groupIndex}-${group.title}`} group={group} />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {addons.items.length > 0 && (
        <div className="crown-cleaning-addons">
          <strong>{addons.label}</strong>
          {addons.items.map((item, index) => (
            <span key={`${index}-${item}`}>{item}</span>
          ))}
        </div>
      )}

      {carChecklist.enabled && carChecklist.groups.length > 0 && (
        <div className="crown-cleaning-includes" id="car-detailing-checklist">
          <div>
            <span className="crown-cleaning-includes-label">{carChecklist.eyebrow}</span>
            <h2>{carChecklist.heading}</h2>
            {splitChecklistParagraphs(carChecklist.intro).map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <div
            className="crown-cleaning-table-scroll"
            role="region"
            aria-label="Car detailing Standard and Deep task comparison"
            tabIndex={0}
          >
            <table className="crown-cleaning-table">
              <caption className="sr-only">
                Tasks included with Standard and Deep car detailing
              </caption>
              <thead>
                <tr>
                  <th scope="col">Service</th>
                  <th scope="col">{carChecklist.standardLabel}</th>
                  <th scope="col">{carChecklist.deepLabel}</th>
                </tr>
              </thead>
              <tbody>
                {carChecklist.groups.map((group, groupIndex) => (
                  <GroupRows key={`${groupIndex}-${group.title}`} group={group} />
                ))}
              </tbody>
            </table>
          </div>
          {carChecklist.note && <p className="cms-help">{carChecklist.note}</p>}
        </div>
      )}

      {vehicleNote.enabled && (
        <aside className="crown-cleaning-vehicle-note">
          <div>
            <span className="crown-cleaning-includes-label">{vehicleNote.eyebrow}</span>
            <h2>{vehicleNote.heading}</h2>
            <p>{vehicleNote.body}</p>
          </div>
          <Link className="crown-button crown-button-primary" href={LIGHT_DEEP_VEHICLE_HREF}>
            {vehicleNote.buttonLabel} <span aria-hidden="true">↗</span>
          </Link>
        </aside>
      )}
    </>
  );
}

function GroupRows({
  group,
}: {
  group: ChecklistGroup;
}) {
  return (
    <>
      <tr className="crown-cleaning-table-group">
        <th scope="rowgroup" colSpan={3}>{group.title}</th>
      </tr>
      {group.items.map((item, itemIndex) => (
        <tr key={`${itemIndex}-${item.label}`}>
          <th scope="row">{item.label}</th>
          <TickCell included={item.standard} />
          <TickCell included={item.deep} />
        </tr>
      ))}
    </>
  );
}
