    "use client"
    import "./Herobanner.css";
    import {useState , useEffect } from "react"
    export default function Herobanner(){

        const [activeindex,setActiveindex]= useState(0)
        const [mobile,setMobile]=useState(false)

        useEffect(()=>{
                const media=window.matchMedia("(max-width: 1023px)");

                setMobile(media.matches);

                const listener=(e)=>setMobile(e.matches);

                media.addEventListener("change", listener);

                return () => media.removeEventListener("change", listener);

        },[]);

        const images=[
            {
                id:0,
                mrc:"https://imagescdn.tasva.com/uploads/micrositmedia/production/Shubman_Gill_Banner_4470_1767623485083.jpg",
                dsrc:"https://imagescdn.tasva.com/uploads/micrositmedia/production/Shubman_Gill_Banner_4470_1767619847926.jpg"

            },

            {
                id:1,
                mrc:"https://imagescdn.tasva.com/uploads/micrositmedia/production/Workwear_4470_1767623519965.jpg",
                dsrc:"https://imagescdn.tasva.com/uploads/micrositmedia/production/Workwear_4470_1767619906972.jpg",
            },
            {
                id:2,
                mrc:"https://imagescdn.tasva.com/uploads/micrositmedia/production/Makar_Sankrantpongal_4470_1767623558747.jpg",
                dsrc:"https://imagescdn.tasva.com/uploads/micrositmedia/production/Makar_Sankrantpongal_4470_1767619951863.jpg"
            },


        ]

        const rightslide =()=>{
            setActiveindex(
                (curr)=>(curr === images.length-1 ? 0: curr+1)
            )
        }
        const leftslide = ()=>{
            setActiveindex(
                (curr)=>(curr === 0 ? images.length-1 : curr-1)
            )
        }
        return(

            <>
            <div className="hero-banner">
            <div className="hero-media">
                <div className="carouseltrack" style={{transform: `translateX(-${activeindex*100}%)`}}>

                {images.map((image)=>{
                    return (
                        
                            <img key={image.id} src={mobile? image.mrc : image.dsrc} alt="" className="carouselimg" />                        
                    )
                })}
                </div>
                <div className="spriteholderr">
                <span className="leftarroww" onClick={leftslide}></span>
                <span className="rightarroww" onClick={rightslide}></span>

                </div>  

            </div>
                <div className="dots">
                {images.map((_,index)=>(
                    <span 
                    key={index}
                    className={`dot ${activeindex === index ? "active" : ""}`}      
                    onClick={()=>setActiveindex(index)} >
                    </span>
                ))}

            </div>

            </div>

            
            </>
        )
    }