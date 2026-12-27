import { useCallback, useEffect, useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  AlertTriangle,
  CheckSquare,
  Database,
  RefreshCw,
  Search,
  ShieldAlert,
  Square,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import {
  listDatabaseTablesAdmin,
  wipeDatabaseTablesAdmin,
  type DatabaseTableSummary,
} from "@/lib/admin-ops.functions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const LAUNCH_RESET_PRESET = new Set([
  "event_registrations",
  "teams",
  "hackathon_team_members",
  "hackathon_teams",
  "participants",
  "payments",
  "payment_checkouts",
  "coupon_redemptions",
  "entry_qr_scans",
  "event_entries",
  "coordinator_attendance",
  "support_query_messages",
  "support_queries",
  "certificates",
  "student_votes",
  "email_outbox",
  "audit_logs",
]);

export function DatabaseWipeManager({
  isSuperAdmin,
  onWiped,
}: {
  isSuperAdmin: boolean;
  onWiped?: () => void;
}) {
  const listTablesFn = useServerFn(listDatabaseTablesAdmin);
  const wipeTablesFn = useServerFn(wipeDatabaseTablesAdmin);

  const [loading, setLoading] = useState(true);
  const [tables, setTables] = useState<DatabaseTableSummary[]>([]);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [query, setQuery] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [wiping, setWiping] = useState(false);

  const loadTables = useCallback(async () => {
    setLoading(true);
    try {
      const res = await listTablesFn();
      if (res.ok) {
        setTables(res.tables);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not load database tables.");
    } finally {
      setLoading(false);
    }
  }, [listTablesFn]);

  useEffect(() => {
    if (isSuperAdmin) {
      void loadTables();
    }
  }, [isSuperAdmin, loadTables]);

  const filteredTables = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tables;
    return tables.filter(
      (t) =>
        t.table.toLowerCase().includes(q) ||
        t.label.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q),
    );
  }, [tables, query]);

  const totalRowsSelected = useMemo(() => {
    return tables
      .filter((t) => selected.has(t.table))
      .reduce((sum, t) => sum + (t.rowCount ?? 0), 0);
  }, [tables, selected]);

  if (!isSuperAdmin) {
    return (
      <Card className="border-destructive/40 bg-destructive/5">
        <CardContent className="flex items-center gap-3 p-6 text-sm text-destructive">
          <ShieldAlert className="h-5 w-5 shrink-0" />
          <span>
            Only Super Admin can access Database Table Inspection &amp; Fresh Launch Wipe.
          </span>
        </CardContent>
      </Card>
    );
  }

  const toggleTable = (tableName: string, exists: boolean) => {
    if (!exists) return;
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(tableName)) next.delete(tableName);
      else next.add(tableName);
      return next;
    });
  };

  const selectFreshLaunchPreset = () => {
    setSelected(
      new Set(
        tables.filter((t) => t.exists && LAUNCH_RESET_PRESET.has(t.table)).map((t) => t.table),
      ),
    );
  };

  const selectAllNonEmpty = () => {
    setSelected(
      new Set(tables.filter((t) => t.exists && (t.rowCount ?? 0) > 0).map((t) => t.table)),
    );
  };

  const handleConfirmWipe = async () => {
    if (confirmText.trim() !== "WIPE SELECTED DATA" || selected.size === 0) return;
    setWiping(true);
    try {
      const res = await wipeTablesFn({
        data: {
          tableNames: Array.from(selected),
          confirmPhrase: "WIPE SELECTED DATA",
        },
      });
      if (res.ok) {
        toast.success(res.message);
        setSelected(new Set());
        setConfirmOpen(false);
        setConfirmText("");
        await loadTables();
        onWiped?.();
      } else {
        toast.error(res.message);
        await loadTables();
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Database wipe failed.");
    } finally {
      setWiping(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card className="border-destructive/40 bg-destructive/5 shadow-xs">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle className="flex items-center gap-2 text-base font-bold text-destructive">
                <Database className="h-5 w-5" />
                Super Admin Database Wipe &amp; Fresh Launch Reset
              </CardTitle>
              <CardDescription className="mt-1 text-xs">
                Inspect live row counts across all Supabase tables and selectively wipe test data
                before going live. Admin accounts, roles, and core site settings are protected and
                excluded from wiping.
              </CardDescription>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => void loadTables()}
              disabled={loading}
              className="gap-1.5"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh Counts
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-card/85 p-4 shadow-xs">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search database table or category..."
            className="pl-9"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" variant="outline" size="sm" onClick={selectFreshLaunchPreset}>
            Fresh Launch Preset (Keep CMS)
          </Button>
          <Button type="button" variant="outline" size="sm" onClick={selectAllNonEmpty}>
            Select Non-Empty
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setSelected(new Set())}
            disabled={selected.size === 0}
          >
            Clear ({selected.size})
          </Button>
          <Button
            type="button"
            variant="destructive"
            size="sm"
            disabled={selected.size === 0}
            onClick={() => {
              setConfirmText("");
              setConfirmOpen(true);
            }}
            className="gap-1.5"
          >
            <Trash2 className="h-4 w-4" />
            Wipe Selected ({selected.size})
          </Button>
        </div>
      </div>

      {/* Table Cards Grid */}
      {loading && tables.length === 0 ? (
        <div className="rounded-2xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
          Scanning database tables…
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTables.map((t) => {
            const isChecked = selected.has(t.table);
            return (
              <button
                key={t.table}
                type="button"
                disabled={!t.exists}
                onClick={() => toggleTable(t.table, t.exists)}
                className={`flex items-start justify-between gap-3 rounded-2xl border p-4 text-left transition ${
                  !t.exists
                    ? "cursor-not-allowed border-border/50 bg-muted/20 opacity-50"
                    : isChecked
                      ? "border-destructive bg-destructive/10 shadow-xs"
                      : "border-border/80 bg-card hover:border-primary/50"
                }`}
              >
                <div className="flex min-w-0 items-start gap-2.5">
                  {isChecked ? (
                    <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                  ) : (
                    <Square className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  )}
                  <div className="min-w-0">
                    <p className="mb-0 truncate font-semibold text-foreground">{t.label}</p>
                    <p className="mb-0 truncate font-mono text-[11px] text-muted-foreground">
                      {t.table}
                    </p>
                    <Badge variant="outline" className="mt-2 text-[10px]">
                      {t.category}
                    </Badge>
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums ${
                    (t.rowCount ?? 0) > 0
                      ? "bg-primary/15 text-primary"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {t.exists ? `${t.rowCount ?? 0} rows` : "N/A"}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Confirmation Dialog */}
      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" />
              Confirm Permanent Database Wipe
            </DialogTitle>
            <DialogDescription>
              You are about to permanently delete <strong>{totalRowsSelected}</strong> row(s) across{" "}
              <strong>{selected.size}</strong> selected table(s). This action cannot be undone.
            </DialogDescription>
          </DialogHeader>

          <div className="max-h-36 overflow-y-auto rounded-xl border border-border bg-muted/40 p-3 text-xs font-mono">
            {Array.from(selected).join(", ")}
          </div>

          <div className="space-y-2">
            <p className="mb-0 text-xs text-muted-foreground">
              Type <strong className="text-foreground">WIPE SELECTED DATA</strong> below to proceed:
            </p>
            <Input
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder="WIPE SELECTED DATA"
              autoComplete="off"
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setConfirmOpen(false)}
              disabled={wiping}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              disabled={wiping || confirmText.trim() !== "WIPE SELECTED DATA"}
              onClick={() => void handleConfirmWipe()}
            >
              {wiping ? "Wiping…" : "Confirm Wipe"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
