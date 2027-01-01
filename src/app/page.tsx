"use client"

import Image from "next/image";
import { motion } from "motion/react"
import Link from "next/link";

export default function Home() {

  return (
    <div className="flex w-screen h-screen flex-col items-center justify-center">
      <div className="flex justify-center">
        <div className="flex flex-row gap-5 text-lg">
          <a href="/Projects" className="transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
            [Projects]
          </a>
          <a href="https://inukasilva.github.io/Devlog/" className="transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
            [Devlog]
          </a>
          <a href="/Gallery" className="transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
            [Gallery]
          </a>
          <a href="/Current" className="transition-colors hover:text-[#7596d6]  hover:font-bold dark:hover:text-[#cc95e0]">
            [Current]
          </a>
          <a href="mailto:Inukasilva@outlook.com" className="transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
            [Contact]
          </a>
        </div>
      </div>
      <div className="flex justify-center border-2 border-[#cdc9c2] dark:hidden">
        <Image src="/assets/banner_2.png" loading="lazy" width={709} height={845} alt="Banner_Light"/>
      </div>
      <div className="hidden dark:flex justify-center border-2 border-[#393e48]">
        <Image src="/assets/banner.png" loading="lazy" width={709} height={845} alt="Banner_Dark"/>
      </div>
      <div className="flex flex-col justify-baseline p-1 text-lg">
        <p className="font-bold">
          Inuka Silva
        </p>
        <p>
          /inukə/ · noun
        </p>
        <p className="max-w-165">A student studying Mechatronics Engineering at McMaster University and interested in <b>Space</b>, <b>Robotics</b>, and <b>Autonomous Systems</b>.
         Looking for summer 2027 internships and URA positions.
        </p>
        <div className="flex flex-row justify-center p-10">
            <a href="/assets/resume.pdf" rel="noopener noreferrer" className="transition-colors hover:text-[#7596d6] hover:font-bold dark:hover:text-[#cc95e0]">
              [View Resume]
            </a>
        </div>
      </div>
    </div>
  );
}


/*    <div className="flex w-screen h-screen flex-row">

      <div className="flex border-r flex-col min-w-75 h-full p-4">

        <motion.div className="flex h-20 flex-row flex-wrap gap-2 justify-center items-center p-2">
          <a href="https://github.com/InukaSilva"> 
            <Image src="/assets/Github.jpg" width={30} height={30} alt="Github"/>
          </a >
          <a href="https://www.youtube.com/@Inuka_Silva"> 
            <Image src="/assets/Youtube.png" width={35} height={35} alt="Youtube"/>
          </a>
        
        </motion.div>
        <motion.div className="flex flex-col h-full p-1 items-baseline gap-3 font-mono"> 
          <p className="pt-5 font-bold">
            Contact Info
          </p>
          <div className="flex flex-col items-baseline pl-4 gap-3">
            <motion.button>
              <a href="mailto:Inukasilva@outlook.com">
                Inukasilva@outlook.com ↗
              </a>
            </motion.button>
            <motion.button>
              <a href="https://github.com/InukaSilva">
                GitHub: InukaSilva ↗
              </a>
            </motion.button>
             <motion.button>
              <a href="https://inuka-silva.itch.io/">
                Itch.io: Inuka Silva ↗
              </a>
            </motion.button>
            <motion.button>
              <a href="https://devpost.com/InukaSilva?">
                DevPost: InukaSilva ↗
              </a>
            </motion.button>
          </div>
          <p className="pt-5  font-bold">
              Resources
          </p>
          <div className="flex flex-col items-baseline pl-4 gap-3">
            <motion.button>
              <a href="/assets/resume.pdf" rel="noopener noreferrer">
                Resume ↗
              </a>
            </motion.button>
             <motion.button>
            <a href="/Projects">
              Projects ↗
            </a>
          </motion.button>
          <motion.button>
            <a href="https://inukasilva.github.io/Devlog/">
              Devlog ↗
            </a>
          </motion.button>
          <motion.button>
            <a href="/Gallery">
              Gallery ↗
            </a>
          </motion.button>
          <motion.button>
            <a href="/Current">
              Current ↗
            </a>
          </motion.button>
          </div>
          <p className="pt-5  font-bold">
              Quick Links
          </p>
          <div className="flex flex-col items-baseline pl-4 gap-3">
             <Link href="/">Home ↗</Link>
          </div>

         
        </motion.div>
      </div >
      <div className="flex w-full h-full justify-center items-center">
        <div className="flex flex-col max-w-200 p-4 gap-4 text-2xl">
          <p className="font-bold">Welcome! My name is Inuka Silva.</p>
          <p>I am currently a student studying Mechatronics engineering at McMaster University. I am interested in Robotics, 
            Space, and Control Systems.
          </p>
          <p>
            Currently looking for summer 2027 co-ops/internships and URA positions :D
          </p>
          <a href="/assets/resume.pdf" rel="noopener noreferrer">
            Resume ↗
          </a>
        </div>
      </div>
    </div>
*/