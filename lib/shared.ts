import { createGetUrl } from "fumadocs-core/source";

export const appName = "ARTEX 가이드";
export const docsRoute = "/docs";
export const docsImageRoute = "/og/docs";

export const projectGithubUrl = "https://github.com/mathbook3948/ARTEX";

export const gitConfig = {
  user: "mathbook3948",
  repo: "ARTEX-docs",
  branch: "main",
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, "image.png"];

  return { segments, url: getImageUrl(segments, page.locale) };
}
