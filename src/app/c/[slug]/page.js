import Breadcrumbs from "@/app/components/ui/breadcrumbs/Breadcrumbs";
import Productpage from "@/app/components/productpage/Productpage";
import "./page.css";
import Mproductpage from "@/app/components/productpage/Mproductpage";

  export default async function CategoryPage() {



    return (
      <div className="category-page">
      <Breadcrumbs />
      <div className="desktop">
      <Productpage/>
      </div>
      <div className="mobile">
        <Mproductpage/>
      </div>
      </div>
    );
  }
