import useProducts from '../hooks/useProducts';
import Hero from '../components/Hero';
import BestSellers from '../components/BestSellers';
import WhyChooseUs from '../components/WhyChooseUs';
import OurCoffeeExperience from '../components/OurCoffeeExperience';

export default function Home() {
  const { products, loading, error } = useProducts();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <main
      className="w-100"
      style={{ backgroundColor: '#F5EFE6' }}
    >
      <Hero />
      <BestSellers />
      <WhyChooseUs />
      <OurCoffeeExperience />
    </main>
  );
}
