import Hero from '../components/Hero';
import Categories from '../components/Categories';
import Products from '../components/ProductGrid';
import CustomFurniture from '../components/CustomFurniture';
import Features from '../components/Features';
import About from '../components/About';
import Reviews from '../components/Reviews';
import Contact from '../components/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <div id="products">
        <Products />
      </div>
      <CustomFurniture />
      <Features />
      <About />
      <Reviews />
      <Contact />
    </>
  );
}
