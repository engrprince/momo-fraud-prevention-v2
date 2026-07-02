import { OperationsPage } from "../../../components/dashboards/OperationsPage";
import { pageConfigs } from "../../../lib/page-data";

export default function RulesPage() {
  return <OperationsPage config={pageConfigs.rules} />;
}
