import { createFileRoute } from "@tanstack/react-router";
import { Audience } from "@/components/audience";
import { Campaigns } from "@/components/campaigns";
import { Content } from "@/components/content";
import { Shell } from "@/components/chrome";
import { Creators } from "@/components/creators";
import { Overview } from "@/components/overview";
import { PostDrawer } from "@/components/post-drawer";
import { useDesk } from "@/state/desk";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const section = useDesk((s) => s.section);
  return (
    <Shell>
      {section === "overview" ? <Overview /> : null}
      {section === "campaigns" ? <Campaigns /> : null}
      {section === "creators" ? <Creators /> : null}
      {section === "content" ? <Content /> : null}
      {section === "audience" ? <Audience /> : null}
      <PostDrawer />
    </Shell>
  );
}
