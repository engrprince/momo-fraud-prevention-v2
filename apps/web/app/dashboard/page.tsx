import { OperationsPage } from "../../components/dashboards/OperationsPage";
import { pageConfigs } from "../../lib/page-data";

export default function DashboardPage() {
  return <OperationsPage config={pageConfigs.dashboard} />;
}
