import { TagPill } from "./TagPill";

const ROWS = [
  { name: "Pacing ↔ cut density", status: "Executed" as const, owner: "AI" },
  { name: "Genre library lookup", status: "Scheduled" as const, owner: "System" },
  { name: "Editor availability ping", status: "Executed" as const, owner: "Ops" },
];

export function KnowledgeTable() {
  return (
    <div className="glass-panel overflow-hidden rounded-[28px]">
      <div className="border-b border-border px-6 py-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-text-muted">
          Suggested knowledge
        </h2>
        <p className="mt-1 text-xs text-text-muted">
          Lightweight CRM-style status row — demo data.
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] text-left text-sm">
          <thead className="bg-surface-muted text-xs uppercase text-text-muted">
            <tr>
              <th className="px-6 py-3 font-semibold">Resource</th>
              <th className="px-6 py-3 font-semibold">Status</th>
              <th className="px-6 py-3 font-semibold">Owner</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr
                key={row.name}
                className="border-t border-border hover:bg-surface-muted/60"
              >
                <td className="px-6 py-4 font-medium">{row.name}</td>
                <td className="px-6 py-4">
                  <TagPill variant={row.status === "Executed" ? "blue" : "red"}>
                    {row.status}
                  </TagPill>
                </td>
                <td className="px-6 py-4 text-text-muted">{row.owner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
