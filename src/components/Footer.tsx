import { Instagram, Twitter, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-forest text-sand/70 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <h3 className="font-serif text-3xl text-sand font-medium mb-6">Aethel</h3>
            <p className="text-sm font-light leading-relaxed max-w-sm">
              Timepieces crafted to honor the quiet beauty and steadfast rhythms of the natural world.
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-sand font-medium mb-6">Collections</h4>
            <ul className="space-y-4 text-sm font-light">
              <li><Link to="/collection" className="hover:text-sand transition-colors">The Heritage Collection</Link></li>
              <li><Link to="/collection?filter=Automatic" className="hover:text-sand transition-colors">Automatic Pieces</Link></li>
              <li><Link to="/collection?filter=Quartz" className="hover:text-sand transition-colors">Quartz Precision</Link></li>
              <li><Link to="/collection?filter=Limited Edition" className="hover:text-sand transition-colors">Limited Editions</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-sand font-medium mb-6">Support</h4>
            <ul className="space-y-4 text-sm font-light">
              <li><Link to="/inquire" className="hover:text-sand transition-colors">Contact & FAQ</Link></li>
              <li><Link to="/inquire" className="hover:text-sand transition-colors">Shipping Information</Link></li>
              <li><Link to="/inquire" className="hover:text-sand transition-colors">Warranty & Care</Link></li>
              <li><Link to="/inquire" className="hover:text-sand transition-colors">Find a Boutique</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-sand font-medium mb-6">Social</h4>
            <div className="flex gap-6">
              <a href="#" className="hover:text-sand transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-sand transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-sand transition-colors"><Facebook size={20} /></a>
            </div>
          </div>

        </div>

        <div className="border-t border-sand/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs tracking-widest font-light">
          <p>&copy; {new Date().getFullYear()} Aethel Watches. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/inquire" className="hover:text-sand transition-colors">Privacy Policy</Link>
            <Link to="/inquire" className="hover:text-sand transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
