// What the portfolio says about itself, per reader. A procurement panel and a
// private owner are looking for different proof, so the line above the grid
// changes with the split rather than staying one line that suits neither.
//
// DEMO — projects_meta has one JSON column for the banner and nothing else,
// and the dashboard saves only that, so this copy lives here until a column
// exists. Anything the API sends should win over it.
//
// Copy itself lives in messages/*.json under projects.audienceCopy; `t` is
// the caller's useTranslations("projects") so this stays locale-aware.

/** The copy for a selection; null means the whole portfolio. */
export function copyForAudience(t, audience) {
  const key = audience ?? "all";
  return {
    title: t(`audienceCopy.${key}.title`),
    body: t(`audienceCopy.${key}.body`),
  };
}
