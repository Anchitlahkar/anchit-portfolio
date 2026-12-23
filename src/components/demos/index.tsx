import type { DemoId } from "@/lib/data";
import { AgentDemo } from "./AgentDemo";
import { CircuitDemo } from "./CircuitDemo";
import { FlightDemo } from "./FlightDemo";
import { RaceDemo } from "./RaceDemo";
import { RankingDemo } from "./RankingDemo";
import { RiskDemo } from "./RiskDemo";
import { TamperDemo } from "./TamperDemo";

const DEMOS: Record<DemoId, React.ComponentType> = {
  agent: AgentDemo,
  circuit: CircuitDemo,
  flight: FlightDemo,
  race: RaceDemo,
  ranking: RankingDemo,
  risk: RiskDemo,
  tamper: TamperDemo,
};

export function Demo({ id }: { id: DemoId }) {
  const Component = DEMOS[id];
  return <Component />;
}
