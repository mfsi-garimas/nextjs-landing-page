"use client"
import Image from "next/image"
import {motion} from "framer-motion"
import { imageAnimation } from "./variants"
export default function ContactAnimation(){
    return (
        <div className="contact-content">
            <motion.div variants={imageAnimation} initial="initial" animate="animate" whileHover="whileHover" transition={{duration: 1, ease: "easeOut"}}>
                <Image width="400" height="400" src="/images/child-avatar-illustration-happy-boy-avatar-cartoon-user-portrait-user-profile-icon_118339-4378.jpg" alt="3D Illustration" className="img-fluid d-block mx-auto mb-4 contact-div" />
            </motion.div>
            <h2 className="text-center">CONTACT US</h2>
            <p className="text-center">Talk with us to know how we can make you a part of a thriving digital landscape.</p>
            <div className="icon-box d-flex align-items-center mb-3">
                <i className="bi bi-telephone-fill"></i>
                <div>
                <small className="d-block text-muted">Phone</small>
                <p className="mb-0">+1 315 308 0901</p>
                </div>
            </div>
            <div className="icon-box d-flex align-items-center">
                <i className="bi bi-envelope-fill"></i>
                <div>
                <small className="d-block text-muted">Email</small>
                <p className="mb-0">sales@chromezy.com</p>
                </div>
            </div>
        </div>
    )
}