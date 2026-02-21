"use client"
import "./VideoComponent.css";
import { useState, useEffect } from "react"
export default function VideoComponent(){

    const [activeindex,setActiveindex]=useState(1)
      const [mobile,setMobile]=useState(false)
    
            useEffect(()=>{
                    setMobile(window.innerWidth<=767)
    
            },[]);
    
    const videos=[
        {
            id:0,
            src:"https://cdn6.fireworktv.com/medias/2025/10/13/1760355169-hxqcinzs/transcoded/720/caaed27c-94ce-4024-8a76-38ce52393d64.mp4"
        },
        {
            id:1,
            src:"https://cdn7.fireworktv.com/medias/2024/8/26/1724654728-lgcatdxy/transcoded/540/e69adbba-39e4-44f6-8fd9-8da3392016c8.mp4"
        },
        {
            id:2,
            src:"https://cdn7.fireworktv.com/medias/2025/10/13/1760353241-rwqmlofn/transcoded/720/e29a001f-e848-4f66-955a-38ba1c4d35c0.mp4"
        },
        {
            id:3,
            src:"https://cdn6.fireworktv.com/medias/2025/10/13/1760355176-xnlfjczp/transcoded/720/ce1b057d-0c42-4d18-8d84-50673bbe0804.mp4"
        },
        {
            id:4,
            src:"https://cdn7.fireworktv.com/medias/2024/12/3/1733210622-hbqivsxd/transcoded/720/701fa118-f656-42ba-ae8d-ec56b0160005.mp4"
        },

    ]

        const rightslide =()=>{
        setActiveindex(
            (curr)=>(curr === videos.length-1 ? 0: curr+1)
        )
    }
    const leftslide = ()=>{
        setActiveindex(
            (curr)=>(curr === 0? videos.length-1:curr-1)
        )
    }

    return(
        <>
         
         <div className="videocontainer">
            <div className="video-media">
                    
                {mobile ? (
                    <>
                   
                <div className="mobileview">
                    <div
                    className="mobiletrack"
                    style={{ transform: `translateY(-${activeindex * 100}%)` }}
                    >
                    {videos.map((clip) => (
                        <div key={clip.id} className="mobileslide">
                        <video
                            src={clip.src}
                            muted
                            autoPlay
                            loop
                            className="video"
                        />
                        </div>
                    ))}
                    </div>


                </div>
                <div className="spriteholder">
                    <button className="arrow up" onClick={leftslide}>
                        <svg viewBox="0 0 36 36" className="arrow-svg">
                        <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M 14.722 18 L 22.325 10.397 C 22.886 9.836 22.886 8.926 22.325 8.365 C 21.764 7.804 20.855 7.804 20.294 8.365 L 11.675 16.984 C 11.114 17.545 11.114 18.455 11.675 19.016 L 20.294 27.635 C 20.855 28.196 21.764 28.196 22.325 27.635 C 22.886 27.074 22.886 26.164 22.325 25.603 L 14.722 18 Z"
                            fill="currentColor"
                        />
                        </svg>
                    </button>
                    <button className="arrow down" onClick={rightslide}>
                        <svg viewBox="0 0 36 36" className="arrow-svg">
                        <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M 14.722 18 L 22.325 10.397 C 22.886 9.836 22.886 8.926 22.325 8.365 C 21.764 7.804 20.855 7.804 20.294 8.365 L 11.675 16.984 C 11.114 17.545 11.114 18.455 11.675 19.016 L 20.294 27.635 C 20.855 28.196 21.764 28.196 22.325 27.635 C 22.886 27.074 22.886 26.164 22.325 25.603 L 14.722 18 Z"
                            fill="currentColor"
                        />
                        </svg>
                    </button>
                </div>


 </>
             ) : (
                <>
             
                   <div className="videostack" >
                    {
                    videos.map((clip,index)=>{
                         let offset= index-activeindex
                         const half = Math.floor(videos.length / 2);

                            if (offset > half) offset -= videos.length;
                            if (offset < -half) offset += videos.length;
                         return(
                        <div key={index}
                             className="videocard"
                             onClick={()=>setActiveindex(index)}
                             style={{
                                transform:`translateX(${offset * 120}px)
                                scale(${1-Math.abs(offset) * 0.15})`,
                                zIndex: videos.length - Math.abs(offset),
                                opacity: Math.abs(offset) > 2 ? 0 : 1,
                                boxShadow: offset === 0 ? "none": "0px 0px 50px -2px rgba(0,0,0,1)"
                                }}>

                            <video key={index} src={clip.src} muted autoPlay loop className="video"></video>
                            
                        </div>
                         )

                        })
                }
                

                    </div>
                    <div className="spriteholderr">
                        <span className="leftarrow" onClick={leftslide}></span>
                        <span className="rightarrow" onClick={rightslide}></span>
                    </div>
                </>
      )}
                     

            </div>     
        </div>

        </>
      
    )
}