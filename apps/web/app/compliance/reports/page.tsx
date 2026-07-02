import { OperationsPage } from "../../../components/dashboards/OperationsPage";
import { pageConfigs } from "../../../lib/page-data";

export default function ComplianceReportsPage() {
  return <OperationsPage config={pageConfigs.reports} />;
}
