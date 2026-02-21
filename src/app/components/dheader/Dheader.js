import { useState,useEffect} from "react"
import "./Dheader.css"
import Megamenu from "./Megamenu"

import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";

export default function Dheader(){

    const [menudata, setMenudata] = useState(null);

    useEffect(()=>{
        const fetchmenu = async()=>{
            const res= await fetch("/api/menu")
            const data=await res.json()
            setMenudata(data)
        }
     fetchmenu()
    },[])

    const [activemenu,setActivemenu]=useState(null)
      const router = useRouter();

const handleMenuClick = (menuItem) => {

    if(menuItem.hasChildren) return;

    const url = menuItem.siteLinkRewrite;

    if (url.startsWith("http")) {
        window.location.href = url;
    } else {
        router.push(url);
    }

    setActivemenu(null);
};

const wishlistCount = useSelector(
  (state) => state.wishlist.items.length
);




    return(
        <>
        <div className="headercomp"
        onMouseLeave={()=>setActivemenu(null)}>

             <div className="topheader">
           
            <div className="menuright"> 
                    <div className="india">
                        <span className="sprite india"></span>
                        INR (₹)
                    </div>
                    <div className="fs">
                        <a href="">Find Stores</a>
                    </div>
                    <div className="to">
                        <a href="">Track Orders</a>
                    </div>
            </div>

        </div>
          <div className="bottomheader">
              <span className="sprite tasva"></span>
              <div className="middle">
                      {menudata?.results.map((item)=>(
                          <div
                          key={item.menuL0LinkId}
                          className="ddm"
                          onMouseEnter={()=>{
                             if(item.hasChildren){
        setActivemenu(item.name);
    }
                          }}
                          onClick={()=>handleMenuClick(item)}
                        
                          >
                          <span>{item.name}</span>
                          <div className="hoverline"></div>

                          {activemenu === item.name &&
                              <Megamenu
                              menuname={item.name}
                              menudata={menudata}
                              closemenu={()=>setActivemenu(null)}
                              
                              />
                          
                          }

                          </div>

                      ))}
              </div>
              <div className="righticons">
                  <span className="sprite s" ></span> 
                 <div className="wishlist-icon"
                   onClick={() => router.push("/wishlist")}>
                        <span className="sprite h"></span>

                        {wishlistCount > 0 && (
                            <span className="wishlist-badge">
                                {wishlistCount}
                            </span>
                        )}
                  </div>

                  <span className="sprite p"></span>
                  <span className="sprite c"></span>
                  <span className="sprite logo"></span>

              </div>

          </div>
          </div>
        

          
          
          
          </>
      )
  }