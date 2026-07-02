import { OperationsPage } from "../../../components/dashboards/OperationsPage";
import { pageConfigs } from "../../../lib/page-data";

export default function ComplianceScorecardPage() {
  return <OperationsPage config={pageConfigs.reports} />;
}
