import { OperationsPage } from "../../../components/dashboards/OperationsPage";
import { pageConfigs } from "../../../lib/page-data";

export default function MlTrainingPage() {
  return <OperationsPage config={pageConfigs.mlTraining} />;
}
