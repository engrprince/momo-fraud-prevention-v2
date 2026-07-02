import Image from "next/image";
import type { PageConfig } from "../../lib/page-data";
import { MetricCard } from "../ui/MetricCard";
import { DataTable } from "../tables/DataTable";

export function OperationsPage({ config }: { config: PageConfig }) {
  return (
    <div className="content">
      <section className="page-title">
        <h1>{config.title}</h1>
        <p>{config.subtitle}</p>
      </section>

      <section className="metrics" aria-label="Metrics">
        {config.metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </section>

      <section className="toolbar" aria-label="Actions">
        {config.actions.map((action, index) => (
          <button key={action} className={`button ${index === 0 ? "primary" : ""}`} type="button">
            {action}
          </button>
        ))}
      </section>

      <section className="grid-2">
        <div className="card">
          <h2 className="section-title">{config.tableTitle}</h2>
          <DataTable columns={config.columns} rows={config.rows} />
        </div>
        <div className="split-list">
          <div className="card">
            <h2 className="section-title">{config.sideTitle}</h2>
            <div className="split-list">
              {config.sideItems.map((item) => (
                <div className="list-row" key={item.title}>
                  <strong>{item.title}</strong>
                  <span>{item.meta}</span>
                  <span className={`badge ${item.tone ?? "low"}`}>{(item.tone ?? "tracked").toUpperCase()}</span>
                </div>
              ))}
            </div>
          </div>
          <Image className="network-asset" src="/risk-network.svg" alt="Risk network graph" width={480} height={260} priority />
        </div>
      </section>
    </div>
  );
}
