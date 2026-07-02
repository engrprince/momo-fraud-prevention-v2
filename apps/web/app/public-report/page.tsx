import { OperationsPage } from "../../components/dashboards/OperationsPage";
import { PublicReportForm } from "../../components/forms/PublicReportForm";
import { pageConfigs } from "../../lib/page-data";

export default function PublicReportPage() {
  return (
    <>
      <OperationsPage config={pageConfigs.publicReport} />
      <div className="content">
        <PublicReportForm />
      </div>
    </>
  );
}
