import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { BuildBoard } from "@/components/dashboard/BuildBoard";
import { BuildersGrid } from "@/components/dashboard/BuildersGrid";
import { ClosingCTA, DashFooter } from "@/components/dashboard/ClosingCTA";
import { Countdown } from "@/components/dashboard/Countdown";
import { DashHeader } from "@/components/dashboard/DashHeader";
import { HouseCard } from "@/components/dashboard/HouseCard";
import { Leaderboard } from "@/components/dashboard/Leaderboard";
import { StatStrip } from "@/components/dashboard/StatStrip";
import { Ticker } from "@/components/dashboard/Ticker";
import { TwitterFeed } from "@/components/dashboard/TwitterFeed";
import { PanelHeader } from "@/components/ui/PanelHeader";

export default function DashboardPage() {
  return (
    <>
      <DashHeader />
      <Ticker />

      <main className="mx-auto max-w-7xl border-[var(--color-line)] md:border-x">
        {/* ── overview ───────────────────────────────────────────────── */}
        <section
          id="overview"
          className="grid border-b border-[var(--color-line)] lg:grid-cols-[0.72fr_1.28fr]"
        >
          <div className="border-b border-[var(--color-line)] lg:border-b-0 lg:border-r">
            <HouseCard />
          </div>
          <Countdown />
        </section>

        <StatStrip />

        {/* ── cockpit: momentum · activity · x feed ──────────────────── */}
        <section
          id="activity"
          className="grid scroll-mt-16 border-b border-[var(--color-line)] lg:grid-cols-3"
        >
          <div className="border-b border-[var(--color-line)] lg:border-b-0 lg:border-r">
            <Leaderboard />
          </div>
          <div className="border-b border-[var(--color-line)] lg:border-b-0 lg:border-r">
            <ActivityFeed />
          </div>
          <div id="feed" className="scroll-mt-16">
            <TwitterFeed />
          </div>
        </section>

        {/* ── the build board ────────────────────────────────────────── */}
        <section
          id="shipped"
          className="scroll-mt-16 border-b border-[var(--color-line)]"
        >
          <PanelHeader
            eyebrow="the scoreboard"
            title="what's shipping"
            action={
              <span className="text-xs text-[var(--color-muted-3)]">
                live sites first
              </span>
            }
          />
          <BuildBoard />
        </section>

        {/* ── builders ───────────────────────────────────────────────── */}
        <section id="builders" className="scroll-mt-16">
          <PanelHeader
            eyebrow="the room"
            title="builders"
            action={
              <span className="text-xs text-[var(--color-muted-3)]">tap → x</span>
            }
          />
          <BuildersGrid />
        </section>

        <ClosingCTA />
      </main>

      <DashFooter />
    </>
  );
}
