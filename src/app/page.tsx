import { LandingPage } from "@components/pages/landing-page";
import { getLatestPublicRepos } from "@lib/github";

export default async function Home() {
  const latestRepos = await getLatestPublicRepos(2);

  return <LandingPage latestRepos={latestRepos} />;
}
