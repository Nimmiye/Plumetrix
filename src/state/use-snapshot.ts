import { useMemo } from "react";
import { computeSnapshot } from "@/data/analytics";
import { useDesk } from "@/state/desk";

export function useSnapshot() {
  const campaignId = useDesk((s) => s.campaignId);
  const range = useDesk((s) => s.range);
  const platform = useDesk((s) => s.platform);
  return useMemo(() => computeSnapshot(campaignId, range, platform), [campaignId, range, platform]);
}
