"use client"
import "./Header.css"
import { useState } from "react"
import MobileSidebar from "./MobileSidebar"
export default function Header(){
 
    const [open,setOpen]=useState(false)
    return(
        <>
        <header className="header">
            <div className="lbox">

            <span className="sprite hamburger"
                 onClick={()=>setOpen(prev => !prev)}
            ></span>
            </div>
            <span className="sprite tasva" />
            <div className="rbox">
                <span className="sprite search"> </span>
                <span className="sprite heart"> </span>
                <span className="sprite cart"> </span>
            </div>
        </header>

        <MobileSidebar open={open} close={() => setOpen(false)} />

        
        </>
    )


}