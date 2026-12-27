import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, Users, UsersRound } from "lucide-react";
import type {
  AdminEventMetaRecord,
  AdminParticipantRecord,
  AdminRegistrationRecord,
  AdminTeamRecord,
} from "@/lib/admin-analytics";
import { UsersManager } from "@/components/admin/UsersManager";
import { TeamsManager } from "@/components/admin/TeamsManager";
import { Card, CardContent } from "@/components/ui/card";

interface ParticipantsTeamsHubProps {
  people: readonly AdminParticipantRecord[];
  regs: readonly AdminRegistrationRecord[];
  teams: readonly AdminTeamRecord[];
  eventsMeta: readonly AdminEventMetaRecord[];
  onChange: () => void;
  initialCollegeFilter?: string;
  initialEventFilter?: string;
  initialSubTab?: "participants" | "teams";
}

export function ParticipantsTeamsHub({
  people,
  regs,
  teams,
  eventsMeta,
  onChange,
  initialCollegeFilter = "all",
  initialEventFilter = "all",
  initialSubTab = "participants",
}: ParticipantsTeamsHubProps) {
  const [subTab, setSubTab] = useState<"participants" | "teams">(initialSubTab);

  const stats = useMemo(() => {
    let paid = 0;
    let pending = 0;
    for (const p of people) {
      if (p.payment_status === "paid") paid += 1;
      else if (p.payment_status === "pending") pending += 1;
    }
    return { total: people.length, paid, pending, teams: teams.length };
  }, [people, teams]);

  return (
    <div className="space-y-6">
      {/* Unified KPI Strip */}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="border-border/80 bg-card/90 shadow-xs">
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <p className="mb-0 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                Total Participants
              </p>
              <p className="font-display mb-0 mt-1 text-2xl font-bold">{stats.total}</p>
            </div>
            <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
              <Users className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/80 bg-card/90 shadow-xs">
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <p className="mb-0 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                Verified Paid
              </p>
              <p className="font-display mb-0 mt-1 text-2xl font-bold text-emerald-500">
                {stats.paid}
              </p>
            </div>
            <div className="rounded-xl bg-emerald-500/10 p-2.5 text-emerald-500">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/80 bg-card/90 shadow-xs">
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <p className="mb-0 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                Pending Payment
              </p>
              <p className="font-display mb-0 mt-1 text-2xl font-bold text-amber-500">
                {stats.pending}
              </p>
            </div>
            <div className="rounded-xl bg-amber-500/10 p-2.5 text-amber-500">
              <Clock className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/80 bg-card/90 shadow-xs">
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <p className="mb-0 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                Registered Teams
              </p>
              <p className="font-display mb-0 mt-1 text-2xl font-bold text-sky-500">
                {stats.teams}
              </p>
            </div>
            <div className="rounded-xl bg-sky-500/10 p-2.5 text-sky-500">
              <UsersRound className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sub-tab Switcher */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-border/80 bg-card/80 p-1.5 w-fit">
        {[
          { id: "participants" as const, label: `Participants (${people.length})`, icon: Users },
          { id: "teams" as const, label: `Participant Teams (${teams.length})`, icon: UsersRound },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`relative inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="participants-teams-subtab"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-primary shadow-sm"
                />
              )}
              <Icon className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {subTab === "participants" ? (
        <UsersManager
          people={people}
          regs={regs}
          teams={teams}
          eventsMeta={eventsMeta}
          initialCollegeFilter={initialCollegeFilter}
          initialEventFilter={initialEventFilter}
          onChange={onChange}
        />
      ) : (
        <TeamsManager people={people} regs={regs} teams={teams} eventsMeta={eventsMeta} />
      )}
    </div>
  );
}
