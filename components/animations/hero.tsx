"use client"
import {motion} from "framer-motion"
import Image from "next/image"
import CountUp from 'react-countup';
import { mainHeadingAnimation, descriptionAnimation, imageScale } from "./variants"
import { HeroProps } from "../types/client-logo";

export default function AnimateHero({clientLogo}: HeroProps) {
    return (
        <section className="hero">
            <p className="tagline">⚡ Introducing AI Automation</p>
            <motion.h1 variants={mainHeadingAnimation} initial="initial" animate="animate" transition={{duration: 1, ease: "easeOut"}} >
            from <span className="concept">CONCEPT</span> <br />
            to <span className="reality">REALITY</span>
            </motion.h1>
            <motion.p className="subtitle" variants={descriptionAnimation} initial="initial" animate="animate" transition={{duration: 1, ease: "easeOut"}}>We Engineer your Software Success & Digital Transformation.</motion.p>
            <motion.p className="description" variants={descriptionAnimation} initial="initial" animate="animate" transition={{duration: 1, ease: "easeOut"}}>
            At Chromezy, we translate your ideas into market-ready solutions quickly and 
            precisely. Leveraging the power of technology and prioritizing user needs, 
            we deliver products that are both cutting-edge and user-centric.
            </motion.p>

            <motion.div className="row justify-content-center stats mt-5" variants={descriptionAnimation} initial="initial" animate="animate" transition={{duration: 1, ease: "easeOut"}}>
                <div className="col-6 col-md-3">
                    <h3><CountUp start={0} end={200} duration={1} />%</h3>
                    <p>Revenue Growth</p>
                </div>
                <div className="col-6 col-md-3">
                    <h3><CountUp start={0} end={4} duration={1} /></h3>
                    <p>Speed to Market</p>
                </div>
                <div className="col-6 col-md-3">
                    <h3><CountUp start={0} end={73} duration={1} />%</h3>
                    <p>New Orders</p>
                </div>
                <div className="col-6 col-md-3">
                    <h3><CountUp start={0} end={10} duration={1} />K+</h3>
                    <p>Active Users</p>
                </div>
            </motion.div>

            <div className="logos text-center container d-flex flex-wrap justify-content-center">
                {clientLogo.map((logo)=> (
                    <motion.div variants={imageScale} whileHover="whileHover" key={logo.id}>
                        <Image width="100" height="50" src={logo.image} alt={logo.name} />
                    </motion.div>
                ))}
            </div>
        </section>
    )
}