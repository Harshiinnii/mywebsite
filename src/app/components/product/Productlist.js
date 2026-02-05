"use client";

import "./Productlist.css";
import ProductModal from "./Productmodal";
import {Swiper,SwiperSlide} from 'swiper/react';
import {Navigation} from 'swiper/modules';
import { useState } from "react";
import "swiper/css";
import "swiper/css/free-mode";

import { useDispatch, useSelector } from "react-redux";
import {
  addToWishlist,
  removeFromWishlist,
} from "@/store/wishlistSlice";

export default function Productlist() {
   const product = [
    {
      id: 1,
      img: "https://imagescdn.tasva.com/img/app/product/1/1189278-24801154.jpg?auto=format&w=600",
      name: "Dark Green Kurta Bundi Set",
      price: "₹ 5,999",
    },
    {
      id: 2, 
      img: "https://imagescdn.tasva.com/img/app/product/1/1189404-24814761.jpg?auto=format&w=600",
      name: "Ivory Kurta Set",
      price: "₹ 6,499",
    },
    {
      id: 3,
      img: "https://imagescdn.tasva.com/img/app/product/1/1189396-24810388.jpg?auto=format&w=600",
      name: "Pink Embroidered Kurta",
      price: "₹ 5,499",
    },
    {
      id: 4,
      img: "https://imagescdn.tasva.com/img/app/product/1/1189407-24816864.jpg?auto=format&w=600",
      name: "Beige Kurta Bundi",
      price: "₹ 6,999",
    },
    {
      id: 5,
      img: "https://imagescdn.tasva.com/img/app/product/1/1189407-24816864.jpg?auto=format&w=600",
      name: "Beige Kurta Bundi",
      price: "₹ 6,999",
    },
    {
      id: 6,
      img: "https://imagescdn.tasva.com/img/app/product/1/1189407-24816864.jpg?auto=format&w=600",
      name: "Beige Kurta Bundi",
      price: "₹ 6,999",
    },
    {
      id: 7,
      img: "https://imagescdn.tasva.com/img/app/product/1/1189278-24801154.jpg?auto=format&w=600",
      name: "Dark Green Kurta Bundi Set",
      price: "₹ 5,999",
    },
 
  ];
  const dispatch = useDispatch();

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

const [selectproduct,setSelectproduct]=useState(null)

  return (
   <>
    <div className="productbox">
      <div className="heading">
            Favourite Picks From Tarun Tahilini
      </div>
      <div className="btn">
          <button className="viewAllBtn">View all</button>
    </div>

        <Swiper
          modules={[Navigation]}
          slidesPerView="auto"
          spaceBetween={10}
          // breakpoints={{
          //   320:{slidesPerView: 1.5},
          //   640:{slidesPerView: 2},
          //   720:{slidesPerView: 3},
          //   1024:{slidesPerView: 4}
          // }}
        >
    {product.map((item)=>(
      <SwiperSlide key={item.id} style={{width:200}}>
        <div className="box">
          <div className="upper">
            <div className="icon-stack">
               <span
                className={`sprite wishlist ${
                      isInWishlist(item.id) ? "active" : ""
                      }`}
                      onClick={() => toggleWishlist(item)}
            ></span>
            <span 
            className="sprite cart"
            onClick={()=>setSelectproduct(item)}>
            </span>

            </div>
           

          <img src={item.img} alt={item.img} />
      </div>
      <div className="lower">
        <p>{item.name}</p>
        <p>{item.price}</p>
      </div>

    </div>
    </SwiperSlide>
    ))}
    </Swiper>
{selectproduct && (
    <ProductModal
        product={selectproduct}
        onClose={() => setSelectproduct(null)}
    />
)}



    </div>
   </>
  );
}
