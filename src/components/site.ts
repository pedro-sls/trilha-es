export const SITE_NAME = "Trilha ES";
export const SITE_DESCRIPTION =
  "Guia de estudos de Engenharia de Software do IFPB, feito por estudantes.";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || undefined;
export const REPOSITORY_URL = "https://github.com/pedro-sls/trilha-es";
/** Where privacy requests go. Change only this when a private channel exists. */
export const PRIVACY_CONTACT_URL = REPOSITORY_URL;
export const CURRICULUM_SOURCE_URL = "https://estudante.ifpb.edu.br/cursos/362/";
