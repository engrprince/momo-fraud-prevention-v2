import { OperationsPage } from "../../components/dashboards/OperationsPage";
import { pageConfigs } from "../../lib/page-data";

export default function SettlementsPage() {
  return <OperationsPage config={pageConfigs.settlements} />;
}
