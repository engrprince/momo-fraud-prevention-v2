import { OperationsPage } from "../../../components/dashboards/OperationsPage";
import { pageConfigs } from "../../../lib/page-data";

export default function EnforcementPage() {
  return <OperationsPage config={pageConfigs.enforcement} />;
}
