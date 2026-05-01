import Hero from '../components/Hero';
import Collection from '../components/Collection';
import Materials from '../components/Materials';
import BrandStory from '../components/BrandStory';
import Craftsmanship from '../components/Craftsmanship';
import Bespoke from '../components/Bespoke';
import Journal from '../components/Journal';
import Testimonials from '../components/Testimonials';
import SocialGrid from '../components/SocialGrid';
import Faq from '../components/Faq';
import Contact from '../components/Contact';
import Newsletter from '../components/Newsletter';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Collection />
      <Materials />
      <BrandStory />
      <Craftsmanship />
      <Bespoke />
      <Journal />
      <Testimonials />
      <SocialGrid />
      <Faq />
      <Contact />
      <Newsletter />
    </main>
  );
}
