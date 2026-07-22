import {useEffect,useState} from "react";

import {
getCategories,
getBrands,
getFeaturedProducts,
getLatestProducts,
getTopRatedProducts
}
from "../services/homeService";


import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import Footer from "../components/Footer";

import CategoryCard from "../components/CategoryCard";
import BrandCard from "../components/BrandCard";
import ProductSection from "../components/ProductSection";


function Home(){


const [categories,setCategories]=useState([]);
const [brands,setBrands]=useState([]);

const [featured,setFeatured]=useState([]);
const [latest,setLatest]=useState([]);
const [topRated,setTopRated]=useState([]);



useEffect(()=>{


loadData();


},[]);



const loadData=async()=>{

try{


const categoryRes=
await getCategories();


const brandRes=
await getBrands();


const featuredRes=
await getFeaturedProducts();


const latestRes=
await getLatestProducts();


const topRes=
await getTopRatedProducts();



setCategories(
categoryRes.data.categories
);


setBrands(
brandRes.data.brands
);


setFeatured(
featuredRes.data.products
);


setLatest(
latestRes.data.products
);


setTopRated(
topRes.data.products
);



}
catch(error){

console.log(error);

}

};



return (

<>


<Navbar/>


<Banner/>


<section>

<h2>
Active Categories
</h2>


<div className="row">

{
categories.map(category=>(

<CategoryCard
key={category._id}
category={category}
/>

))
}

</div>


</section>



<section>

<h2>
Popular Brands
</h2>


<div className="row">


{
brands.map(brand=>(

<BrandCard
key={brand._id}
brand={brand}
/>

))
}


</div>


</section>




<ProductSection

title="Featured Products"

products={featured}

/>



<ProductSection

title="Latest Products"

products={latest}

/>




<ProductSection

title="Top Rated Products"

products={topRated}

/>



<Footer/>


</>


)

}


export default Home;