import useProducts from '../hooks/useProducts';

import Hero from '../components/Hero';
import MenuSectionHeading from '../components/MenuSectionHeading';
import ProductCard from "../components/ProductCard";
import FeaturedOffers from '../components/FeaturedOffers';
import AboutUs from '../components/AboutUs';


export default function Home() {
  const { products, loading, error } = useProducts();
  console.log(products[0]);
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    
    <div>  
        <Hero />
    </div>
  );
}

