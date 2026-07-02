import { OperationsPage } from "../../../components/dashboards/OperationsPage";
import { pageConfigs } from "../../../lib/page-data";

export default function RegulatorReportsPage() {
  return <OperationsPage config={pageConfigs.reports} />;
}
