"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AutorickshawIllustration,
  BusIllustration,
  CarIllustration,
  CityBusTrafficIllustration,
  PlaneIllustration,
  TrainIllustration,
} from "./JourneyVehicles";
import {
  FlightGroundStrip,
  PaintedCloud,
  RailPanoramaFar,
  RailPanoramaMid,
  RoadPanoramaCity,
  RoadPanoramaMid,
} from "./JourneyScenery";
import { RailwayLedBoard } from "./RailwayLedBoard";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

interface StoryChapter {
  num: string;
  leg: number; // 0..4 index in 5-mode journey selector
  headline: string;
  body: string;
  route?: string;
}

const CHAPTERS: readonly StoryChapter[] = [
  {
    num: "01",
    leg: 0,
    headline: "Born in Visakhapatnam.",
    body: "Where my journey began.",
  },
  {
    num: "02",
    leg: 1,
    headline: "Ten years away from home.",
    body: "I travelled to Bihar, where I completed Classes 1–10.",
    route: "Visakhapatnam → Bihar",
  },
  {
    num: "03",
    leg: 2,
    headline: "Coming back home.",
    body: "After Class 10, I flew back to Visakhapatnam to continue my education.",
    route: "Bihar → Visakhapatnam",
  },
  {
    num: "04",
    leg: 3,
    headline: "The next two years.",
    body: "Sri Chaitanya, Kurmannapalem · Classes 11–12.",
    route: "Kurmannapalem",
  },
  {
    num: "05",
    leg: 4,
    headline: "The current chapter.",
    body: "NIAT / NSRIT · Studying AI & ML and building real projects.",
    route: "Visakhapatnam · Present",
  },
  {
    num: "06",
    leg: 4,
    headline: "Destination reached — the journey continues.",
    body: "",
  },
] as const;

interface JourneyLegSpec {
  id: string;
  label: string;
  shortLabel: string;
  jumpP: number;
  startP: number;
  endP: number;
}

const JOURNEY_LEGS: readonly JourneyLegSpec[] = [
  { id: "birth", label: "Birth", shortLabel: "Birth", jumpP: 0.02, startP: 0, endP: 0.09 },
  { id: "rail", label: "Railway", shortLabel: "Rail", jumpP: 0.115, startP: 0.09, endP: 0.31 },
  { id: "flight", label: "Flight", shortLabel: "Flight", jumpP: 0.35, startP: 0.31, endP: 0.51 },
  { id: "car", label: "Car", shortLabel: "Car", jumpP: 0.535, startP: 0.51, endP: 0.575 },
  { id: "bus", label: "College Bus", shortLabel: "Bus", jumpP: 0.61, startP: 0.575, endP: 1.0 },
] as const;

const BUS_STOPS = [
  {
    id: "arya",
    code: "STOP 01",
    title: "ARYA",
    note: "Local AI assistant, wake-word recognition and home automation.",
    x: 2280,
    isFinal: false,
  },
  {
    id: "localai",
    code: "STOP 02",
    title: "Local AI / MediGuide",
    note: "MediGuide AI and on-device model inference.",
    x: 3240,
    isFinal: false,
  },
  {
    id: "backend",
    code: "STOP 03",
    title: "AI Reality Hackers Backend",
    note: "AI Reality Hackers event platform and evaluation backend.",
    x: 4200,
    isFinal: false,
  },
  {
    id: "esp32",
    code: "STOP 04",
    title: "ESP32",
    note: "Embedded systems and authorized Wi-Fi security experiments.",
    x: 5160,
    isFinal: false,
  },
  {
    id: "openwrt",
    code: "STOP 05",
    title: "Airtel AirFiber OpenWrt",
    note: "Airtel AirFiber AAP4221ZY firmware replacement with OpenWrt and ESP32 UART.",
    x: 6120,
    isFinal: false,
  },
  {
    id: "homelab",
    code: "STOP 06",
    title: "Linux & Homelab",
    note: "Debian, Docker Swarm, Jellyfin and self-hosted infrastructure.",
    x: 7080,
    isFinal: false,
  },
  {
    id: "niat",
    code: "FINAL DESTINATION",
    title: "NIAT / NSRIT",
    note: "Currently studying AI & ML and building real engineering systems.",
    x: 7940,
    isFinal: true,
  },
] as const;

const LED_ANNOUNCEMENTS = [
  "WELCOME ABOARD SGC EXPRESS • DEPARTING VISAKHAPATNAM • NEXT STOP: BIHAR",
  "SGC EXPRESS • VISAKHAPATNAM TO BIHAR • PURPOSE: SCHOOL EDUCATION • CLASSES 1–10",
  "NOW ARRIVING: BIHAR • CLASSES 1–10 • A NEW CHAPTER BEGINS",
] as const;

function renderBusStopPassengers(stopIndex: number) {
  const shirts = ["#2949DB", "#EC573B", "#F4D36C"];
  return [0, 1, 2].map((pi) => {
    const shirt = shirts[(stopIndex + pi) % shirts.length];
    return (
      <g key={pi} className={`j-pax j-pax-${pi}`}>
        {/* Natural walking legs anchored at hip joint (y = -12) */}
        <line
          className="j-leg-l"
          x1="-2"
          y1="-12"
          x2="-2"
          y2="0"
          stroke="#22211F"
          strokeWidth="2.8"
          strokeLinecap="round"
          style={{ transformOrigin: "-2px -12px" }}
        />
        <line
          className="j-leg-r"
          x1="2"
          y1="-12"
          x2="2"
          y2="0"
          stroke="#22211F"
          strokeWidth="2.8"
          strokeLinecap="round"
          style={{ transformOrigin: "2px -12px" }}
        />
        {/* Torso, Backpack & Head */}
        <rect x="-7.5" y="-26" width="3.5" height="10" rx="1.2" fill="#47443F" />
        <path
          d="M-5.5 -27 Q0 -29 5.5 -27 L6.5 -12 H-6.5 Z"
          fill={shirt}
          stroke="#22211F"
          strokeWidth="1.5"
        />
        <circle cx="0" cy="-35" r="5" fill="#22211F" />
      </g>
    );
  });
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smoothstep = (t: number) => {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
};
const ease = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

function LegIcon({ id }: { id: string }) {
  switch (id) {
    case "birth":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M9 20h6M10 10l1-6h2l1 6M8 20l2-10h4l2 10" />
          <circle cx="12" cy="3.5" r="1.2" fill="currentColor" />
        </svg>
      );
    case "rail":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="6" y="4" width="12" height="14" rx="3" />
          <path d="M6 12h12M9 15h.01M15 15h.01M8 18l-2 3M16 18l2 3" />
        </svg>
      );
    case "flight":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M3 13l18-5-7 7-2 5-3-4-6-3z" />
        </svg>
      );
    case "car":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M4 15v-3l3-4h10l3 4v3H4z" />
          <circle cx="7.5" cy="16.5" r="1.8" />
          <circle cx="16.5" cy="16.5" r="1.8" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="4" y="5" width="16" height="11" rx="2" />
          <path d="M4 11h16M8 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM16 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z" />
        </svg>
      );
  }
}

