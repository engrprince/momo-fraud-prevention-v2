import { OperationsPage } from "../../../components/dashboards/OperationsPage";
import { pageConfigs } from "../../../lib/page-data";

export default function MlModelsPage() {
  return <OperationsPage config={pageConfigs.mlModels} />;
}
