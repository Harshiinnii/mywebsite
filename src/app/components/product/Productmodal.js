"use client";

import "./Productmodal.css";
import { useState } from "react";

export default function ProductModal({ product, onClose }) {
const [selectedsize, setSelectedsize] = useState(null);
const sizes = ["M", "L", "XL", "2XL"];

    return (
        <div className="modal-overlay" onClick={onClose}>
            
            <div 
                className="modal-box"
                onClick={(e) => e.stopPropagation()}
            >

                <div className="productd">
                <img src={product.img} alt={product.name} />
                <div className="productdtext">
                <p>{product.name}</p>
                <p>{product.price}</p>
                </div>
                <div className="close-btn" onClick={onClose}>
                    <img src="https://imagescdn.pantaloons.com/img/app/brands/pantaloons/svgicons/homePagesvg/closeIconNew.svg" alt="" />
                </div>

                </div>
                   <span className="seperator"></span>

                   <p className="selectst">Select size</p>
                   
                    <ul className="selectsize">
                        {sizes.map((size) => (
                            <li key={size}>
                                <button
                                    className={selectedsize === size ? "size-active" : ""}
                                    onClick={() => setSelectedsize(size)}
                                >
                                    {size}
                                </button>
                            </li>
                        ))}
                    </ul>

                   <span className="addtobag">
                    <button>ADD TO BAG</button>
                   </span>
                
            </div>
        </div>
    );
}
