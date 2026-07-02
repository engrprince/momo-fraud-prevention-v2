import { OperationsPage } from "../../../components/dashboards/OperationsPage";
import { pageConfigs } from "../../../lib/page-data";

export default function MlDriftPage() {
  return <OperationsPage config={pageConfigs.drift} />;
}
