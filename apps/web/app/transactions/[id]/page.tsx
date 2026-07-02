import { OperationsPage } from "../../../components/dashboards/OperationsPage";
import { pageConfigs } from "../../../lib/page-data";

export default function TransactionDetailPage() {
  return <OperationsPage config={pageConfigs.transactions} />;
}
