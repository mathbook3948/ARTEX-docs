import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { appName, projectGithubUrl } from "./shared";

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      // JSX supported
      title: appName,
    },
    githubUrl: projectGithubUrl,
  };
}
