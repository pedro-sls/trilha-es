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
      from: { path: "^src/application/" },
      to: { path: "^src/(infrastructure|composition|components|app)/" },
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
  ],
  options: {
    doNotFollow: { path: "node_modules" },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: "tsconfig.json" },
  },
};
