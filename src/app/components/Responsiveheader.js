"use client";
import Header from "./header/Header";
import Dheader from "./dheader/Dheader";
import { useEffect, useState } from "react";


export default function Responsiveheader() {
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
  const media = window.matchMedia("(max-width: 768px)");
  setMobile(media.matches);

  const handler = (e) => setMobile(e.matches);
  media.addEventListener("change", handler);

  return () => media.removeEventListener("change", handler);
}, []);


  return <>{
    mobile ? <Header /> : <Dheader />}
    
  
  </>;
}