export function JourneyTrail() {
  const secRef = useRef<HTMLElement>(null);
  const stickRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLElement>(null);

  const [chapterIdx, setChapterIdx] = useState(0);
  const [activeLeg, setActiveLeg] = useState(0);
  const [railLedActive, setRailLedActive] = useState(false);
  const [ledMsgIdx, setLedMsgIdx] = useState(0);
  const [busLedActive, setBusLedActive] = useState(false);
  const [busLedMsg, setBusLedMsg] = useState(
    "NIAT / NSRIT SHUTTLE • APPROACHING STOP 01: ARYA"
  );
  const [activeStopIdx, setActiveStopIdx] = useState<number>(-1);
  const [passedStopsCount, setPassedStopsCount] = useState<number>(0);

  // Selector progress fill bars
  const legBarRefs = useRef<Array<HTMLElement | null>>([]);

  // Scene 1: Visakhapatnam Coast -> Train to Bihar
  const scTrainRef = useRef<HTMLDivElement>(null);
  const camTrainRef = useRef<HTMLDivElement>(null);
  const farTrainRef = useRef<HTMLDivElement>(null);
  const midTrainRef = useRef<HTMLDivElement>(null);
  const catTrainRef = useRef<SVGSVGElement>(null);
  const railStripRef = useRef<HTMLDivElement>(null);
  const fgTrainRef = useRef<HTMLDivElement>(null);
  const trainWrapRef = useRef<HTMLDivElement>(null);
  const trainBodyRef = useRef<SVGGElement>(null);
  const trainWheelRefs = useRef<Array<SVGGElement | null>>([]);
  const ticketRef = useRef<HTMLDivElement>(null);
  const hudRailRef = useRef<HTMLDivElement>(null);
  const railNextRef = useRef<HTMLElement>(null);
  const railProgFillRef = useRef<HTMLDivElement>(null);

  // Scene 2: Flight Back (Bihar -> Visakhapatnam)
  const iris1Ref = useRef<HTMLDivElement>(null);
  const scFlyRef = useRef<HTMLDivElement>(null);
  const camFlyRef = useRef<HTMLDivElement>(null);
  const duskGlowRef = useRef<HTMLDivElement>(null);
  const clFarRef = useRef<HTMLDivElement>(null);
  const clMidRef = useRef<HTMLDivElement>(null);
  const clNearRef = useRef<HTMLDivElement>(null);
  const groundFlyRef = useRef<HTMLDivElement>(null);
  const planeWrapRef = useRef<HTMLDivElement>(null);
  const planeBobRef = useRef<HTMLDivElement>(null);
  const planeGearRef = useRef<SVGGElement>(null);
  const planeTrailRef = useRef<HTMLDivElement>(null);
  const planeLandingLightsRef = useRef<SVGGElement>(null);
  const bpassRef = useRef<HTMLDivElement>(null);
  const hudFlyRef = useRef<HTMLDivElement>(null);
  const flyRouteArcRef = useRef<SVGPathElement>(null);
  const flyPlaneGlyphRef = useRef<SVGGElement>(null);
  const flyAltSparkRef = useRef<SVGPathElement>(null);
  const flyPhaseRef = useRef<HTMLElement>(null);
  const flyPctRef = useRef<HTMLElement>(null);
  const flyAltRef = useRef<HTMLElement>(null);

  // Scene 3: Continuous Road (Kurmannapalem Car -> NIAT/NSRIT Bus -> Sunset Horizon)
  const iris2Ref = useRef<HTMLDivElement>(null);
  const scRoadRef = useRef<HTMLDivElement>(null);
  const camRoadRef = useRef<HTMLDivElement>(null);
  const roadSkyRef = useRef<HTMLDivElement>(null);
  const roadCityRef = useRef<HTMLDivElement>(null);
  const roadMidRef = useRef<HTMLDivElement>(null);
  const roadMilestonesRef = useRef<HTMLDivElement>(null);
  const stopElRefs = useRef<Array<HTMLDivElement | null>>([]);
  const roadPaxRef = useRef<HTMLDivElement>(null);
  const paxGroupRefs = useRef<Array<SVGGElement | null>>([]);
  const roadTrafficRef = useRef<HTMLDivElement>(null);
  const roadLaneRef = useRef<HTMLDivElement>(null);
  const fgRoadRef = useRef<HTMLDivElement>(null);
  const carWrapRef = useRef<HTMLDivElement>(null);
  const carBodyRef = useRef<SVGGElement>(null);
  const carWheelRefs = useRef<Array<SVGGElement | null>>([]);
  const speedLinesRef = useRef<HTMLDivElement>(null);
  const hudCarRef = useRef<HTMLDivElement>(null);
  const carPctRef = useRef<HTMLElement>(null);
  const busWrapRef = useRef<HTMLDivElement>(null);
  const busBodyRef = useRef<SVGGElement>(null);
  const busWheelRefs = useRef<Array<SVGGElement | null>>([]);
  const busDoorLeftRef = useRef<SVGGElement>(null);
  const busDoorRightRef = useRef<SVGGElement>(null);
  const busDoorGlowRef = useRef<SVGGElement>(null);
  const busBrakeRef = useRef<SVGGElement>(null);
  const busTurnRef = useRef<SVGGElement>(null);
  const hudBusRef = useRef<HTMLDivElement>(null);
  const busStopBadgeRef = useRef<HTMLElement>(null);
  const busDoorBadgeRef = useRef<HTMLElement>(null);
  const sunsetGlowRef = useRef<HTMLDivElement>(null);
  const endingRef = useRef<HTMLDivElement>(null);
  const endingUnderlineRef = useRef<SVGPathElement>(null);

  const scrollToFraction = useCallback((targetP: number) => {
    const sec = secRef.current;
    if (!sec) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const secTop = sec.getBoundingClientRect().top + window.scrollY - 46;
    const span = Math.max(1, sec.offsetHeight - window.innerHeight);
    const destY = Math.round(secTop + span * clamp01(targetP));
    window.scrollTo({
      top: destY,
      behavior: reduce ? "auto" : "smooth",
    });
  }, []);

  useEffect(() => {
    const sec = secRef.current;
    const stick = stickRef.current;
    if (!sec || !stick) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lastIdx = -1;
    let lastLeg = -1;
    let lastLedOn = false;
    let lastLedIdx = -1;
    let lastBusLedOn = false;
    let lastBusLedMsg = "";
    let lastActiveStop = -2;
    let lastPassed = -1;
    let flyRouteLen = 190;
    if (flyRouteArcRef.current) {
      flyRouteLen = flyRouteArcRef.current.getTotalLength() || 190;
    }

    // Unified Synchronized GSAP Timeline for Act 3 Bus Stop Journey
    interface BusKinematics {
      busWorldX: number;
      camX: number;
      wheelDeg: number;
      doorOpen: number;
      brake: number;
      turn: number;
      pitch: number;
      boardStop: number;
      boardT: number;
      highlightStop: number;
      passedCount: number;
      exitT: number;
      finalEnd: number;
      isMoving: number;
      ledPhase: number;
    }

    let builtW = -1;
    let busTl: gsap.core.Timeline | null = null;
    let kin: BusKinematics = {
      busWorldX: 0,
      camX: 0,
      wheelDeg: 0,
      doorOpen: 0,
      brake: 0.18,
      turn: 0,
      pitch: 0,
      boardStop: -1,
      boardT: 0,
      highlightStop: -1,
      passedCount: 0,
      exitT: 0,
      finalEnd: 0,
      isMoving: 0,
      ledPhase: 0,
    };

    const getRoadGeom = () => {
      const W = stick.clientWidth || 1200;
      const isMob = W <= 820;
      const busW =
        busWrapRef.current?.offsetWidth ?? (isMob ? Math.min(304, W * 0.78) : Math.min(640, W * 0.54));
      const doorOffset = busW * (483 / 580);
      const parkLeft = isMob ? 10 : Math.round(Math.max(70, Math.min(125, W * 0.08)));
      const doorScreenX = parkLeft + doorOffset;
      const parkCam = (stopX: number) => stopX - doorScreenX;
      const carEndDist = Math.max(480, parkCam(BUS_STOPS[0].x) - (isMob ? 360 : 540));
      const travelShift = isMob
        ? Math.max(46, Math.round(W - (parkLeft + busW + 12)))
        : Math.min(340, Math.max(180, Math.round(W - (parkLeft + busW + 100))));
      return { W, isMob, busW, doorOffset, parkLeft, doorScreenX, parkCam, carEndDist, travelShift };
    };

    const rebuildBusTimeline = () => {
      const { parkCam, carEndDist, travelShift } = getRoadGeom();
      if (busTl) busTl.kill();

      const startCamX = carEndDist;
      const startBusWorldX = BUS_STOPS[0].x - 980;
      let wheelAcc = startBusWorldX * 1.15;

      kin = {
        busWorldX: startBusWorldX,
        camX: startCamX,
        wheelDeg: wheelAcc,
        doorOpen: 0,
        brake: 0.18,
        turn: 0,
        pitch: 0,
        boardStop: -1,
        boardT: 0,
        highlightStop: -1,
        passedCount: 0,
        exitT: 0,
        finalEnd: 0,
        isMoving: 1,
        ledPhase: 0,
      };

      const tl = gsap.timeline({ paused: true });
      let t = 0;

      // Approach Stop 01 (ARYA): Bus enters left, drives across road frame, brakes smoothly at boarding zone
      tl.set(kin, { isMoving: 1, highlightStop: -1, passedCount: 0, ledPhase: 0 }, t);
      wheelAcc += (BUS_STOPS[0].x - startBusWorldX) * 1.15;
      tl.to(
        kin,
        {
          busWorldX: BUS_STOPS[0].x,
          camX: parkCam(BUS_STOPS[0].x),
          wheelDeg: wheelAcc,
          duration: 1.5,
          ease: "power2.out",
        },
        t
      );
      tl.to(kin, { brake: 1, pitch: 0.9, duration: 0.5, ease: "power2.out" }, t + 1.0);
      t += 1.5;

      // Stops 01..06: Stop -> Open Doors -> Board Passengers -> Close Doors -> Flash Indicator -> Travel Across Road to Next Stop
      for (let k = 0; k < BUS_STOPS.length - 1; k++) {
        const curStopX = BUS_STOPS[k].x;
        const nxtStopX = BUS_STOPS[k + 1].x;
        const camA = parkCam(curStopX);
        const camB = parkCam(nxtStopX);
        const distWorld = nxtStopX - curStopX;

        tl.set(
          kin,
          {
            isMoving: 0,
            highlightStop: k,
            boardStop: k,
            boardT: 0,
            passedCount: k,
            ledPhase: 10 + k,
          },
          t
        );
        // Parked & wheels 100% locked -> open doors smoothly
        tl.to(kin, { pitch: 0, doorOpen: 1, duration: 0.55, ease: "power2.out" }, t);
        // Passengers walk toward open doorway & board behind bus body
        tl.to(kin, { boardT: 1, duration: 0.95, ease: "power1.inOut" }, t + 0.55);
        // Doors close completely BEFORE any indicator or motion
        tl.to(kin, { doorOpen: 0, duration: 0.5, ease: "power2.inOut" }, t + 1.5);
        // Brake released, turn signal flashes before pullout
        tl.set(kin, { brake: 0.18, passedCount: k + 1, ledPhase: 20 + k }, t + 2.0);
        tl.to(kin, { turn: 1, duration: 0.3, ease: "none" }, t + 2.0);

        // Actual forward travel across the screen + road parallax + spinning wheels
        const dStart = t + 2.3;
        const dDur = 2.4;
        const midStopWorldX = curStopX + distWorld * 0.48;
        const midCamX = Math.min(camB - 60, (camA + distWorld * 0.48) - travelShift);
        wheelAcc += distWorld * 1.3;

        tl.set(kin, { isMoving: 1, highlightStop: -1 }, dStart);
        tl.to(
          kin,
          {
            busWorldX: midStopWorldX,
            camX: midCamX,
            duration: 1.1,
            ease: "power2.in",
          },
          dStart
        );
        tl.to(
          kin,
          {
            busWorldX: nxtStopX,
            camX: camB,
            duration: 1.3,
            ease: "power2.out",
          },
          dStart + 1.1
        );
        tl.to(kin, { wheelDeg: wheelAcc, duration: dDur, ease: "power2.inOut" }, dStart);
        tl.to(kin, { pitch: -0.75, duration: 0.6, ease: "power2.out" }, dStart);
        tl.to(kin, { turn: 0, duration: 0.25 }, dStart + 0.65);
        tl.to(kin, { brake: 1, pitch: 0.9, duration: 0.65, ease: "power2.in" }, dStart + dDur - 0.65);

        t = dStart + dDur;
      }

      // FINAL STOP (NIAT / NSRIT — Final Destination): Park, Open Doors PERMANENTLY, Exit Passengers
      const finalIdx = BUS_STOPS.length - 1;
      tl.set(
        kin,
        {
          isMoving: 0,
          highlightStop: finalIdx,
          passedCount: finalIdx,
          ledPhase: 30,
        },
        t
      );
      tl.to(kin, { pitch: 0, doorOpen: 1, brake: 0.35, duration: 0.6, ease: "power2.out" }, t);
      tl.to(kin, { exitT: 1, duration: 0.95, ease: "power1.out" }, t + 0.6);
      tl.to(kin, { finalEnd: 1, duration: 1.25, ease: "power2.out" }, t + 1.55);
      // Hold final parked & open-door destination composition clearly before leaving #journey
      tl.to({}, { duration: 1.0 }, t + 2.8);

      busTl = tl;
      builtW = stick.clientWidth || 1200;
    };

    const applyIris = (
      scene: HTMLDivElement | null,
      ring: HTMLDivElement | null,
      t: number,
      cx: number,
      cy: number,
      W: number,
      H: number
    ) => {
      if (!scene || !ring) return;
      if (t <= 0) {
        scene.style.clipPath = "circle(0px at 0 0)";
        ring.style.opacity = "0";
        return;
      }
      if (t >= 1) {
        scene.style.clipPath = "none";
        ring.style.opacity = "0";
        return;
      }
      const maxR = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) * 1.06;
      const r = ease(t) * maxR;
      scene.style.clipPath = `circle(${r.toFixed(1)}px at ${cx.toFixed(0)}px ${cy.toFixed(0)}px)`;
      ring.style.opacity = (1 - Math.abs(t - 0.5) * 1.15).toFixed(2);
      ring.style.width = `${(r * 2).toFixed(0)}px`;
      ring.style.height = `${(r * 2).toFixed(0)}px`;
      ring.style.left = `${(cx - r).toFixed(0)}px`;
      ring.style.top = `${(cy - r).toFixed(0)}px`;
    };

    const setProgress = (rawP: number) => {
      const p = clamp01(rawP);
      const W = stick.clientWidth || 1200;
      const H = stick.clientHeight || 720;
      const isMob = W <= 820;

      // Discrete Chapter state
      let nextIdx = 0;
      if (p < 0.09) nextIdx = 0;
      else if (p < 0.31) nextIdx = 1;
      else if (p < 0.51) nextIdx = 2;
      else if (p < 0.575) nextIdx = 3;
      else if (p < 0.935) nextIdx = 4;
      else nextIdx = 5;

      if (nextIdx !== lastIdx) {
        lastIdx = nextIdx;
        setChapterIdx(nextIdx);
      }

      const nextLeg = CHAPTERS[nextIdx]?.leg ?? 0;
      if (nextLeg !== lastLeg) {
        lastLeg = nextLeg;
        setActiveLeg(nextLeg);
      }

      // Update selector leg progress fills directly in DOM (zero React re-renders!)
      JOURNEY_LEGS.forEach((leg, i) => {
        const bar = legBarRefs.current[i];
        if (!bar) return;
        const lf = clamp01((p - leg.startP) / Math.max(0.01, leg.endP - leg.startP));
        bar.style.transform = `scaleX(${lf.toFixed(3)})`;
      });

      if (storyRef.current) {
        const endFade = 1 - clamp01((p - 0.905) / 0.025);
        storyRef.current.style.opacity = endFade.toFixed(3);
      }

      const r1 = clamp01((p - 0.285) / 0.036); // Finishes by p=0.321 before Boarding Pass opens
      const r2 = clamp01((p - 0.495) / 0.035); // Finishes by p=0.530 cleanly into Car scene

      if (scTrainRef.current) {
        scTrainRef.current.style.visibility = r1 >= 1 ? "hidden" : "visible";
        scTrainRef.current.style.pointerEvents = r1 >= 1 ? "none" : "auto";
      }
      if (scFlyRef.current) {
        scFlyRef.current.style.visibility = r1 > 0 && r2 < 1 ? "visible" : "hidden";
        scFlyRef.current.style.pointerEvents = r1 > 0 && r2 < 1 ? "auto" : "none";
      }
      if (scRoadRef.current) {
        scRoadRef.current.style.visibility = r2 > 0 ? "visible" : "hidden";
        scRoadRef.current.style.pointerEvents = r2 > 0 ? "auto" : "none";
      }

      const nextLedOn = r1 < 1 && p >= 0.14;
      if (nextLedOn !== lastLedOn) {
        lastLedOn = nextLedOn;
        setRailLedActive(nextLedOn);
      }

      // ================================================================
      // ACT 1 (0.00 -> 0.32): VIZAG BIRTH -> RAILWAY TICKET -> TRAIN TO BIHAR
      // ================================================================
      let iris1X = W * 0.56;
      let iris1Y = H * 0.64;

      if (r1 < 1) {
        const ticketVis =
          p >= 0.085
            ? (1 - clamp01((p - 0.142) / 0.032)) * smoothstep((p - 0.085) / 0.012)
            : 0;
        const ticketLift = clamp01((p - 0.142) / 0.032);
        if (ticketRef.current) {
          ticketRef.current.style.opacity = ticketVis.toFixed(3);
          ticketRef.current.style.transform = `translate3d(-50%, calc(-50% - ${(ticketLift * 95).toFixed(1)}vh), 0) rotate(${(-ticketLift * 10).toFixed(2)}deg)`;
          ticketRef.current.style.pointerEvents = ticketVis > 0.35 ? "auto" : "none";
        }

        const railHudVis = clamp01((p - 0.15) / 0.038) * (1 - clamp01((p - 0.285) / 0.025));
        if (hudRailRef.current) {
          hudRailRef.current.style.opacity = railHudVis.toFixed(3);
          hudRailRef.current.style.pointerEvents = railHudVis > 0.3 ? "auto" : "none";
        }

        const panT = clamp01((p - 0.145) / 0.155) * 0.92 + clamp01(p / 0.09) * 0.08;
        const panSpan = isMob ? 2450 : Math.max(2200, 4450 - W);
        const off = ease(panT) * panSpan;

        const nextLedIdx = panT < 0.38 ? 0 : panT < 0.82 ? 1 : 2;
        if (nextLedIdx !== lastLedIdx) {
          lastLedIdx = nextLedIdx;
          setLedMsgIdx(nextLedIdx);
        }
        if (railNextRef.current) {
          railNextRef.current.textContent =
            panT >= 0.86 ? "ARRIVED · BIHAR (CLASSES 1–10)" : "NEXT STOP · BIHAR (CLASSES 1–10)";
        }
        if (railProgFillRef.current) {
          railProgFillRef.current.style.transform = `scaleX(${clamp01(panT).toFixed(3)})`;
        }

        if (camTrainRef.current && !reduce) {
          const z = 1 + Math.sin(panT * Math.PI) * (isMob ? 0.015 : 0.032);
          const camY = -Math.sin(panT * Math.PI) * (isMob ? 4 : 9);
          camTrainRef.current.style.transform = `translate3d(0, ${camY.toFixed(1)}px, 0) scale(${z.toFixed(4)})`;
        }

        if (farTrainRef.current) {
          farTrainRef.current.style.transform = `translate3d(${(-off * 0.28).toFixed(1)}px, 0, 0)`;
        }
        if (midTrainRef.current) {
          midTrainRef.current.style.transform = `translate3d(${(-off * 0.88).toFixed(1)}px, 0, 0)`;
        }
        if (catTrainRef.current) {
          catTrainRef.current.style.transform = `translate3d(${(-off * 1.02).toFixed(1)}px, 0, 0)`;
        }
        if (railStripRef.current) {
          railStripRef.current.style.transform = `translate3d(${(-((off * 1.55) % 48)).toFixed(1)}px, 0, 0)`;
        }
        if (fgTrainRef.current) {
          fgTrainRef.current.style.transform = `translate3d(${(-off * 2.1).toFixed(1)}px, 0, 0)`;
        }

        const centerT = clamp01((p - 0.125) / 0.08);
        const exitT = clamp01((p - 0.25) / 0.06);
        const startShift = isMob ? 0 : -110;
        const exitShift = isMob ? 74 : 190;
        const trainX = lerp(startShift, 0, ease(centerT)) + ease(exitT) * exitShift;

        if (trainWrapRef.current) {
          trainWrapRef.current.style.transform = `translate3d(${trainX.toFixed(1)}px, 0, 0)`;
          iris1X = trainWrapRef.current.offsetLeft + trainWrapRef.current.offsetWidth * 0.65 + trainX;
          iris1Y = trainWrapRef.current.offsetTop + trainWrapRef.current.offsetHeight * 0.52;
        }
        if (trainBodyRef.current) {
          const heave = Math.sin(off * 0.05) * 0.9;
          trainBodyRef.current.setAttribute("transform", `translate(0 ${heave.toFixed(2)})`);
        }
        const wheelDeg = off * 1.85;
        trainWheelRefs.current.forEach((w) => {
          if (w) w.style.transform = `rotate(${wheelDeg.toFixed(1)}deg)`;
        });
      }

      applyIris(scFlyRef.current, iris1Ref.current, r1, iris1X, iris1Y, W, H);

      // ================================================================
      // ACT 2 (0.31 -> 0.52): FLIGHT HOME (BIHAR -> VISAKHAPATNAM)
      // ================================================================
      let iris2X = W * 0.52;
      let iris2Y = H * 0.64;

      if (r1 > 0 && r2 < 1) {
        const f = clamp01((p - 0.36) / 0.15);
        const passLift = clamp01((p - 0.354) / 0.035);

        if (bpassRef.current) {
          const bpVis = 1 - passLift;
          bpassRef.current.style.opacity = bpVis.toFixed(3);
          bpassRef.current.style.transform = `translate3d(-50%, calc(-50% - ${(passLift * 105).toFixed(1)}vh), 0) rotate(${(-passLift * 12).toFixed(2)}deg)`;
          bpassRef.current.style.pointerEvents = bpVis > 0.35 ? "auto" : "none";
        }

        if (hudFlyRef.current) {
          const flyHudVis = clamp01((f - 0.02) / 0.08) * (1 - clamp01((f - 0.96) / 0.04));
          hudFlyRef.current.style.opacity = flyHudVis.toFixed(3);
        }

        const climb = ease(clamp01((f - 0.05) / 0.22));
        const desc = ease(clamp01((f - 0.72) / 0.22));
        const alt = climb * (1 - desc);

        if (camFlyRef.current && !reduce) {
          const flyScale = 1.04 - alt * (isMob ? 0.03 : 0.07);
          camFlyRef.current.style.transform = `scale(${flyScale.toFixed(4)})`;
        }

        if (duskGlowRef.current) {
          duskGlowRef.current.style.opacity = (Math.sin(Math.PI * f) * 0.9).toFixed(3);
        }
        if (clFarRef.current) {
          clFarRef.current.style.transform = `translate3d(${(-f * (isMob ? 950 : 1500)).toFixed(1)}px, ${(alt * 30).toFixed(1)}px, 0)`;
        }
        if (clMidRef.current) {
          clMidRef.current.style.transform = `translate3d(${(-f * (isMob ? 1900 : 2900)).toFixed(1)}px, ${(alt * 86).toFixed(1)}px, 0)`;
        }
        if (clNearRef.current) {
          clNearRef.current.style.transform = `translate3d(${(-f * (isMob ? 2900 : 4600)).toFixed(1)}px, ${(alt * 50).toFixed(1)}px, 0)`;
          clNearRef.current.style.opacity = (clamp01((alt - 0.32) / 0.34) * 0.92).toFixed(2);
        }
        if (groundFlyRef.current) {
          const gSpan = isMob ? 3550 : Math.max(2400, 4500 - W);
          groundFlyRef.current.style.transform = `translate3d(${(-f * gSpan).toFixed(1)}px, ${(alt * (isMob ? 160 : 200)).toFixed(1)}px, 0)`;
        }

        const planeEl = planeWrapRef.current;
        if (planeEl) {
          const pw = planeEl.offsetWidth || (isMob ? 290 : 480);
          const ph = planeEl.offsetHeight || (isMob ? 106 : 160);
          let y: number;
          if (isMob && H > 460) {
            const hudH = hudFlyRef.current?.offsetHeight || 86;
            const hudSafeBottom = 64 + hudH + 22; // Clears Flight HUD + rotation pitch + bottom dock
            const groundBase = Math.max(hudSafeBottom, Math.min(232, H * 0.29));
            const groundY = H - groundBase - ph * 0.96;
            const cruiseY = Math.max(158, Math.min(groundY - 42, H * 0.28));
            y = lerp(groundY, cruiseY, alt);
          } else {
            const runwayFloorFromBottom = isMob ? 148 : 150;
            const groundY = H - runwayFloorFromBottom - ph * 0.62;
            const cruiseY = isMob ? H * 0.34 : H * 0.35;
            y = lerp(groundY, cruiseY, alt);
          }

          let pitch =
            -11.5 * smoothstep((f - 0.04) / 0.06) * (1 - smoothstep((f - 0.22) / 0.09));
          if (f > 0.68) {
            pitch =
              4.8 * smoothstep((f - 0.68) / 0.07) * (1 - smoothstep((f - 0.88) / 0.06)) -
              3.8 * smoothstep((f - 0.89) / 0.04) * (1 - smoothstep((f - 0.96) / 0.03));
          }

          planeEl.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) rotate(${pitch.toFixed(2)}deg)`;
          iris2X = planeEl.offsetLeft + pw * 0.56;
          iris2Y = y + ph * 0.6;
        }

        // Retract landing gear after takeoff & deploy before Vizag landing
        if (planeGearRef.current) {
          const gearDeployed = clamp01(
            1 - clamp01((f - 0.14) / 0.05) + clamp01((f - 0.78) / 0.05)
          );
          planeGearRef.current.setAttribute(
            "transform",
            `translate(0 ${(24 * (1 - gearDeployed)).toFixed(1)}) scale(1 ${gearDeployed.toFixed(3)})`
          );
          planeGearRef.current.style.opacity = gearDeployed.toFixed(2);
        }

        // Landing lights shine cleanly during takeoff, approach, and landing
        if (planeLandingLightsRef.current) {
          const landingGlow = clamp01(1 - (alt - 0.08) / 0.34);
          planeLandingLightsRef.current.style.opacity = landingGlow.toFixed(2);
        }

        if (planeTrailRef.current) {
          planeTrailRef.current.style.opacity = clamp01((alt - 0.20) / 0.38).toFixed(2);
        }

        // Simulated telemetry HUD updates (explicitly labeled Illustrative)
        if (flyPhaseRef.current) {
          const phaseLabel =
            f <= 0.03
              ? "BOARDING"
              : f < 0.12
                ? "TAKEOFF ROLL"
                : f < 0.28
                  ? "CLIMB"
                  : f < 0.72
                    ? "CRUISE"
                    : f < 0.90
                      ? "DESCENT"
                      : f < 0.97
                        ? "FINAL FLARE"
                        : "LANDED";
          flyPhaseRef.current.textContent = phaseLabel;
        }
        if (flyPctRef.current) {
          flyPctRef.current.textContent = `${Math.round(f * 100)}%`;
        }
        if (flyAltRef.current) {
          const simAlt = Math.round((alt * 28000) / 100) * 100;
          flyAltRef.current.textContent = `~${simAlt.toLocaleString("en-IN")} ft`;
        }
        if (flyAltSparkRef.current) {
          flyAltSparkRef.current.style.strokeDashoffset = (1 - f).toFixed(3);
        }
        if (flyRouteArcRef.current && flyPlaneGlyphRef.current) {
          const d = f * flyRouteLen;
          const pt = flyRouteArcRef.current.getPointAtLength(d);
          const pt2 = flyRouteArcRef.current.getPointAtLength(Math.min(flyRouteLen, d + 1));
          const ang = (Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * 180) / Math.PI;
          flyPlaneGlyphRef.current.setAttribute(
            "transform",
            `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)}) rotate(${ang.toFixed(1)})`
          );
        }
      }

      applyIris(scRoadRef.current, iris2Ref.current, r2, iris2X, iris2Y, W, H);

      // ================================================================
      // ACT 3 (0.51 -> 1.00): KURMANNAPALEM CAR -> GSAP SYNCHRONIZED BUS STOPS -> NIAT / NSRIT
      // ================================================================
      const nextBusLedOn = r2 > 0 && p >= 0.57 && p <= 0.995;
      if (nextBusLedOn !== lastBusLedOn) {
        lastBusLedOn = nextBusLedOn;
        setBusLedActive(nextBusLedOn);
      }

      if (r2 > 0) {
        if (!busTl || Math.abs(builtW - W) > 2) {
          rebuildBusTimeline();
        }
        const { doorOffset, carEndDist } = getRoadGeom();
        const roadP = clamp01((p - 0.51) / 0.49);

        let roadDist = 0;
        let busScreenLeft = -900;
        let wheelDeg = 0;
        let doorOpenT = 0;
        let brakeLevel = 0.18;
        let turnSignalOn = false;
        let busPitch = 0;
        let isBusMoving = false;
        let curHighlightStop = -1;
        let curPassed = 0;
        let boardStop = -1;
        let boardT = 0;
        let exitT = 0;
        let finalEndT = 0;
        let ledMsg = "NIAT / NSRIT SHUTTLE • APPROACHING STOP 01: ARYA";
        let stopBadgeText = "NEXT STOP · 01 ARYA";
        let doorBadgeText = "DOORS · CLOSED";

        if (roadP < 0.125) {
          // Chapter 4: Car driving Sri Chaitanya, Kurmannapalem leg
          const u = roadP / 0.125;
          roadDist = ease(u) * carEndDist;
          if (busTl) busTl.progress(0);
          busScreenLeft = kin.busWorldX - doorOffset - roadDist;
        } else {
          // Chapter 5 + Final Stop: ONE Synchronized GSAP Timeline
          const busU = clamp01((roadP - 0.125) / 0.875);
          if (busTl) busTl.progress(busU);

          roadDist = kin.camX;
          busScreenLeft = kin.busWorldX - doorOffset - kin.camX;
          wheelDeg = kin.wheelDeg;
          doorOpenT = kin.doorOpen;
          brakeLevel = kin.brake;
          turnSignalOn = kin.turn > 0.25;
          busPitch = kin.pitch;
          isBusMoving = kin.isMoving > 0.5;
          curHighlightStop = Math.round(kin.highlightStop);
          curPassed = Math.round(kin.passedCount);
          boardStop = Math.round(kin.boardStop);
          boardT = kin.boardT;
          exitT = kin.exitT;
          finalEndT = kin.finalEnd;

          const lp = Math.round(kin.ledPhase);
          if (lp === 0) {
            ledMsg = "NIAT / NSRIT SHUTTLE • APPROACHING STOP 01: ARYA";
            stopBadgeText = "NEXT STOP · 01 ARYA";
          } else if (lp >= 10 && lp < 20) {
            const idx = lp - 10;
            const s = BUS_STOPS[idx];
            const nxt = BUS_STOPS[idx + 1];
            ledMsg = `${s.code}: ${s.title} • BOARDING PASSENGERS • NEXT: ${nxt.title}`;
            stopBadgeText = `${s.code} · ${s.title}`;
          } else if (lp >= 20 && lp < 30) {
            const idx = lp - 20;
            const nxt = BUS_STOPS[idx + 1];
            ledMsg = nxt.isFinal
              ? "ALL PROJECT STOPS COMPLETE • EN ROUTE TO NIAT / NSRIT CAMPUS"
              : `EN ROUTE • NEXT STOP: ${nxt.code} ${nxt.title}`;
            stopBadgeText = nxt.isFinal ? "NEXT · NIAT / NSRIT" : `NEXT · ${nxt.code} ${nxt.title}`;
          } else if (lp >= 30) {
            ledMsg = "NIAT / NSRIT — FINAL DESTINATION • DOORS OPEN • PASSENGERS EXITING";
            stopBadgeText = "FINAL STOP · NIAT / NSRIT";
          }

          doorBadgeText =
            doorOpenT > 0.72
              ? lp >= 30
                ? "DOORS · OPEN (PARKED)"
                : "DOORS · OPEN"
              : doorOpenT > 0.05
                ? "DOORS · CYCLING"
                : "DOORS · CLOSED";
        }

        if (curHighlightStop !== lastActiveStop) {
          lastActiveStop = curHighlightStop;
          setActiveStopIdx(curHighlightStop);
        }
        if (curPassed !== lastPassed) {
          lastPassed = curPassed;
          setPassedStopsCount(curPassed);
        }
        if (ledMsg !== lastBusLedMsg) {
          lastBusLedMsg = ledMsg;
          setBusLedMsg(ledMsg);
        }
        if (busStopBadgeRef.current) busStopBadgeRef.current.textContent = stopBadgeText;
        if (busDoorBadgeRef.current) busDoorBadgeRef.current.textContent = doorBadgeText;

        if (camRoadRef.current && !reduce) {
          const roadScale = 1 + Math.sin(roadP * Math.PI * 0.72) * (isMob ? 0.012 : 0.022) - finalEndT * 0.015;
          camRoadRef.current.style.transform = `scale(${roadScale.toFixed(4)})`;
        }

        // Multi-layer world parallax synchronized cleanly with roadDist
        if (roadSkyRef.current) {
          roadSkyRef.current.style.transform = `translate3d(${(-roadDist * 0.12).toFixed(1)}px, 0, 0)`;
        }
        if (roadCityRef.current) {
          roadCityRef.current.style.transform = `translate3d(${(-roadDist * 0.34).toFixed(1)}px, 0, 0)`;
        }
        if (roadMidRef.current) {
          roadMidRef.current.style.transform = `translate3d(${(-roadDist).toFixed(1)}px, 0, 0)`;
        }
        if (roadMilestonesRef.current) {
          roadMilestonesRef.current.style.transform = `translate3d(${(-roadDist).toFixed(1)}px, 0, 0)`;
        }
        if (roadPaxRef.current) {
          roadPaxRef.current.style.transform = `translate3d(${(-roadDist).toFixed(1)}px, 0, 0)`;
        }
        if (roadTrafficRef.current) {
          roadTrafficRef.current.style.transform = `translate3d(${(-roadDist * 1.38).toFixed(1)}px, 0, 0)`;
        }
        if (roadLaneRef.current) {
          roadLaneRef.current.style.transform = `translate3d(${(-((roadDist * 1.35) % 120)).toFixed(1)}px, 0, 0)`;
        }
        if (fgRoadRef.current) {
          fgRoadRef.current.style.transform = `translate3d(${(-roadDist * 1.85).toFixed(1)}px, 0, 0)`;
        }
        if (sunsetGlowRef.current) {
          sunsetGlowRef.current.style.opacity = clamp01(finalEndT * 0.95).toFixed(2);
        }

        // Car HUD (Ch 4)
        const carHudVis = clamp01((roadP - 0.01) / 0.025) * (1 - clamp01((roadP - 0.12) / 0.025));
        if (hudCarRef.current) {
          hudCarRef.current.style.opacity = carHudVis.toFixed(3);
        }
        if (carPctRef.current) {
          carPctRef.current.textContent = `${Math.round(clamp01(roadP / 0.125) * 100)}%`;
        }

        // Bus HUD stays clear of Final Destination headline
        const busHudVis = clamp01((roadP - 0.135) / 0.03) * (1 - clamp01(finalEndT * 1.35));
        if (hudBusRef.current) {
          hudBusRef.current.style.opacity = busHudVis.toFixed(3);
          hudBusRef.current.style.pointerEvents = busHudVis > 0.3 ? "auto" : "none";
        }

        // Car animation & exit (Ch 4)
        const carExitT = clamp01((roadP - 0.105) / 0.055);
        const carShiftX = ease(carExitT) * (W + 460);
        if (carWrapRef.current) {
          carWrapRef.current.style.transform = `translate3d(${carShiftX.toFixed(1)}px, 0, 0)`;
          carWrapRef.current.style.opacity = carExitT >= 0.98 ? "0" : "1";
        }
        if (carBodyRef.current) {
          const bounce = Math.sin(roadDist * 0.055) * 0.8;
          const accelPitch = -carExitT * 1.4;
          carBodyRef.current.setAttribute(
            "transform",
            `translate(0 ${bounce.toFixed(2)}) rotate(${accelPitch.toFixed(2)} 180 110)`
          );
        }
        const carWheelDeg = (roadDist + carShiftX * 0.6) * 2.1;
        carWheelRefs.current.forEach((w) => {
          if (w) w.style.transform = `rotate(${carWheelDeg.toFixed(1)}deg)`;
        });
        if (speedLinesRef.current) {
          const speedVis =
            carExitT > 0.05 && carExitT < 0.95 ? 0.68 : roadP > 0.02 && roadP < 0.105 ? 0.36 : 0;
          speedLinesRef.current.style.opacity = String(speedVis);
        }

        // NIAT / NSRIT College Bus wrapper moves across the frame in sync with world position
        if (busWrapRef.current) {
          busWrapRef.current.style.transform = `translate3d(${busScreenLeft.toFixed(1)}px, 0, 0)`;
          busWrapRef.current.style.opacity = roadP < 0.12 ? "0" : "1";
        }
        if (busBodyRef.current) {
          const heave = isBusMoving ? Math.sin(roadDist * 0.045) * 0.9 : 0;
          busBodyRef.current.setAttribute(
            "transform",
            `translate(0 ${heave.toFixed(2)}) rotate(${busPitch.toFixed(2)} 290 140)`
          );
        }
        // Wheels spin strictly proportionally to GSAP wheelDeg (dead still while parked at every stop!)
        busWheelRefs.current.forEach((w) => {
          if (w) w.style.transform = `rotate(${wheelDeg.toFixed(1)}deg)`;
        });

        // Physical folding doors + stairwell illumination
        if (busDoorLeftRef.current) {
          busDoorLeftRef.current.style.transform = `translateX(${(-doorOpenT * 14).toFixed(2)}px) scaleX(${(1 - doorOpenT * 0.72).toFixed(3)})`;
        }
        if (busDoorRightRef.current) {
          busDoorRightRef.current.style.transform = `translateX(${(doorOpenT * 14).toFixed(2)}px) scaleX(${(1 - doorOpenT * 0.72).toFixed(3)})`;
        }
        if (busDoorGlowRef.current) {
          busDoorGlowRef.current.style.opacity = doorOpenT.toFixed(2);
        }
        if (busBrakeRef.current) {
          busBrakeRef.current.style.opacity = brakeLevel.toFixed(2);
        }
        if (busTurnRef.current) {
          const blink = turnSignalOn ? (Math.sin(roadP * 320) > -0.15 ? 1 : 0.22) : 0;
          busTurnRef.current.style.opacity = blink.toFixed(2);
        }

        // Boarding (Stops 01..06) & Exiting (Final Stop 07 NIAT/NSRIT) Passengers on Pavement + Open Door Mask
        const pavementY = isMob ? -72 : -56;
        const startOffset = isMob ? 34 : 148;
        const paxSpacing = isMob ? 22 : 28;
        const curbEdgeX = isMob ? 12 : 18;
        const maskedInsideX = isMob ? -26 : -32;

        paxGroupRefs.current.forEach((grp, sIdx) => {
          if (!grp) return;
          const paxNodes = grp.querySelectorAll<SVGGElement>(".j-pax");
          const isFinal = BUS_STOPS[sIdx].isFinal;

          const setLegs = (pax: SVGGElement, strideRad: number, ampDeg: number) => {
            const legL = pax.querySelector<SVGLineElement>(".j-leg-l");
            const legR = pax.querySelector<SVGLineElement>(".j-leg-r");
            const deg = Math.sin(strideRad) * ampDeg;
            if (legL) legL.style.transform = `rotate(${deg.toFixed(1)}deg)`;
            if (legR) legR.style.transform = `rotate(${(-deg).toFixed(1)}deg)`;
          };

          paxNodes.forEach((pax, pi) => {
            if (!isFinal) {
              if (sIdx < curPassed) {
                // Already boarded inside masked bus body
                pax.style.transform = `translate(${maskedInsideX}px, -4px) scale(0.86)`;
                setLegs(pax, 0, 0);
              } else if (sIdx === boardStop) {
                // Staggered one-by-one boarding while bus stopped & doors open
                const pProg = clamp01((boardT - pi * 0.22) / 0.56);
                const fromX = startOffset + pi * paxSpacing;
                let curX = fromX;
                let curY = pavementY;
                let sc = 1;
                let walkAmp = 0;

                if (pProg <= 0.001) {
                  curX = fromX;
                  curY = pavementY;
                  walkAmp = 0;
                } else if (pProg < 0.62) {
                  // Phase 1: Walk across pavement behind curb toward boarding pad
                  const u = pProg / 0.62;
                  curX = lerp(fromX, curbEdgeX, ease(u));
                  curY = pavementY - Math.abs(Math.sin(pProg * Math.PI * 8)) * 2.5;
                  walkAmp = 26;
                } else if (pProg < 0.84) {
                  // Phase 2: Step down curb into aligned open bus doorway
                  const u = (pProg - 0.62) / 0.22;
                  curX = lerp(curbEdgeX, -2, ease(u));
                  curY = lerp(pavementY, -4, ease(u));
                  sc = lerp(1, 0.88, u);
                  walkAmp = 22;
                } else {
                  // Phase 3: Enter doorway & clip cleanly behind left door pillar inside bus
                  const u = (pProg - 0.84) / 0.16;
                  curX = lerp(-2, maskedInsideX, ease(u));
                  curY = -4;
                  sc = 0.86;
                  walkAmp = 14;
                }

                pax.style.opacity = "1";
                pax.style.transform = `translate(${curX.toFixed(1)}px, ${curY.toFixed(1)}px) scale(${sc.toFixed(2)})`;
                setLegs(pax, pProg * Math.PI * 8, reduce ? 0 : walkAmp);
              } else {
                // Waiting safely on the pavement directly in front of the shelter
                const waitX = startOffset + pi * paxSpacing;
                pax.style.opacity = "1";
                pax.style.transform = `translate(${waitX}px, ${pavementY}px) scale(1)`;
                setLegs(pax, 0, 0);
              }
            } else {
              // FINAL STOP (NIAT / NSRIT): Exit out through open doorway & step UP onto campus pavement
              if (exitT <= 0.01) {
                pax.style.opacity = "1";
                pax.style.transform = `translate(${maskedInsideX}px, -4px) scale(0.86)`;
                setLegs(pax, 0, 0);
              } else {
                const eProg = clamp01((exitT - pi * 0.2) / 0.6);
                const destX = startOffset + pi * paxSpacing;
                let curX = maskedInsideX;
                let curY = -4;
                let sc = 0.86;
                let walkAmp = 0;

                if (eProg < 0.2) {
                  // Emerge from behind door frame onto bus step
                  const u = eProg / 0.2;
                  curX = lerp(maskedInsideX, 0, ease(u));
                  curY = -4;
                  sc = 0.88;
                  walkAmp = 18;
                } else if (eProg < 0.44) {
                  // Step off bus onto campus pavement curb
                  const u = (eProg - 0.2) / 0.24;
                  curX = lerp(0, curbEdgeX + 8, ease(u));
                  curY = lerp(-4, pavementY, ease(u));
                  sc = lerp(0.88, 1, u);
                  walkAmp = 24;
                } else {
                  // Walk safely along NIAT / NSRIT campus pavement
                  const u = (eProg - 0.44) / 0.56;
                  curX = lerp(curbEdgeX + 8, destX, ease(u));
                  curY = pavementY - (u < 0.99 ? Math.abs(Math.sin(eProg * Math.PI * 8)) * 2.5 : 0);
                  sc = 1;
                  walkAmp = u < 0.98 ? 24 : 0;
                }

                pax.style.opacity = "1";
                pax.style.transform = `translate(${curX.toFixed(1)}px, ${curY.toFixed(1)}px) scale(${sc.toFixed(2)})`;
                setLegs(pax, eProg * Math.PI * 8, reduce ? 0 : walkAmp);
              }
            }
          });
        });

        // Final Stop Transition: Keep NIAT/NSRIT card visible on arrival, then crossfade cleanly into Ending Message
        const finalIdx = BUS_STOPS.length - 1;
        const finalCardEl = stopElRefs.current[finalIdx]?.querySelector<HTMLElement>(".j-ms-card");
        if (finalCardEl) {
          if (finalEndT > 0.001) {
            const cardOut = ease(clamp01(finalEndT / 0.42));
            finalCardEl.style.transition = "none";
            finalCardEl.style.opacity = Math.max(0, 1 - cardOut).toFixed(3);
            finalCardEl.style.transform = `translateY(${(-6 - cardOut * 16).toFixed(1)}px) scale(${(1.03 - cardOut * 0.05).toFixed(3)})`;
          } else {
            finalCardEl.style.transition = "";
            finalCardEl.style.opacity = "";
            finalCardEl.style.transform = "";
          }
        }

        // Final Destination Headline ("Destination reached — the journey continues.") enters only after card clears
        const endShow = ease(clamp01((finalEndT - 0.42) / 0.58));
        if (endingRef.current) {
          endingRef.current.style.opacity = endShow.toFixed(3);
          endingRef.current.style.transform = `translate3d(0, ${((1 - endShow) * 18).toFixed(1)}px, 0)`;
        }
        if (endingUnderlineRef.current) {
          const len = endingUnderlineRef.current.getTotalLength();
          endingUnderlineRef.current.style.strokeDasharray = `${len}`;
          endingUnderlineRef.current.style.strokeDashoffset = `${(len * (1 - endShow)).toFixed(1)}`;
        }
      }

      if (reduce && planeBobRef.current) {
        planeBobRef.current.style.animation = "none";
      }
    };

    const st = ScrollTrigger.create({
      trigger: sec,
      start: "top 46px",
      end: "bottom bottom",
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: (self) => setProgress(self.progress),
      onRefresh: (self) => {
        rebuildBusTimeline();
        setProgress(self.progress);
      },
    });

    rebuildBusTimeline();
    setProgress(st.progress);

    let lastW = stick.clientWidth;
    let lastH = stick.clientHeight;
    const onResize = () => {
      const nw = stick.clientWidth;
      const nh = stick.clientHeight;
      if (Math.abs(nw - lastW) < 2 && Math.abs(nh - lastH) < 120) return;
      lastW = nw;
      lastH = nh;
      rebuildBusTimeline();
      st.refresh();
      setProgress(st.progress);
    };
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      if (busTl) busTl.kill();
      st.kill();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const ch = CHAPTERS[chapterIdx];

  return (
    <section
      ref={secRef}
      className="journey-sec"
      id="journey"
      aria-label="Interactive travel story from Visakhapatnam to Bihar and back to NIAT / NSRIT"
    >
      <div ref={stickRef} className="jstick">
        {/* 5-Mode Interactive Journey Selector */}
        <nav className="j-selector" aria-label="Journey transport chapters">
          {JOURNEY_LEGS.map((leg, i) => {
            const isCur = i === activeLeg;
            const isDone = i < activeLeg;
            return (
              <button
                key={leg.id}
                type="button"
                className={`j-leg-btn${isCur ? " cur" : ""}${isDone ? " done" : ""}`}
                onClick={() => scrollToFraction(leg.jumpP)}
                aria-current={isCur ? "step" : undefined}
              >
                <i
                  ref={(el) => {
                    legBarRefs.current[i] = el;
                  }}
                  className="j-leg-fill"
                  aria-hidden="true"
                />
                <LegIcon id={leg.id} />
                <span className="j-leg-lbl-full">{leg.label}</span>
                <span className="j-leg-lbl-short">{leg.shortLabel}</span>
              </button>
            );
          })}
        </nav>

        {/* Film-Poster Editorial Narrative Zone */}
        <article ref={storyRef} className="j-story" aria-live="polite">
          <div className="j-story-kicker">
            <span className="j-kicker-tag">THE JOURNEY · {ch.num} / 06</span>
            {ch.route && <span className="j-route-pill">{ch.route}</span>}
          </div>
          <h2 key={`hd-${ch.num}`} className="j-story-headline">
            {ch.headline}
          </h2>
          {ch.body && (
            <p key={`bd-${ch.num}`} className="j-story-body">
              {ch.body}
            </p>
          )}
        </article>

        {/* ================================================================
            ACT 1: VISAKHAPATNAM COAST -> STATION -> TRAIN TO BIHAR
            ================================================================ */}
        <div ref={scTrainRef} className="j-scene j-rails" style={{ zIndex: 1 }}>
          <div ref={camTrainRef} className="j-cam">
            <div className="j-sun-rail" aria-hidden="true" />

            <div ref={farTrainRef} className="j-layer j-rail-far">
              <RailPanoramaFar />
            </div>

            <div ref={midTrainRef} className="j-layer j-rail-mid">
              <RailPanoramaMid />
            </div>

            <svg
              ref={catTrainRef}
              className="j-catenary"
              viewBox="0 0 4600 200"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line x1="0" y1="30" x2="4600" y2="30" stroke="#22211F" strokeWidth="1.8" opacity="0.72" />
              <path
                d={Array.from({ length: 15 }, (_, i) => {
                  const x = i * 320;
                  return `${i === 0 ? "M0 6" : ""} Q${x + 160} 24 ${x + 320} 6`;
                }).join(" ")}
                fill="none"
                stroke="#22211F"
                strokeWidth="1.2"
                opacity="0.52"
              />
              {Array.from({ length: 15 }, (_, i) => {
                const mx = i * 320 + 28;
                return (
                  <g key={mx} stroke="#4C4842" opacity="0.7">
                    <line x1={mx} y1="0" x2={mx} y2="200" strokeWidth="4.5" />
                    <line x1={mx} y1="30" x2={mx + 38} y2="30" strokeWidth="2.2" />
                    <line x1={mx} y1="12" x2={mx + 32} y2="30" strokeWidth="2" />
                  </g>
                );
              })}
            </svg>

            <div className="j-rail-ground" />
            <div className="j-rail-track-base" aria-hidden="true">
              <div ref={railStripRef} className="j-rail-sleepers" />
            </div>

            {/* 3-Unit Multi-Coach Indian Passenger Train */}
            <div ref={trainWrapRef} className="j-hero-train">
              <TrainIllustration bodyRef={trainBodyRef} wheelRefs={trainWheelRefs} />
            </div>

            <div ref={fgTrainRef} className="j-layer j-fg-rail" style={{ width: "6800px" }}>
              {[520, 1460, 2400, 3380, 4420, 5480].map((fxPos) => (
                <div key={fxPos} className="j-fg-post" style={{ left: `${fxPos}px` }} />
              ))}
            </div>
          </div>

          {/* Interactive Railway Departure Ticket */}
          <div
            ref={ticketRef}
            className="j-ticket"
            role="region"
            aria-label="Railway departure ticket"
            style={{ opacity: 0, pointerEvents: "none" }}
          >
            <div className="j-tk-main">
              <div className="j-tk-top">
                <span>INDIAN RAILWAYS · RESERVED TICKET</span>
                <span className="j-tk-tag">CH 02 · DEPARTURE</span>
              </div>
              <div className="j-tk-route">
                <div>
                  <b>VSKP</b>
                  <small>Visakhapatnam</small>
                </div>
                <svg viewBox="0 0 180 28" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    d="M4 16 Q90 -2 176 16"
                    stroke="#2949DB"
                    strokeWidth="2.5"
                    fill="none"
                    strokeDasharray="6 5"
                  />
                </svg>
                <div style={{ textAlign: "right" }}>
                  <b>BIHAR</b>
                  <small>School Years</small>
                </div>
              </div>
              <div className="j-tk-grid">
                <div>
                  <span>PASSENGER</span>
                  <b>S. Gnan Charan</b>
                </div>
                <div>
                  <span>FROM</span>
                  <b>Visakhapatnam</b>
                </div>
                <div>
                  <span>TO</span>
                  <b>Bihar</b>
                </div>
                <div>
                  <span>PURPOSE</span>
                  <b>School education</b>
                </div>
                <div>
                  <span>CHAPTER</span>
                  <b>Classes 1–10</b>
                </div>
              </div>
              <div className="j-tk-go">
                <button
                  type="button"
                  className="j-action-btn"
                  onClick={() => scrollToFraction(0.20)}
                >
                  Start journey
                  <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                    <path d="M2 8h11M9 4l4 4-4 4" />
                  </svg>
                </button>
                <span>or scroll to depart</span>
              </div>
            </div>
            <div className="j-tk-stub" aria-hidden="true">
              <div className="j-tk-bars" />
              <small>SGC RAIL</small>
            </div>
          </div>

          {/* Authentic Dot-Matrix Amber LED Board + Railway Progress Panel */}
          <div
            ref={hudRailRef}
            className="j-rail-hud"
            style={{ opacity: 0, pointerEvents: "none" }}
          >
            <RailwayLedBoard
              message={LED_ANNOUNCEMENTS[ledMsgIdx]}
              active={railLedActive}
            />
            <div className="j-rail-meta">
              <span className="j-rail-ch">CHAPTER: CLASSES 1–10</span>
              <span ref={railNextRef} className="j-rail-next">
                NEXT STOP · BIHAR (CLASSES 1–10)
              </span>
            </div>
            <div className="j-rail-track-bar" aria-hidden="true">
              <div ref={railProgFillRef} className="j-rail-track-fill" />
            </div>
          </div>
        </div>

        {/* Cinema Iris Wipe 1: Aircraft Window Reveal */}
        <div ref={iris1Ref} className="j-iris" style={{ zIndex: 2 }} aria-hidden="true" />

        {/* ================================================================
            ACT 2: FLIGHT BACK TO VISAKHAPATNAM
            ================================================================ */}
        <div
          ref={scFlyRef}
          className="j-scene j-sky"
          style={{ zIndex: 2, visibility: "hidden" }}
        >
          <div ref={camFlyRef} className="j-cam">
            <div ref={duskGlowRef} className="j-noon" aria-hidden="true" />

            <div ref={clFarRef} className="j-layer" style={{ top: "10%", width: "3200px", height: "260px", opacity: 0.78 }}>
              <svg viewBox="0 0 3200 260" width="3200" height="260" aria-hidden="true">
                <PaintedCloud x={140} y={40} scale={1.1} tone="dawn" variant={1} />
                <PaintedCloud x={720} y={70} scale={1.4} tone="cream" variant={2} />
                <PaintedCloud x={1360} y={30} scale={1.2} tone="dawn" variant={0} />
                <PaintedCloud x={2020} y={84} scale={1.35} tone="cream" variant={1} />
                <PaintedCloud x={2640} y={46} scale={1.15} tone="dawn" variant={2} />
              </svg>
            </div>

            <div ref={clMidRef} className="j-layer" style={{ top: "28%", width: "4400px", height: "280px" }}>
              <svg viewBox="0 0 4400 280" width="4400" height="280" aria-hidden="true">
                <PaintedCloud x={240} y={60} scale={1.6} tone="cream" variant={2} />
                <PaintedCloud x={960} y={24} scale={1.9} tone="warm" variant={0} />
                <PaintedCloud x={1780} y={78} scale={1.7} tone="cream" variant={1} />
                <PaintedCloud x={2620} y={32} scale={2.0} tone="dawn" variant={2} />
                <PaintedCloud x={3520} y={72} scale={1.65} tone="cream" variant={0} />
              </svg>
            </div>

            <div ref={groundFlyRef} className="j-layer j-ground-fly">
              <FlightGroundStrip />
            </div>

            {/* Commercial Airliner with Realistic Aviation Navigation, Beacon, Strobe & Landing Lights */}
            <div ref={planeWrapRef} className="j-hero-plane">
              <PlaneIllustration
                bobRef={planeBobRef}
                gearRef={planeGearRef}
                trailRef={planeTrailRef}
                landingLightsRef={planeLandingLightsRef}
              />
            </div>

            <div ref={clNearRef} className="j-layer" style={{ top: "54%", width: "6000px", height: "260px", zIndex: 10 }}>
              <svg viewBox="0 0 6000 260" width="6000" height="260" aria-hidden="true" opacity="0.88">
                <PaintedCloud x={420} y={54} scale={2.4} tone="cream" variant={0} />
                <PaintedCloud x={1640} y={20} scale={2.8} tone="cream" variant={2} />
                <PaintedCloud x={2980} y={64} scale={2.5} tone="dawn" variant={1} />
                <PaintedCloud x={4420} y={26} scale={2.7} tone="cream" variant={0} />
              </svg>
            </div>
          </div>

          {/* Interactive Flight Boarding Pass */}
          <div
            ref={bpassRef}
            className="j-bpass"
            role="region"
            aria-label="Flight boarding pass"
            style={{ opacity: 0, pointerEvents: "none" }}
          >
            <div className="j-tk-main">
              <div className="j-tk-top">
                <span>BOARDING PASS · FLIGHT SGC</span>
                <span className="j-tk-tag cob">SEAT · 06A</span>
              </div>
              <div className="j-tk-route">
                <div>
                  <b>BIHAR</b>
                  <small>Departure</small>
                </div>
                <svg viewBox="0 0 180 28" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    d="M4 18 Q90 -4 176 18"
                    stroke="#2949DB"
                    strokeWidth="2.5"
                    fill="none"
                    strokeDasharray="6 5"
                  />
                </svg>
                <div style={{ textAlign: "right" }}>
                  <b>VTZ</b>
                  <small>Visakhapatnam</small>
                </div>
              </div>
              <div className="j-tk-grid">
                <div>
                  <span>PASSENGER</span>
                  <b>S. Gnan Charan</b>
                </div>
                <div>
                  <span>FROM</span>
                  <b>Bihar</b>
                </div>
                <div>
                  <span>TO</span>
                  <b>Visakhapatnam</b>
                </div>
                <div>
                  <span>PURPOSE</span>
                  <b>Returning home after Class 10</b>
                </div>
                <div>
                  <span>NEXT CHAPTER</span>
                  <b>Intermediate education</b>
                </div>
              </div>
              <div className="j-tk-go">
                <button
                  type="button"
                  className="j-action-btn"
                  onClick={() => scrollToFraction(0.43)}
                >
                  Take off
                  <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                    <path d="M2 8h11M9 4l4 4-4 4" />
                  </svg>
                </button>
                <span>or scroll to fly</span>
              </div>
            </div>
            <div className="j-tk-stub cob" aria-hidden="true">
              <div className="j-tk-bars" />
              <small>HOMEWARD</small>
            </div>
          </div>

          {/* Compact Simulated Flight Information Panel (Explicitly Labeled Illustrative) */}
          <div
            ref={hudFlyRef}
            className="j-hud j-hud-fly"
            style={{ opacity: 0 }}
          >
            <div className="j-hud-top">
              <span>BIHAR → VISAKHAPATNAM</span>
              <span className="j-sim-badge">ILLUSTRATIVE SIM</span>
            </div>
            <svg className="j-fly-map" viewBox="0 0 280 96" aria-hidden="true">
              <path
                d="M196 14 C216 34 222 58 202 84"
                fill="none"
                stroke="#CFE0F7"
                strokeWidth="7"
              />
              <path
                d="M54 22 Q132 10 202 74"
                fill="none"
                stroke="#EAE6DA"
                strokeWidth="2.5"
              />
              <path
                ref={flyRouteArcRef}
                d="M54 22 Q132 10 202 74"
                fill="none"
                stroke="#2949DB"
                strokeWidth="2.6"
                strokeDasharray="5 4"
              />
              <circle cx="54" cy="22" r="5" fill="#EC573B" stroke="#22211F" strokeWidth="1.5" />
              <text x="20" y="20" className="j-map-lbl">BIHAR</text>
              <circle cx="202" cy="74" r="5" fill="#EC573B" stroke="#22211F" strokeWidth="1.5" />
              <text x="212" y="78" className="j-map-lbl">VIZAG</text>
              <g ref={flyPlaneGlyphRef} transform="translate(54 22)">
                <path
                  d="M9 0 L-2 -3 L-5 -8 H-7 L-4 -2 H-7 L-9 -4 H-11 L-10 0 L-11 4 H-9 L-7 2 H-4 L-7 8 H-5 L-2 3 Z"
                  fill="#2949DB"
                  stroke="#22211F"
                  strokeWidth="1"
                />
              </g>
            </svg>
            <div className="j-hud-rd">
              <div>
                <small>PHASE</small>
                <b ref={flyPhaseRef}>TAKEOFF</b>
              </div>
              <div>
                <small>JOURNEY</small>
                <b ref={flyPctRef}>0%</b>
              </div>
              <div>
                <small>ALTITUDE (SIM)</small>
                <b ref={flyAltRef}>~0 ft</b>
              </div>
            </div>
            <svg className="j-fly-spark" viewBox="0 0 280 40" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 36 L34 36 L78 8 L200 8 L250 36 L280 36" fill="none" stroke="#EAE6DA" strokeWidth="2.6" />
              <path
                ref={flyAltSparkRef}
                d="M0 36 L34 36 L78 8 L200 8 L250 36 L280 36"
                fill="none"
                stroke="#2949DB"
                strokeWidth="2.6"
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset="1"
              />
            </svg>
            <p className="j-hud-note">Illustrative flight path — not historical telemetry.</p>
          </div>
        </div>

        {/* Cinema Iris Wipe 2: Travel Window Opening onto Kurmannapalem Road */}
        <div ref={iris2Ref} className="j-iris" style={{ zIndex: 3 }} aria-hidden="true" />

        {/* ================================================================
            ACT 3: KURMANNAPALEM CAR -> NIAT/NSRIT BUS -> MILESTONES -> ENDING
            ================================================================ */}
        <div
          ref={scRoadRef}
          className="j-scene j-road"
          style={{ zIndex: 3, visibility: "hidden" }}
        >
          <div ref={camRoadRef} className="j-cam">
            <div ref={sunsetGlowRef} className="j-road-sunset" aria-hidden="true" />

            <div ref={roadSkyRef} className="j-layer" style={{ top: "8%", width: "2600px", height: "200px" }}>
              <svg viewBox="0 0 2600 200" width="2600" height="200" aria-hidden="true">
                <PaintedCloud x={160} y={26} scale={1.15} tone="warm" variant={1} />
                <PaintedCloud x={840} y={52} scale={1.4} tone="cream" variant={0} />
                <PaintedCloud x={1560} y={18} scale={1.2} tone="warm" variant={2} />
                <PaintedCloud x={2180} y={48} scale={1.35} tone="cream" variant={1} />
              </svg>
            </div>

            <div ref={roadCityRef} className="j-layer j-road-city">
              <RoadPanoramaCity />
            </div>

            <div ref={roadMidRef} className="j-layer j-road-mid">
              <RoadPanoramaMid />
            </div>

            {/* 7 Interactive Illustrated Project Bus Stops (Clear above Bus Body; Aligned to Door) */}
            <div ref={roadMilestonesRef} className="j-layer j-road-milestones" aria-hidden="true">
              {BUS_STOPS.map((stop, idx) => {
                const isActive = idx === activeStopIdx;
                const isDone = idx < passedStopsCount && idx !== activeStopIdx;
                return (
                  <div
                    key={stop.id}
                    ref={(el) => {
                      stopElRefs.current[idx] = el;
                    }}
                    className={`j-bus-stop${isActive ? " active" : ""}${isDone ? " done" : ""}${stop.isFinal ? " final" : ""}`}
                    style={{ "--mx": `${stop.x}px` } as React.CSSProperties}
                  >
                    {/* Transit Shelter pushed cleanly clear of the Bus front bumper */}
                    <svg className="j-stop-shelter" viewBox="0 0 280 120" aria-hidden="true">
                      {/* Yellow Curb Boarding Line connecting Shelter to Door X=0 */}
                      <rect x="-18" y="110" width="176" height="7" rx="2" fill="#F4D36C" stroke="#22211F" strokeWidth="1.6" />
                      {/* Tall Slim Totem Pole & Indicator Beacon right at Boarding Edge */}
                      <line x1="8" y1="6" x2="8" y2="114" stroke="#22211F" strokeWidth="4" />
                      <circle cx="8" cy="5" r="6" fill={isActive ? "#F4D36C" : "#B8B3A6"} stroke="#22211F" strokeWidth="1.8" />
                      {/* Shelter Canopy + Bench placed +146..+268px cleanly ahead of Bus Nose (+104px) */}
                      <g className="j-shelter-hood">
                        <rect x="146" y="14" width="122" height="10" rx="4" fill={isActive ? "#2949DB" : "#22211F"} stroke="#22211F" strokeWidth="2" />
                        <line x1="162" y1="24" x2="162" y2="110" stroke="#22211F" strokeWidth="4" />
                        <line x1="254" y1="24" x2="254" y2="110" stroke="#22211F" strokeWidth="4" />
                        <rect x="174" y="82" width="66" height="7" rx="2" fill="#EC573B" stroke="#22211F" strokeWidth="1.8" />
                        <line x1="184" y1="89" x2="184" y2="110" stroke="#22211F" strokeWidth="3" />
                        <line x1="230" y1="89" x2="230" y2="110" stroke="#22211F" strokeWidth="3" />
                      </g>
                    </svg>

                    {/* Project Information Sign Board well above Bus Roof & Canopy */}
                    <div className="j-ms-card">
                      <span>{stop.code}</span>
                      <b>{stop.title}</b>
                      <small>{stop.note}</small>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="j-road-asphalt" />
            <div ref={roadLaneRef} className="j-road-lane" aria-hidden="true" />

            {/* Opposing Traffic separated into upper road lane below pavement curb */}
            <div ref={roadTrafficRef} className="j-layer j-road-traffic" aria-hidden="true">
              <div className="j-traffic-item auto" style={{ left: "1020px" }}>
                <AutorickshawIllustration />
              </div>
              <div className="j-traffic-item bus" style={{ left: "1440px" }}>
                <CityBusTrafficIllustration />
              </div>
              <div className="j-traffic-item auto" style={{ left: "3520px" }}>
                <AutorickshawIllustration />
              </div>
              <div className="j-traffic-item auto" style={{ left: "6850px" }}>
                <AutorickshawIllustration />
              </div>
            </div>

            {/* Prominent Vehicle 3: Compact 4m Passenger Car (Proportional 1 / 2.56 of Bus) */}
            <div ref={carWrapRef} className="j-hero-car">
              <CarIllustration
                bodyRef={carBodyRef}
                wheelRefs={carWheelRefs}
                speedLinesRef={speedLinesRef}
              />
            </div>

            {/* Prominent Vehicle 4: 11m NIAT / NSRIT Institutional Coach */}
            <div ref={busWrapRef} className="j-hero-bus">
              <BusIllustration
                bodyRef={busBodyRef}
                wheelRefs={busWheelRefs}
                doorLeftRef={busDoorLeftRef}
                doorRightRef={busDoorRightRef}
                doorGlowRef={busDoorGlowRef}
                brakeLightRef={busBrakeRef}
                turnSignalRef={busTurnRef}
              />
            </div>

            {/* Boarding / Exiting Commuter Passengers (Pavement Level -> Masked Open Doorway) */}
            <div ref={roadPaxRef} className="j-layer j-road-pax" aria-hidden="true">
              {BUS_STOPS.map((stop, idx) => (
                <svg
                  key={`pax-${stop.id}`}
                  className="j-pax-svg"
                  style={{ "--mx": `${stop.x}px` } as React.CSSProperties}
                  viewBox="-28 -110 290 122"
                  aria-hidden="true"
                >
                  <defs>
                    <clipPath id={`paxDoorMask-${idx}`}>
                      <rect x="-15" y="-180" width="340" height="200" />
                    </clipPath>
                  </defs>
                  <g
                    ref={(el) => {
                      paxGroupRefs.current[idx] = el;
                    }}
                    clipPath={`url(#paxDoorMask-${idx})`}
                  >
                    {renderBusStopPassengers(idx)}
                  </g>
                </svg>
              ))}
            </div>

            <div ref={fgRoadRef} className="j-layer j-fg-road" style={{ width: "12000px" }}>
              {[520, 1440, 2360, 3280, 4200, 5120, 6040, 6960, 7880, 8800, 9720, 10640].map((bx) => (
                <div key={bx} className="j-fg-bollard" style={{ left: `${bx}px` }} />
              ))}
            </div>

            <div ref={endingRef} className="j-ending-simple" style={{ opacity: 0 }}>
              <p className="j-ending-kicker">NIAT / NSRIT · FINAL DESTINATION</p>
              <p className="j-ending-text">Destination reached — the journey continues.</p>
              <svg viewBox="0 0 340 24" className="j-ending-line" aria-hidden="true">
                <path
                  ref={endingUnderlineRef}
                  d="M6 14 Q170 2 332 12"
                  fill="none"
                  stroke="#EC573B"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          {/* Contextual Car Travel Panel (Sri Chaitanya Chapter) */}
          <div
            ref={hudCarRef}
            className="j-hud j-hud-car"
            style={{ opacity: 0 }}
          >
            <div className="j-hud-top">
              <span>KURMANNAPALEM · ROAD LEG</span>
              <b ref={carPctRef} style={{ color: "#2949DB" }}>0%</b>
            </div>
            <div className="j-car-hud-body">
              <div>
                <small>DESTINATION</small>
                <b>Sri Chaitanya, Kurmannapalem</b>
              </div>
              <div>
                <small>CHAPTER</small>
                <b>Classes 11–12</b>
              </div>
            </div>
          </div>

          {/* Compact Bus Amber Dot-Matrix Destination Display */}
          <div
            ref={hudBusRef}
            className="j-rail-hud j-bus-hud"
            style={{ opacity: 0, pointerEvents: "none" }}
          >
            <RailwayLedBoard message={busLedMsg} active={busLedActive} />
            <div className="j-rail-meta">
              <span ref={busStopBadgeRef} className="j-rail-ch">NEXT STOP · 01 ARYA</span>
              <span ref={busDoorBadgeRef} className="j-rail-next">DOORS · CLOSED</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
