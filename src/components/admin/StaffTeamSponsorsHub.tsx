import { useState } from "react";
import { motion } from "framer-motion";
import { Award, ShieldCheck, Users } from "lucide-react";
import { UnifiedStaffDirectory } from "@/components/admin/UnifiedStaffDirectory";
import { TeamSponsorsManager } from "@/components/admin/TeamSponsorsManager";

interface StaffTeamSponsorsHubProps {
  isSuperAdmin: boolean;
  canViewStaffDirectory: boolean;
  canViewTeamSponsors: boolean;
}

export function StaffTeamSponsorsHub({
  isSuperAdmin,
  canViewStaffDirectory,
  canViewTeamSponsors,
}: StaffTeamSponsorsHubProps) {
  const defaultTab = canViewStaffDirectory ? "staff" : "team_sponsors";
  const [subTab, setSubTab] = useState<"staff" | "team_sponsors">(defaultTab);

  const activeTab =
    subTab === "staff" && !canViewStaffDirectory
      ? "team_sponsors"
      : subTab === "team_sponsors" && !canViewTeamSponsors
        ? "staff"
        : subTab;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-card/85 p-4 shadow-xs">
        <div>
          <h2 className="font-display mb-0 flex items-center gap-2 text-lg font-bold">
            <ShieldCheck className="h-5 w-5 text-primary" />
            Staff, Coordinators, Public Team &amp; Sponsors
          </h2>
          <p className="mb-0 mt-0.5 text-xs text-muted-foreground">
            Unified hub for organiser accounts, department coordinators, public leadership cards,
            and fest sponsors.
          </p>
        </div>

        {canViewStaffDirectory && canViewTeamSponsors && (
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-border bg-muted/40 p-1">
            {[
              {
                id: "staff" as const,
                label: "Staff & Coordinator Accounts",
                icon: Users,
              },
              {
                id: "team_sponsors" as const,
                label: "Public Team & Sponsors CMS",
                icon: Award,
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSubTab(tab.id)}
                  className={`relative inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                    isActive
                      ? "text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="staff-team-sponsors-subtab"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-primary shadow-sm"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {activeTab === "staff" && canViewStaffDirectory ? (
        <UnifiedStaffDirectory isSuperAdmin={isSuperAdmin} />
      ) : (
        <TeamSponsorsManager isSuperAdmin={isSuperAdmin} />
      )}
    </div>
  );
}
