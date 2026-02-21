  import "./page.css";


  import Productlist from "./components/product/Productlist";
  import Herobanner from "./Herobanner/Herobanner";
  import VideoComponent from "./Videocomp/Videocomponent";
  import Product2 from "./components/product2/Product2";

  import Responsiveheader from "./components/Responsiveheader"
  export default function Home() {


    return (
      <div className="main-page">
        
      <Responsiveheader/>
        <Herobanner/>
        <VideoComponent />
        <Productlist />
        <Product2/>
      </div>  
    );
  }
