// Who each project was built for, so the portfolio can be read the same way
// the services are: a private owner looking for a house should not have to
// scan past power plants, and a developer should see the whole record.
//
// Each project record carries `audiences`, set in the dashboard.

// The two readers the portfolio is split for. The rule, and the reason the
// two are not symmetric: a company can commission anything a private client
// can, so the corporate list is everything. A private client cannot
// commission a wastewater plant or a road network, so their list is the
// subset marked for them.
export const AUDIENCES = [
  {
    key: "corporate",
    label: "Companies",
    caption: "Developers, institutions and public bodies — the full record.",
  },
  {
    key: "individual",
    label: "Private Clients",
    caption: "Villas, palaces and private estates, handled end to end.",
  },
];

export const DEFAULT_AUDIENCE = "corporate";

/**
 * The audiences a project belongs to. A record saved before the field
 * existed counts as corporate, which is what the API defaults it to.
 */
export function projectAudiencesOf(project) {
  const audiences = project?.audiences;
  return Array.isArray(audiences) && audiences.length
    ? audiences
    : [DEFAULT_AUDIENCE];
}

/** The projects on offer to one audience; null means everything. */
export function projectsFor(projects, audience) {
  if (!audience) return projects;
  return projects.filter((project) =>
    projectAudiencesOf(project).includes(audience),
  );
}
