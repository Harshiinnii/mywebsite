"use client"
import "./Mproductpage.css"
import {useState, useEffect } from "react"
export default function Mproductpage(){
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
const filters = [
  { label:"Occasion", key:"occasion", items:ocassionitems, type:"checkbox"},
  { label:"Pattern", key:"pattern", items:patternitems, type:"checkbox"},
  { label:"Fit", key:"fit", items:fititems, type:"checkbox"},
  { label:"Category", key:"category", items:categoryitems, type:"checkbox"},
  { label:"Sizes", key:"sizes", items:sizesitems, type:"checkbox"},
  { label:"Color", key:"color", items:coloritems, type:"color"},
  { label:"Price", key:"price", type:"price"}
];
    const [sortOpen, setSortOpen] = useState(false);
    const [selectedSort, setSelectedSort] = useState("new");


    const [tempFilters, setTempFilters] = useState({});
    const [appliedFilters, setAppliedFilters] = useState({});



    const [filterOpen, setFilterOpen] = useState(false);
    const [activeFilter, setActiveFilter] = useState(filters[0]);

 
    const[mproducts,setMproducts]=useState([]);
    useEffect(()=>{
        async function fetchmproducts(){

            try{
                    const res=await fetch("/api/products")
                    const data=await res.json();
                    setMproducts(data)
            
            }catch(err){
                console.log("error fetching products",err);
                
            }
        }
        fetchmproducts();
    },[])

    const minLimit = 999;
        const maxLimit = 26999;
        const [price, setPrice] = useState({min: 999,max: 26999 });
        const minPercent =((price.min - minLimit) / (maxLimit - minLimit)) * 100;

        const maxPercent =((price.max - minLimit) / (maxLimit - minLimit)) * 100;   

    useEffect(() => {
    document.body.style.overflow = filterOpen ? "hidden" : "auto";
}, [filterOpen]);






    const sortOptions = [
    { id: 1, label: "New Arrivals", value: "new" },
    { id: 2, label: "Bestselling", value: "best" },
    { id: 3, label: "Price, Low to High", value: "lowHigh" },
    { id: 4, label: "Price, High to Low", value: "highLow" },
];


    return(
        <>
          <p className="mtitle">Haldi Dresses for Men</p>
          <div className="fandshead">
            <div className="fands">

               <div className="btn" onClick={() => setFilterOpen(true)}>
                        <span>FILTER </span>
                        <span className="sprite filterIcon"></span>
                    </div>
                                    {filterOpen && (

                        <div 
                            className="filterBackdrop"
                            onClick={() => setFilterOpen(false)}
                        >

                            <div 
                                className="filterDrawer"
                                onClick={(e)=>e.stopPropagation()}
                            >

                               
                                <div className="filterHeader">
                                    <span>Filters {Object.values(appliedFilters).length>0 ? `(${Object.values(appliedFilters).length})` : ""}</span>

                                    <span 
                                        className="closebtn"
                                        onClick={()=>setFilterOpen(false)}
                                    >
                                        
                                    </span>
                                </div>
                                <div className="appliedfilters">

                                    {Object.keys(appliedFilters).length === 0 && (
                                        <span className="nofilter">No filters applied</span>
                                    )}

                                    {Object.entries(appliedFilters).map(([key, values]) => (

                                        values.map(value => (

                                            <div key={key+value} className="filterChip">

                                               <div>{value}</div> 

                                                <span
                                                    className="mclosebtn"
                                                    onClick={()=>{
                                                        setAppliedFilters(prev=>{

                                                            const updated = {...prev};

                                                            updated[key] = updated[key].filter(v=>v!==value);

                                                            if(updated[key].length===0){
                                                                delete updated[key];
                                                            }

                                                            return updated;
                                                        })
                                                    }}
                                                />

                                            </div>

                                        ))
                                    ))}

                                    </div>


                                <div className="filterBody">

                                   
                                    <div className="filterCategories">
                                        {filters.map(filter => (

                                            <div
                                                key={filter.key}
                                                className={`filterdiv ${
                                                    activeFilter.key === filter.key ? "activeFilter" : ""
                                                }`}
                                                onClick={()=>setActiveFilter(filter)}
                                            >
                                                {filter.label}
                                            </div>

                                        ))}
                                    </div>


                                    <div 
                                        key={activeFilter.key}
                                        className="filterOptions"
                                        >


                                    
                                        {activeFilter.type === "price" && (
                                            <div className="pricebox">
                                            <div className="pricel">
                                                <div className="pricelabel">
                                                <div className="pricelbtn">₹ {price.min}</div>
                                                -
                                                <div className="pricelbtn">₹ {price.max}</div>
                                                </div>

                                                <div className="sliderWrapper">
                                                <input
                                                    type="range"
                                                    min={minLimit}
                                                    max={maxLimit}
                                                    value={price.min}
                                                    onChange={(e) => {
                                                    const value = Math.min(
                                                        Number(e.target.value),
                                                        price.max - 500
                                                    );
                                                    setPrice((prev) => ({ ...prev, min: value }));
                                                    }}
                                                    onMouseDown={(e) => e.stopPropagation()}
                                                    className="thumb thumbleft"
                                                />

                                                <input
                                                    type="range"
                                                    min={minLimit}
                                                    max={maxLimit}
                                                    value={price.max}
                                                    onChange={(e) => {
                                                    const value = Math.max(
                                                        Number(e.target.value),
                                                        price.min + 500
                                                    );
                                                    setPrice((prev) => ({ ...prev, max: value }));
                                                    }}
                                                    onMouseDown={(e) => e.stopPropagation()}
                                                    className="thumb thumbright"
                                                />

                                                <div className="sliderTrack" />

                                                <div
                                                    className="sliderRange"
                                                    style={{
                                                    left: `${minPercent}%`,
                                                    width: `${maxPercent - minPercent}%`,
                                                    }}
                                                />
                                                </div>
                                            </div>
                                            </div>
                                        )
                                    }


                                    {activeFilter.type === "checkbox" && 
                                        activeFilter.items.map(item => (

                                            <label key={item} className="filterOption">

                                                        <input
                                                            type="checkbox"
                                                            hidden
                                                            checked={(appliedFilters[activeFilter.key] || []).includes(item)}
                                                            onChange={(e)=>{

                                                                const checked = e.target.checked;

                                                                setAppliedFilters(prev=>{

                                                                    const existing = prev[activeFilter.key] || [];

                                                                    if(checked){
                                                                        return {
                                                                            ...prev,
                                                                            [activeFilter.key]: [...existing, item]
                                                                        }
                                                                    }

                                                                    const updated = existing.filter(v=>v!==item);

                                                                    if(updated.length === 0){
                                                                        const clone = {...prev};
                                                                        delete clone[activeFilter.key];
                                                                        return clone;
                                                                    }

                                                                    return {
                                                                        ...prev,
                                                                        [activeFilter.key]: updated
                                                                    };
                                                                })
                                                            }}
                                                        />

                                                        <div className="fiteritem">
                                                            <div className={`checkdappa ${
                                                                (appliedFilters[activeFilter.key] || []).includes(item)
                                                                    ? "checked"
                                                                    : ""
                                                            }`}></div>

                                                            <span className="checkdeets">{item}</span>
                                                        </div>

                                                    </label>


                                        ))
                                    }

                                    {activeFilter.type === "color" && 
                                        activeFilter.items.map(color => (

                                            <label key={color.name} className="colorOption">

                                            <input
                                                type="checkbox"
                                                hidden
                                                checked={(appliedFilters.color || []).includes(color.name)}
                                                onChange={(e)=>{

                                                    const checked = e.target.checked;

                                                    setAppliedFilters(prev=>{

                                                        const existing = prev.color || [];

                                                        if(checked){
                                                            return {
                                                                ...prev,
                                                                color:[...existing, color.name]
                                                            }
                                                        }

                                                        const updated = existing.filter(v=>v!==color.name);

                                                        if(updated.length === 0){
                                                            const clone = {...prev};
                                                            delete clone.color;
                                                            return clone;
                                                        }

                                                        return {
                                                            ...prev,
                                                            color:updated
                                                        };
                                                    })
                                                }}
                                            />

                                            <span
                                                className="colorcircle"
                                                style={{background:color.hex}}
                                            />

                                            {color.name}

                                        </label>


                                        ))
                                    }

                                </div>


                                </div>

                                {/* FOOTER */}
                                <div className="filterFooter">
                                    <div className="btnfoot clear">
                                     <button onClick={()=> setActiveFilter({})} >CLEAR ALL</button>
                                    </div>
                                    <div className="btnfoot filter">
                                    <button >SEE RESULTS</button>
                                    </div>
                                   
                                </div>

                            </div>

                        </div>
                    )}


                    <div className="btn" onClick={() => setSortOpen(true)}>
                        <span>SORT</span>
                        <span className="sprite sortIcon"></span>
                      
                    </div>
                      {sortOpen && (
                           <div 
                                    className="backdrop"
                                    onClick={() => setSortOpen(false)}
                                >
                                    <div 
                                        className="bottomSheet"
                                        onClick={(e)=>e.stopPropagation()}
                                    >
                                        <div className="sortHeader">
                                            <span>Sort</span>

                                            <span 
                                                className="sprite modalCloseIcon"
                                                onClick={()=>setSortOpen(false)}
                                            >
                                                
                                            </span>
                                        </div>

                                        <ul className="sortList">
                                            {sortOptions.map(option => (
                                                <li
                                                    key={option.id}

                                                    className={`sortItem
                                                        ${selectedSort === option.value ? "activeSort" : ""}
                                                        ${option.value === "new" ? "sortItemfirst" : ""}
                                                    `}
                                                    onClick={()=>{
                                                        setSelectedSort(option.value);
                                                        setSortOpen(false);
                                                    }}
                                                >
                                                    {option.label}
                                                </li>
                                            ))}
                                        </ul>

                                    </div>
                                </div>
                        )}


            </div>
            <div className="views">
                <div className="tile"></div>
                <div className="secondtile">
                    <div className="st"></div>
                    <div className="st"></div>
                    <div className="st"></div>
                    <div className="st"></div>
                </div>
            </div>
          </div>
          <div className="filterapplied">

          </div>
          <div className="plpcontainer">
         
            {mproducts.map(product=>{
                 const firstImage = product?.Media?.Images?.[0];

                                    const imageUrl = firstImage
                                        ? `https://imagescdn.tasva.com/img/app/product/1/${firstImage.Name}.${firstImage.Extension}?auto=format&w=600`
                                        : "/placeholder.png";
                 return(

                <div className="mproductcard" key={product.ProductID}>
                <div className="top">
                    <img src={imageUrl} alt={product.Name} />
                </div>
                <div className="deets">
                     <div className="dtitle">{product.Name}</div>
                    <div className="dprice">₹ {product.SellingPrice}</div>
                </div>
            </div>
                 )
            })}
          </div>

        </>
    )
}

