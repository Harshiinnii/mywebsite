    "use client"

    import "./Productpage.css"
   
    import { useState,useEffect,useRef } from "react";
    import { Autoplay } from "swiper/modules";
    import { Swiper, SwiperSlide } from "swiper/react";
 
    import "swiper/css";
    import { useDispatch, useSelector } from "react-redux";

    import { addToWishlist,removeFromWishlist,} from "@/store/wishlistSlice";


   

    const ocassionitems=["Barati","Casual","Cocktail","Engagement","Haldi","Mehendi","Pooja","Pooja and festivals","Pre-wedding festivals","Reception","Sangeet","Shadi","Wedding"]
    const patternitems=["Brocade","Embroided","Jacquard","Woven"]
    const fititems=["Regular","Slim"]
    const categoryitems=["Achkan","Bundi","Kurta Bundi Set","Kurta Set","Shawls & Stoles","Sherwani","Shirts","Single Kurta"]
    const sizesitems=["Free-Size","XS","S","M","L","XL","XXL","XXXL","ONE-SIZE"]

    const coloritems = [
    {name:"Cream", hex:"#FFFDD0"},
    {name:"Light Yellow", hex:"#fff2a7ff"},
    {name:"Peach", hex:"rgba(255, 218, 185, 1)"},
    {name:"Yellow", hex:"#FFD700"},
    {name:"Yellow ochre", hex:"#e48e43ff"}
    ];
        
    const sortitem=["New Arrivals","Bestselling","Price,Low to High","Price,High to Low"]

