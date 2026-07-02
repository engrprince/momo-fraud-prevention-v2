import { OperationsPage } from "../../components/dashboards/OperationsPage";
import { pageConfigs } from "../../lib/page-data";

export default function FraudAlertsPage() {
  return <OperationsPage config={pageConfigs.alerts} />;
}
