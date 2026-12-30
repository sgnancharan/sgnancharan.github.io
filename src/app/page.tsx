import React from "react";
import { loadPortfolioData } from "@/lib/portfolio-data";
import { BootScreen } from "@/components/BootScreen";
import { ClickParticles } from "@/components/ClickParticles";
import { CustomCursor } from "@/components/CustomCursor";
import { NavTransition } from "@/components/NavTransition";
import { TopBarAndDock } from "@/components/TopBarAndDock";
import { DeskHero } from "@/components/DeskHero";
import { AboutSpread } from "@/components/AboutSpread";
import { WorkExhibition } from "@/components/WorkExhibition";
import { HowIBuild } from "@/components/HowIBuild";
import { ByTheNumbers } from "@/components/ByTheNumbers";
import { OutsideWork } from "@/components/OutsideWork";
import { ToolsKeyboard } from "@/components/ToolsKeyboard";
import { JourneyTrail } from "@/components/JourneyTrail";
import { ContactPoster } from "@/components/ContactPoster";

const TICKER_1 = [
  "ARYA · LOCAL VOICE + QWEN",
  "MEDIGUIDE AI · MEDGEMMA",
  "ESP32 MARAUDER · HARDWARE LAB",
  "AI REALITY HACKERS · BACKEND",
  "GANESH: THE QUEST · 2.5D GAME",
  "LITTLE LISTEN LAB · WEBHOOK",
];

const TICKER_2 = [
  "DEBIAN 13 TRIXIE",
  "DOCKER SWARM",
  "JELLYFIN",
  "PYTHON",
  "TYPESCRIPT",
  "NEXT.JS",
  "ESP-WROOM-32",
  "THREE.JS",
];

export default function HomePage() {
  const {
    profile,
    featuredProjects,
    secondaryProjects,
    projectsNote,
    numbersStats,
    githubCatalog,
  } = loadPortfolioData();

  const avatarSrc = `./${profile.avatar.replace(/^\.?\//, "")}`;

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <BootScreen
        projectCount={numbersStats.totalCurated}
        repoCount={numbersStats.publicRepoCount}
      />
      <CustomCursor />
      <ClickParticles />
      <NavTransition />
      <TopBarAndDock />

      <main id="main-content" tabIndex={-1}>
        <DeskHero avatarSrc={avatarSrc} projectCount={numbersStats.totalCurated} />

        <AboutSpread profile={profile} />

        <div className="tkwrap" aria-hidden="true">
          <div className="ticker">
            <div className="ticker-inner">
              {[...TICKER_1, ...TICKER_1].map((item, idx) => (
                <span key={`t1-${idx}`}>{item}</span>
              ))}
            </div>
          </div>
          <div className="ticker alt">
            <div className="ticker-inner">
              {[...TICKER_2, ...TICKER_2].map((item, idx) => (
                <span key={`t2-${idx}`}>{item}</span>
              ))}
            </div>
          </div>
        </div>

        <WorkExhibition
          featured={featuredProjects}
          secondary={secondaryProjects}
          projectsNote={projectsNote}
          githubRepos={githubCatalog.repositories}
          githubUpdatedLabel={githubCatalog.updatedLabel}
        />

        <HowIBuild />

        <div className="bigmq" aria-hidden="true">
          <div className="bigmq-inner">
            {[
              ["ARYA", "#EC573B"],
              ["MEDIGUIDE", "#F4D36C"],
              ["ESP32 MARAUDER", "#B8E8CF"],
              ["AI REALITY HACKERS", "#D9EBFF"],
              ["GANESH: THE QUEST", "#FFFDF6"],
              ["LITTLE LISTEN LAB", "#EC573B"],
              ["ARYA", "#EC573B"],
              ["MEDIGUIDE", "#F4D36C"],
              ["ESP32 MARAUDER", "#B8E8CF"],
              ["AI REALITY HACKERS", "#D9EBFF"],
              ["GANESH: THE QUEST", "#FFFDF6"],
              ["LITTLE LISTEN LAB", "#EC573B"],
            ].map(([label, col], idx) => (
              <span key={`mq-${idx}`} style={{ "--c": col } as React.CSSProperties}>
                {label}
              </span>
            ))}
          </div>
        </div>

        <ByTheNumbers
          totalCurated={numbersStats.totalCurated}
          publicRepoCount={numbersStats.publicRepoCount}
          areaBreakdown={numbersStats.areaBreakdown}
          datedRepoMilestones={numbersStats.datedRepoMilestones}
        />

        <OutsideWork />

        <ToolsKeyboard />

        <JourneyTrail />

        <ContactPoster profile={profile} />
      </main>
    </>
  );
}
