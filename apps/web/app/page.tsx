import { OperationsPage } from "../components/dashboards/OperationsPage";
import { pageConfigs } from "../lib/page-data";

export default function HomePage() {
  return <OperationsPage config={pageConfigs.dashboard} />;
}
