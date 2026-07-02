import { OperationsPage } from "../../../components/dashboards/OperationsPage";
import { pageConfigs } from "../../../lib/page-data";

export default function MlScoringPage() {
  return <OperationsPage config={pageConfigs.transactions} />;
}
