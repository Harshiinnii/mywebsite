"use client";

import { useSelector } from "react-redux";
import "./page.css"

export default function WishlistPage() {

    const items = useSelector(
        (state) => state.wishlist.items
    );
 


    return (
        <div 
        className="wishnice">

            <h1>Your Wishlist</h1>

            {items.length === 0 ? (
                <p>No items in wishlist</p>
            ) : (
                <div className="wishlistgrid">
                    {items.map(item => (
                        <div key={item.id}>

                            {item.video ? (
                                        <video
                                            src={item.video}
                                            width={150}
                                            muted
                                            loop
                                            autoPlay
                                            playsInline    />
                                    
                                    ) : (
                                        <img
                                            src={item.img}
                                            width={150}
                                            alt={item.name}/>
                                        
                            )}

                            <p>{item.name}</p>
                            <p>{item.price}</p>
                        </div>
                    ))}
                </div>  
            )}

        </div>
    );
}
