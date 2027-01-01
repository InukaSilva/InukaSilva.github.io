"use client"

import {motion } from "motion/react"
import Link from "next/link";
import Image from "next/image"
import Card from "../components/card";


export default function Home() {

  return (
   <div className="flex w-screen h-screen flex-col overflow-x-hidden">
    <div className="flex flex-row justify-center p-4 text-lg gap-5">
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
    <div className="flex flex-col justify-center items-center p-1">
      <div className="flex flex-row p-4">
        <a href="https://inukasilva.github.io/Devlog/Projects/SO101-Arm/" className="flex flex-col flex-start items-start p-5 transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
          <div className="font-semibold">
            SO-101 Arm - Personal Project ↗
          </div>
          <div className="max-w-165 min-w-80">
            Trained a VLA imitation learning model using the LeRobot SO-101 robotic arm. The arm was trained to pick up a rubber duck in a given area
            and place it in a hole on its workspace. The model was trained with about 50 episodes using a follower and leader arm setup. This is an 
            ongoing project with the next steps of implimenting a reinforncement learning model using the real-to-sim pipeline with issac sim.
          </div>
        </a>
        <video
          width="400"
          controls
          preload="metadata"
          className="shrink-0 border-2 border-[#cdc9c2] dark:border-[#393e48]"
        >
        <source src="/assets/projects/Lerobot_Arm_Imitation_Learning_Demo.mp4" type="video/mp4"/>
        </video>
      </div>
      <div className="flex flex-row p-4">
        <div className="flex flex-col flex-start items-start p-5 transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
          <div className="font-semibold">
            Sequiential Logic Circuit - Course Work
          </div>
          <div className="max-w-165 min-w-80">
            Created a circuit to iterate through my student number using only JK flipflop, AND and OR gates. Circuit was 
            made to containa reset button in order to start from a known state. Each JK flipflop represented one bit in binary,
            and the loop contained counter bits in order to account for duplicate numbers. State and transition tables as well as K maps 
            were used to simplify boolean logic and reduce the number of ICs required.
          </div>
        </div>
        <Image src="/assets/projects/Sequential_Logic_Multisim.png"
          loading="lazy" width={400} height={100} 
          alt="Sequential_Logic_Multisim" 
          className=" justify-end border-2 border-[#cdc9c2] dark:border-[#393e48]"/>
      </div>
      <div className="flex flex-row p-4">
        <a href="https://devpost.com/software/shower-cxbfr9" className="flex flex-col flex-start items-start p-5 transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
          <div className="font-semibold">
            Ranked Showers - Hackathon ↗
          </div>
          <div className="max-w-165 min-w-80"> 
            Gamified Showering Project created for DeltaHacks 12, winning Best Use of Solana. Using a Raspberry Pi, 
            and a combination of sensors (temperature, humidity, ultra sonic) and periodic audio testing via Gemni Flash 2.5 
            to validate if the user is showering. Then created a blockchain leaderboard where being cleanliness, health, and environmentally 
            friendly are the metric of measurement.
          </div>
        </a>
        <Image src="/assets/projects/Ranked_Showers.png"
          loading="lazy" width={400} height={100} 
          alt="Ranked_Shower_Device" 
          className=" justify-end border-2 border-[#cdc9c2] dark:border-[#393e48]"/>
      </div>
      <div className="flex flex-row p-4">
        <a href="https://maple-soybean-8d1.notion.site/Project-Three-1P13-Client-Solution-2d937ada6f44805d963dd0a00615b7f0" className="flex flex-col flex-start items-start p-5 transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
          <div className="font-semibold">
            Pneumatic Assistive Watering Can - Course Work ↗
          </div>
          <div className="max-w-165 min-w-80">
            Designed, fabricated, and tested a 3D printed Watering for a client. The can eliminated wrist rotation and uses air 
            pressure to allow or negate water from being poured from the bottom. KPIs were created and tested in order to evaluate
            the performance of our design. 
          </div >
        </a>
        <video
          width="400"
          controls
          preload="metadata"
          className="shrink-0 border-2 border-[#cdc9c2] dark:border-[#393e48]"
        >
        <source src="/assets/projects/1P13_Client_Solution.mp4" type="video/mp4"/>
        </video>
      </div>
      <div className="flex flex-row p-4">
        <a href="https://devpost.com/software/presentation-feedback" className="flex flex-col flex-start items-start p-5 transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
          <div className="font-semibold">
            PABLO - Hackathon ↗
          </div>
          <div className="max-w-165 min-w-80">
            PABLO (Presentation Assistant for Body Language and Observation) was created for Qhacks 2025, winning Most Chaotic Hack. It gives feedback on
            your body movement during a presentation, allowing you to understand if your stiff or all over the place. Body tracking
            is done using Google's Mediapipe model and uses openAI's API to deliver the feedback.
          </div>
        </a>
        <iframe
            width="400"
            height="225"
            src="https://www.youtube.com/embed/jpe37-ZR9_U"
            title="PABLO Demo"
            allowFullScreen
            loading="lazy"
            className="shrink-0 border-2 border-[#cdc9c2] dark:border-[#393e48]"
          />
      </div>
      <div className="flex flex-row p-4">
        <a href="https://maple-soybean-8d1.notion.site/Project-One-1P13-Robotic-End-Effector-System-2d537ada6f44818398a8fb605de11f14" className="flex flex-col flex-start items-start p-5 transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
          <div className="font-semibold">
            Robotic Arm Pick-and-Place Gripper - Course Work ↗
          </div>
          <div className="max-w-165 min-w-80">
            Designed, fabricated, and tested a end effector for a Quanser Q-arm to allow it to pick and place a variety of uniquely 
            shaped objects. The arm was then linked with a python storage system which allowed users to place orders for objects using
            a barcode scanner.
          </div>
        </a>
        <Image src="/assets/projects/1P13_End_Effector.png"
          loading="lazy" width={300} height={100} 
          alt="End Effector" 
          className=" justify-end border-2 border-[#cdc9c2] dark:border-[#393e48]"/>
      </div>
      <div className="flex flex-row p-4">
        <a href="https://github.com/InukaSilva/Spotify_Gesture_Control" className="flex flex-col flex-start items-start p-5 transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
          <div className="font-semibold">
            Spotify Gesture Controller - Personal Project ↗
          </div>
          <div className="max-w-165 min-w-80">
            Uses hand gestures to operate media controls of a computer such as start, stop, volume, and skipping tracks. Trained gesture classification model on top of Google's existing Mediapipe hand 
            gesture recognition model. 
          </div>
        </a>
        <iframe
            width="400"
            height="250"
            src="https://www.youtube.com/embed/Ogo6LdO9GdY"
            title="PABLO Demo"
            allowFullScreen
            loading="lazy"
            className="shrink-0 border-2 border-[#cdc9c2] dark:border-[#393e48]"
          />
      </div>
      <div className="flex flex-row p-4">
        <a href="https://inukasilva-pid-visualizer-main-ko2ed1.streamlit.app/" className="flex flex-col flex-start items-start p-5 transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
          <div className="font-semibold">
            PID Gain Visualizer - Personal Project ↗
          </div>
          <div className="max-w-165 min-w-80">
            Visualizer created to see the impacts of PID gains. Plots a robot's position over time given a target position. Main focus was to understand
            the math behind the feedback control loop. App is hosted using streamlit.
          </div>
        </a>
        <Image src="/assets/projects/PID_Visualizer.png"
          loading="lazy" width={400} height={100} 
          alt="End Effector" 
          className="justify-end border-2 border-[#cdc9c2] dark:border-[#393e48]"/>
      </div>
      <div className="flex flex-row p-4">
        <div className="flex flex-col flex-start items-start p-5 transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
          <div className="font-semibold">
            Cryo - Club/Team
          </div>
          <div className="max-w-165 min-w-80">
            FRC team 1305's 2024 Robot. Wrote code and helped to prototype and fabricate the robot. Implimented autonomous routines using motion
            profiling and path following, swerve omnidirectional drive base, fudical tag tracking and pose estimation. Won the Quality award at 
            ONT District Newmarket Complex Event and 2nd at ONT District North Bay Event
          </div>
        </div>
        <Image src="/assets/projects/Cyro.JPG"
          loading="lazy" width={350} height={100} 
          alt="End Effector" 
          className=" justify-end border-2 border-[#cdc9c2] dark:border-[#393e48]"/>
      </div>
      <div className="flex flex-row p-4">
        <a href="/assets/vector.pdf"  className="flex flex-col flex-start items-start p-5 transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
          <div className="font-semibold">
            Vector - Club/Team ↗
          </div>
          <div className="max-w-165 min-w-80">
            FRC team 1305's 2023 Robot. Wrote code and helped to prototype and fabricate the robot. Implimented autonomous routines using motion
            profiling and path following, triple modular redudancy for motor encoders, as well as PID control loops for arms. Placed 2nd at ONT 
            District Newmarket Complex Event, and 1st at ONT District North Bay Event as well as winning the Innovation in Control award.
          </div>
        </a>
        <Image src="/assets/projects/Vector.JPG"
          loading="lazy" width={350} height={100} 
          alt="End Effector" 
          className=" justify-end border-2 border-[#cdc9c2] dark:border-[#393e48]"/>
      </div>
      <div className="flex flex-row p-4">
        <div className="flex flex-col flex-start items-start p-5 transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
          <div className="font-semibold">
            Yeti - Club/Team
          </div>
          <div className="max-w-165 min-w-80">
            FRC team 1305's 2022 Robot. Wrote code and helped to prototype and fabricate the robot. Implimented autonomous routines, multiple subsystems,
            and auto scoring. Placed 2nd at ONT District York University Event Day 2, and ONT District North Bay Event Day 2.
          </div>
        </div>
        <Image src="/assets/projects/Yeti.JPG"
          loading="lazy" width={350} height={100} 
          alt="End Effector" 
          className=" justify-end border-2 border-[#cdc9c2] dark:border-[#393e48]"/>
      </div>
    </div>
  </div>
  );
}