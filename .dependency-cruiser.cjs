/** Enforces the layers described in docs/design.md. */
/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: "no-circular",
      severity: "error",
      from: {},
      to: { circular: true },
    },
    {
      name: "domain-is-pure",
      comment: "The domain cannot depend on other layers or on packages.",
      severity: "error",
      from: { path: "^src/domain/", pathNot: "\\.test\\.ts$" },
      to: { pathNot: "^src/domain/" },
    },
    {
      name: "application-depends-only-on-domain",
      severity: "error",
      comment: "MiniSearch is the one library the use cases rely on directly.",
      from: { path: "^src/application/", pathNot: "\\.test\\.ts$" },
      to: { pathNot: "^src/(domain|application)/|node_modules/minisearch/" },
    },
    {
      name: "infrastructure-ignores-presentation",
      severity: "error",
      from: { path: "^src/infrastructure/" },
      to: { path: "^src/(composition|components|app)/" },
    },
    {
      name: "presentation-uses-composition",
      comment: "Screens get implementations from src/composition only.",
      severity: "error",
      from: { path: "^src/(app|components)/" },
      to: { path: "^src/infrastructure/" },
    },
    {
      name: "components-stay-in-the-browser",
      comment: "Content is read from disk, which only works at build time.",
      severity: "error",
      from: { path: "^src/components/" },
      to: { path: "^src/composition/content\\.ts$" },
    },
    {
      name: "adapters-own-their-libraries",
      severity: "error",
      from: { path: "^src/(app|components)/" },
      to: { path: "node_modules/(@supabase|pyodide|zod|yaml|shiki|@shikijs)/" },
    },
    {
      name: "composition-ignores-presentation",
      severity: "error",
      from: { path: "^src/composition/" },
      to: { path: "^src/(app|components)/" },
    },
  ],
  options: {
    doNotFollow: { path: "node_modules" },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: "tsconfig.json" },
  },
};
