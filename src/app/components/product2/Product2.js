"use client";

import "../product/Productlist.css";
import { useRef } from "react";
import {Swiper,SwiperSlide} from 'swiper/react';
import {Navigation} from 'swiper/modules';
import "swiper/css";
import "swiper/css/free-mode";

import { useDispatch, useSelector } from "react-redux";
import {
  addToWishlist,
  removeFromWishlist,
} from "@/store/wishlistSlice";


export default function Product2() {
   const product = [
    {
      id: "p2-1",
      video: "https://cdn7.fireworktv.com/medias/2024/10/7/1728302729-egpoajqd/transcoded/540/TMKU0087YLW.mp4",
      simg:"https://assets.abfrlcdn.com/img/app/product/1/1078026-16668736.jpg",
      name: "Yellow Ochre Zero Point Collar Single Kurta very nice wear",
    
      price: "₹ 5,999",
    },
    {
      id: "p2-2", 
     video: "https://cdn7.fireworktv.com/medias/2024/10/7/1728302729-egpoajqd/transcoded/540/TMKU0087YLW.mp4",
       simg:	"https://assets.abfrlcdn.com/img/app/product/1/1077449-16665490.JPG",
      name: "Ivory Kurta Dark light pattern diamond Set super quality",
      price: "₹ 6,499",
    },
    {
      id: "p2-3",
      video: "https://cdn1.fireworktv.com/medias/2024/10/7/1728302955-iugjychf/transcoded/540/TMKU0091GRN.mp4",
      name: "Pink Embroidered Kurta",
      simg:"https://assets.abfrlcdn.com/img/app/product/1/1077443-16665460.jpg",
      price: "₹ 5,499",
    },
    {
      id: "p2-4",
      video: "https://cdn1.fireworktv.com/medias/2024/10/7/1728300875-begwpkqr/transcoded/540/TMKS0045PIN.mp4",
      name: "Beige Kurta Bundi",
      simg:"https://assets.abfrlcdn.com/img/app/product/1/1077443-16665460.jpg",
      price: "₹ 6,999",
    },
    {
      id: "p2-5",
      video: "https://cdn4.fireworktv.com/medias/2024/8/9/1723200743-igfsqxto/transcoded/540/TMKJBB1619Lilac.mp4",
      name: "Blue Festive Kurta",
      simg:"https://assets.abfrlcdn.com/img/app/product/1/1077459-16665548.jpg",
      price: "₹ 4,999",
    },
    {
      id: "p2-6",
      video: "https://cdn4.fireworktv.com/medias/2024/8/9/1723200743-igfsqxto/transcoded/540/TMKJBB1619Lilac.mp4",
      name: "Blue Festive Kurta",
      simg:"https://assets.abfrlcdn.com/img/app/product/1/1077459-16665548.jpg",
      price: "₹ 4,999",
    },
    {
      id: "p2-7",
      video: "https://cdn7.fireworktv.com/medias/2024/10/7/1728302729-egpoajqd/transcoded/540/TMKU0087YLW.mp4",
      simg:"https://assets.abfrlcdn.com/img/app/product/1/1078026-16668736.jpg",
      name: "Yellow Ochre Zero Point Collar Single Kurta very nice wear",
    
      price: "₹ 5,999",
    },
    {
      id: "p2-8",
      video: "https://cdn7.fireworktv.com/medias/2024/10/7/1728302729-egpoajqd/transcoded/540/TMKU0087YLW.mp4",
      simg:"https://assets.abfrlcdn.com/img/app/product/1/1078026-16668736.jpg",
      name: "Yellow Ochre Zero Point Collar Single Kurta very nice wear",
    
      price: "₹ 5,999",
    },
  ];
  const dispatch = useDispatch();
  const videoref=useRef({})

const wishlistItems = useSelector(
  (state) => state.wishlist.items
);

const isInWishlist = (id) =>
  wishlistItems.some((item) => item.id === id);

const toggleWishlist = (product) => {
  if (isInWishlist(product.id)) {
    dispatch(removeFromWishlist(product.id));
  } else {
    dispatch(addToWishlist(product));
  }
};


  return (
   <>
    <div className="productbox">
      

        <Swiper
          modules={[Navigation]}
          slidesPerView="auto"
          spaceBetween={10}
          navigation
      
        //   breakpoints={{
        //     320:{slidesPerView: 1.5},
        //     640:{slidesPerView: 2},
        //     720:{slidesPerView: 3},
        //     1024:{slidesPerView: 4}
        //   }}
          
        >
    {product.map((item)=>{
        
        
        return (
      <SwiperSlide key={item.id} style={{width:200}}>
        <div className="pro2box"
         onMouseEnter={() => {
          videoref.current[item.id]?.play();
        }}
        onMouseLeave={() => {
             const video = videoref.current[item.id];
          if (video) {
            video.pause();
            video.currentTime = 0;
          }
        }}
    
        >
          <div className="upper">
             <div className="icon-stack">
               <span
                className={`sprite wishlist ${
                      isInWishlist(item.id) ? "active" : ""
                      }`}
                      onClick={() => toggleWishlist(item)}
            ></span>
            

            </div>
     <video 
    ref={(el) => (videoref.current[item.id] = el)}
     src={item.video} 
     alt={item.id} 
     muted 
     loop  
     playsInline/>
      <span className="playicon">
        <svg
            viewBox="0 0 40 40"
            className="playsvg"
            aria-hidden="true"
        >
            <path
            d="M 14.9765 29.3996 C 14.1117 29.3996 13.5 28.7316 13.5 27.654 V 12.2456 C 13.5 11.1788 14.1117 10.5 14.9765 10.5 C 15.3703 10.5 15.7224 10.6277 16.1365 10.8604 L 28.7505 18.312 C 29.6575 18.8615 30.0372 19.271 30.0372 19.9498 C 30.0372 20.6286 29.6575 21.0489 28.7505 21.5876 L 16.2949 28.9471 C 15.8097 29.238 15.4195 29.3996 14.9765 29.3996 Z"
            fill="currentColor"
            />
        </svg>
        </span>

      </div>
      <div className="lowerpro2">
         <img src={item.simg} alt={item.id} className="pro2"/>
         <div className="details">

        <p >{item.name}</p>
        <p>{item.price}</p>
         </div>
      </div>

    </div>
    </SwiperSlide>
    )})}
    </Swiper>



    </div>
   </>
  );
}
