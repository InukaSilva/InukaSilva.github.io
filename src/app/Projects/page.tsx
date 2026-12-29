"use client"

import {motion } from "motion/react"
import Link from "next/link";
import Image from "next/image"
import Card from "../components/card";


export default function Home() {

  return (
   <div className="flex w-screen h-screen flex-col">
    <div className="flex flex-row justify-start p-4 text-lg gap-5">
      <Link href="/" className="transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
        [Home]
      </Link>
      <a href="https://github.com/InukaSilva?tab=repositories" className="transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
        [GitHub]
      </a>
      <a href="https://inuka-silva.itch.io/" className="transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
        [Itch.io]
      </a>
      <a href="https://devpost.com/InukaSilva?" className="transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
        [DevPost]
      </a>
      <a href="https://maple-soybean-8d1.notion.site/Inuka-Silva-2d537ada6f4481779e6de8f5b947e360" className="transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
        [Course Work]
      </a>
    </div>
    <div className="flex flex-col h-screen  items-center text-center">
          <div className="flex flex-col justfity-center items-sart">
            <a href="https://devpost.com/software/shower-cxbfr9" className="flex flex-col flex-start items-start p-5 transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
                <div className="font-semibold">
                  [Ranked Showers]
                </div>
                <div>
                  Gamified Showering Project created for DeltaHacks 12, winning Best Use of Solona.
                </div>
            </a>
            <a href="https://devpost.com/software/presentation-feedback" className="flex flex-col flex-start items-start p-5 transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
                <div className="font-semibold">
                  [PABLO]
                </div>
                <div>
                  Presitation Practice Feedback tool created for QHacks 2025, winning Most Chaotic Hack.
                </div>
            </a>
            <a href="https://github.com/InukaSilva/Spotify_Gesture_Control" className="flex flex-col flex-start items-start p-5 transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
                <div className="font-semibold">
                  [Spotify Gesture Controller]
                </div>
                <div>
                  Provides media functions controlls via hand gestures
                </div>
            </a>
            <a href="https://github.com/InukaSilva/PID-Visualizer" className="flex flex-col flex-start items-start p-5 transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
                <div className="font-semibold">
                  [PID Visualizer]
                </div>
                <div>
                  Graph visualizer showing the effects of a PID controller
                </div>
            </a>
            <a className="flex flex-col flex-start items-start p-5 transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
              <div className="font-semibold">
                  [Cryo]
                </div>
                <div>
                  FRC 1305's robot for the 2024 season
              </div>
            </a>
            <a href="/assets/vector.pdf" className="flex flex-col flex-start items-start p-5 transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
              <div className="font-semibold">
                  [Vector]
                </div>
                <div>
                  FRC 1305's robot for the 2023 season
              </div>
            </a>
            <a className="flex flex-col flex-start items-start p-5 transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
              <div className="font-semibold">
                  [Yeti]
                </div>
                <div>
                  FRC 1305's robot for the 2022 season
              </div>
            </a>
          </div>
      </div>
   </div>
  );
}


/*    <div className="flex w-screen h-screen flex-row">
      <div className="flex flex-col p-4 w-full">
        <div className="flex flex-start p-4 font-bold">
            <Link href="/">
              ←
            </Link>
        </div>
        <div className="flex flex-col h-screen justify-center items-center text-center">
          <div className="flex flex-col justfity-center items-sart">
            <a href="https://devpost.com/software/shower-cxbfr9" className="flex flex-col flex-start items-start p-5">
                <div className="font-semibold">
                  Ranked Showers ↗
                </div>
                <div>
                  Project created for DeltaHacks 12, winning Best Use of Solona
                </div>
            </a>
            <a href="https://github.com/InukaSilva/Spotify_Gesture_Control" className="flex flex-col flex-start items-start p-5">
                <div className="font-semibold">
                  Spotify Gesture Controller ↗
                </div>
                <div>
                  Provides media functions controlls via hand gestures
                </div>
            </a>
            <a href="https://github.com/InukaSilva/PID-Visualizer" className="flex flex-col flex-start items-start p-5">
                <div className="font-semibold">
                  PID Visualizer ↗
                </div>
                <div>
                  Graph visualizer showing the effects of a PID controller
                </div>
            </a>
            <a className="flex flex-col flex-start items-start p-5">
              <div className="font-semibold">
                  Cryo
                </div>
                <div>
                  FRC 1305's robot for the 2024 season
              </div>
            </a>
            <a href="/assets/vector.pdf" className="flex flex-col flex-start items-start p-5">
              <div className="font-semibold">
                  Vector ↗
                </div>
                <div>
                  FRC 1305's robot for the 2023 season
              </div>
            </a>
            <a className="flex flex-col flex-start items-start p-5">
              <div className="font-semibold">
                  Yeti
                </div>
                <div>
                  FRC 1305's robot for the 2022 season
              </div>
            </a>
          </div>
          <div className="flex flex-col justify-end h-full">
            <div className="border-b p-3">
              View other projects:
            </div>
            <div className="flex flex-row gap-5 p-3">
              <a href="https://github.com/InukaSilva">
                  [GitHub]
              </a>
              <a href="https://inuka-silva.itch.io/">
                  [Itch.io]
              </a>
              <a href="https://devpost.com/InukaSilva?">
                  [DevPost]
              </a>
              <a href="https://maple-soybean-8d1.notion.site/Inuka-Silva-2d537ada6f4481779e6de8f5b947e360">
                  [Course Work]
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>*/