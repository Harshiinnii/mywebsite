
"use client"

import "./Breadcrumbs.css"



export default function Breadcrumbs(){
const breadcrumbs=["Home","Wedding","Shop By Ocassion","Haldi(210)"]

    
    return(
        <div className="breadcrumbs">

            {breadcrumbs.map((item,index)=>(
                   
            <div key={index}>

                {index === breadcrumbs.length - 1 ? (
                    
                    <span className="current">{item}</span>
                ) : (
                    <span>{item}</span>
                )}

                {index < breadcrumbs.length - 1 && (
                    <span className="seperator"> / </span>
                )}

            </div>
   

         ))}
                
                           
        </div>
    )

}