import "./page.css";
import Header from "./components/header/Header";
import Productlist from "./components/product/Productlist";
import Herobanner from "./Herobanner/Herobanner";
import VideoComponent from "./Videocomp/Videocomponent";
import Product2 from "./components/product2/Product2";

export default function Home() {
  return (
    <div className="main-page">
      <Header />
      <Herobanner/>
      <VideoComponent />
      <Productlist />
      <Product2/>
    </div>
  );
}
