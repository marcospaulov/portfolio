import { ProjectsPage } from "@components/pages/projects-page";
import { getPublicRepos } from "@lib/github";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projetos | Marcos Paulo Vimieiro",
  description:
    "Explore todos os repositórios públicos de Marcos Paulo Vimieiro no GitHub, filtre por linguagem ou assunto e leia o README de cada projeto.",
};

export default async function ProjectsRoute() {
  const { username, repos, source } = await getPublicRepos();

  return (
    <ProjectsPage
      username={username}
      repos={repos}
      hasError={source === "fallback"}
    />
  );
}
