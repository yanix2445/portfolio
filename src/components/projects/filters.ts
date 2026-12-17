import type { Project, ProjectContext, ProjectDomain } from "@/lib/projects";

export const ALL = "all";
export type Filters = { context: ProjectContext | typeof ALL; domain: ProjectDomain | typeof ALL };
export const NO_FILTER: Filters = { context: ALL, domain: ALL };

export function matches(project: Project, filters: Filters) {
  return (
    (filters.context === ALL || project.context === filters.context) &&
    (filters.domain === ALL || project.domain === filters.domain)
  );
}