const filters = [
  { label:"Occasion", key:"occasion", items:ocassionitems, type:"checkbox"},
  { label:"Pattern", key:"pattern", items:patternitems, type:"checkbox"},
  { label:"Fit", key:"fit", items:fititems, type:"checkbox"},
  { label:"Category", key:"category", items:categoryitems, type:"checkbox"},
  { label:"Sizes", key:"sizes", items:sizesitems, type:"checkbox"},
  { label:"Color", key:"color", items:coloritems, type:"color"},
  { label:"Price", key:"price", type:"price"}
];



    export default function Productpage(){
        
        const [activedrop, setActivedrop] = useState(null);
        const [sortOpen, setSortOpen] = useState(false);

        const [selectedSort, setSelectedSort] = useState("New Arrivals");

        const [products, setProducts] = useState([]);

        const dispatch = useDispatch();

        const wishlistItems = useSelector((state) => state.wishlist.items);
        const isInWishlist = (id) => wishlistItems.some((item) => item.id === id);

        const toggleWishlist = (product) => {

        if (isInWishlist(product.id)) {
            dispatch(removeFromWishlist(product.id));
        } else {
            dispatch(addToWishlist(product));
        }

        };

             


        useEffect(()=>{
            async function fetchproducts(){
                try{
                    
                    const res = await fetch("/api/products")
                    const data = await res.json();
                    setProducts(data)
                }catch(err){
                    console.log("error fetching products",err);
                    
                }finally{
                    setLoading(false)
                }
            }
            fetchproducts();
        },[])

        const [loading, setLoading] = useState(true);


        const [appliedFilters, setAppliedFilters] = useState({});


        const minLimit = 999;
        const maxLimit = 26999;
        const [price, setPrice] = useState({min: 999,max: 26999 });
        const minPercent =((price.min - minLimit) / (maxLimit - minLimit)) * 100;

        const maxPercent =((price.max - minLimit) / (maxLimit - minLimit)) * 100;

        const removeFilter = (key, value) => {

                setAppliedFilters(prev => {

                    const updated = { ...prev };

                    if(Array.isArray(updated[key])){

                        updated[key] = updated[key].filter(v => v !== value);

                        if(updated[key].length === 0){
                            delete updated[key];
                        }
                    }

                    else{
                        delete updated[key];
                    }

                    return updated;
                });
     };


        const swiperrefs = useRef({});




        return( 
            <>
            <div className="head">Wedding Dress for Groom</div>
            <div className="mainblock">

                <div className="filterhead">
                    {Object.keys(appliedFilters).length > 0 && (

                     <div className="appliedFilters">
                            {Object.entries(appliedFilters).map(([key, values]) => {

                                if(Array.isArray(values)){
                                    return values.map(v => (
                                        <div key={key+v} className="filterChip">
                                            {v}
                                            <span
                                                className="closebtn"
                                                onClick={(e)=>{
                                                    e.stopPropagation();
                                                    removeFilter(key, v);
                                                }}
                                            ></span>
                                        </div>
                                    ))
                                }

                                return (
                                
                                     <div key={key} className="filterChip">
                                            {values}
                                            <span className="closebtn"
                                            
                                            onClick={(e)=> {e.stopPropagation();
                                            removeFilter(key,values)}}></span>
                                        </div> 
                                     
                                )
                            })}

                     
                            {Object.keys(appliedFilters).length > 0 && (
                                <div
                                    className="clearall"
                                    onClick={()=>setAppliedFilters({})}
                                >
                                    Clear All
                                </div>
                            )}
                        </div>
                    )}
                    <div className="filtertop" > 
                         <div className="sort"
                     onClick={() => setSortOpen(prev => !prev)} >
                        <span>Sort</span>
                        <span className={`sortsprite ${sortOpen?"sortspriteopen":""}`}></span>
                        {sortOpen && (
                                <div className="sortdropdown">

                                    {sortitem.map((item, i) => (

                                        <div
                                        key={i}
                                        className={`sortoption ${
                                            selectedSort === item ? "activeSort" : ""
                                        }`}
                                        onClick={() => {
                                            setSelectedSort(item);
                                            setSortOpen(false);
                                        }}
                                        >
                                            {item}
                                        </div>

                                    ))}

                                </div>
                            )}
                    </div>                    
                        <div className="rightside">
                                    {filters.map(filter => (
                                        <div
                                        key={filter.key}
                                        className="rsd"
                                        onClick={() =>
                                            setActivedrop(prev =>
                                            prev === filter.key ? null : filter.key
                                            )
                                        }
                                        >
                                        <span className="filterlabel">{filter.label}</span>
                                        <span 
                                        className={`rsdsprite ${
                                                activedrop === filter.key ? "rsdspriteopen" : ""
                                            }`}></span>

                                        {activedrop === filter.key && (
                                            <div className="dropdown"
                                             onClick={(e)=>e.stopPropagation()}>

                                                    {filter.type === "price" && (

                                                        <div className="pricebox">
                                                            <div className="pricel">
                                                                <div className="pricelabel">
                                                                    <div className="pricelbtn">₹ {price.min}</div>
                                                                 -    <div className="pricelbtn">₹ {price.max}</div>
                                                            </div>

                                                            <div className="sliderWrapper">

                                                                   
                                                                    <input
                                                                        type="range"
                                                                        min={minLimit}
                                                                        max={maxLimit}
                                                                        value={price.min}

                                                                        onChange={(e)=>{
                                                                            const value = Math.min(
                                                                                Number(e.target.value),
                                                                                price.max - 500 
                                                                            );

                                                                            setPrice(prev=>({...prev, min:value}));
                                                                        }}
                                                                        onMouseDown={(e)=>e.stopPropagation()}
                                                                        


                                                                        className="thumb thumbleft"
                                                                    />

                                                                  
                                                                    <input
                                                                        type="range"
                                                                        min={minLimit}
                                                                        max={maxLimit}
                                                                        value={price.max}

                                                                        onChange={(e)=>{
                                                                            const value = Math.max(
                                                                                Number(e.target.value),
                                                                                price.min + 500
                                                                            );

                                                                            setPrice(prev=>({...prev, max:value}));
                                                                        }}
                                                                        onMouseDown={(e)=>e.stopPropagation()}
                                                                 

                                                                        className="thumb thumbright"
                                                                    />

                                                                   
                                                                    <div className="sliderTrack"/>

                                                                    <div
                                                                        className="sliderRange"
                                                                        style={{
                                                                            left:`${minPercent}%`,
                                                                            width:`${maxPercent - minPercent}%`
                                                                        }}
                                                                    />

                                                                </div>

                                                            </div>
                                                            

                                                            <button
                                                                className="applybtn"
                                                               onClick={()=>{
                                                                    setAppliedFilters(prev=>({
                                                                        ...prev,
                                                                        price:`₹${price.min} - ₹${price.max}`
                                                                    }));

                                                                    setActivedrop(null);
                                                                    }}

                                                            >
                                                                APPLY
                                                            </button>

                                                        </div>
                                                    )}

                                                    {filter.type !== "price" && (

                                                        <div className="ddmain">

                                                        
                                                            {filter.type === "color"
                                                                ? filter.items.map((item,i)=>(
                                                                    <label key={i} className="checkboxcolor">
                                                                        <span
                                                                            className="colorcircle"
                                                                            style={{backgroundColor:item.hex}}
                                                                        />
                                                                        {item.name}
                                                                    </label>
                                                                ))

                                                            
                                                                : filter.items.map((item,i)=>{

                                                            const value = item; 

                                                            return (
                                                                <label key={value} className="checkbox">

                                                                    <input
                                                                        type="checkbox"
                                                                        checked={(appliedFilters[filter.key] || []).includes(value)}
                                                                        onChange={(e)=>{
                                                                            const checked = e.target.checked;

                                                                            setAppliedFilters(prev=>{

                                                                                const existing = prev[filter.key] || [];

                                                                                if(checked){
                                                                                    return {
                                                                                        ...prev,
                                                                                        [filter.key]: [...existing, value]
                                                                                    }
                                                                                }

                                                                                return {
                                                                                    ...prev,
                                                                                    [filter.key]: existing.filter(i=>i!==value)
                                                                                }
                                                                            })
                                                                        }}
                                                                    />
                                                                     <span className="customBox"></span>
                                                                    {value}

                                                                </label>
                                                            )
                                                        })
                                                            }

                                                        </div>
                                                    )}

                                                    </div>

                                        )}

                                        </div>
                                    ))}
                        </div>
                    </div>
                       
                </div>
                
                                    
                    <div className="products">  
                        <div className="productbox">

                            {loading ? (
                                <p>Loading products...</p>
                            ) : (

                                products.map(product => {

                                    const firstImage = product?.Media?.Images?.[0];

                                    const imageUrl = firstImage
                                        ? `https://imagescdn.tasva.com/img/app/product/1/${firstImage.Name}.${firstImage.Extension}?auto=format&w=600`
                                        : "/placeholder.png";

                                    return (
                                        <div className="productcard" key={product.ProductID}>

                                            <div className="top"
                                             onMouseEnter={()=>{
                                                swiperrefs.current[product.ProductID]?.autoplay.start()
                                            }}
                                            onMouseLeave={()=>{
                                                swiperrefs.current[product.ProductID]?.autoplay.stop();
                                            }}
                                           >
                                             <span
                                                className={`plpsprite wishlist ${
                                                    isInWishlist(product.ProductID) ? "active" : ""
                                                }`}
                                                onClick={() =>
                                                    toggleWishlist({
                                                        id: product.ProductID,
                                                        name: product.Name,
                                                        price: product.SellingPrice,
                                                        image: imageUrl
                                                    })
                                                }
                                            ></span>
                                                <Swiper
                                                modules={[Autoplay]}
                                                    slidesPerView={1}
                                                    spaceBetween={0}
                                                    loop={true}
                                                    speed={500}

                                                    autoplay={{
                                                    delay:700,
                                                    disableOnInteraction:false
                                                    }}

                                                    onSwiper={(swiper)=>{
                                                        swiperrefs.current[product.ProductID] = swiper;
                                                        swiper.autoplay.stop(); 
                                                    }}
                                                >
                                                    {product?.Media?.Images?.map(img => {

                                                    const url = `https://imagescdn.tasva.com/img/app/product/1/${img.Name}.${img.Extension}?auto=format&w=600`;

                                                    return (
                                                        <SwiperSlide key={img.ID}>
                                                        <img src={url} alt={product.Name}/>
                                                        </SwiperSlide>
                                                    );
                                                    })}
                                                </Swiper>
                                            </div>


                                            <div className="bottom">
                                                <div className="deets">
                                                    <div className="title">
                                                        {product.Name}
                                                    </div>

                                                    <div className="price">
                                                        ₹ {product.SellingPrice}
                                                    </div>
                                                </div>

                                                <div className="eye"></div>
                                            </div>

                                        </div>
                                    );
                                })

                            )}

                        </div>


                    </div>

            </div>
            
            </>
        )
    }