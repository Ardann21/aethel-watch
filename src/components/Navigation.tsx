import { motion, AnimatePresence } from 'motion/react';
import { Search, Menu, X, Instagram, Twitter, Facebook } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { allProducts } from '../data/products';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Collection', href: '/collection' },
    { name: 'Brand Story', href: '/story' },
    { name: 'Journal', href: '/journal' },
  ];

  const searchResults = searchQuery.trim() 
    ? allProducts.filter(p => {
        const query = searchQuery.trim().toLowerCase();
        const cleanName = p.name.toLowerCase().replace(/^the\s+/, '');
        return cleanName.startsWith(query) || p.name.toLowerCase().startsWith(query);
      })
    : [];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out border-b border-transparent ${
          isScrolled 
            ? 'bg-sand/90 backdrop-blur-md py-4 border-pine/10' 
            : 'bg-transparent py-6 border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          
          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-ink z-50"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Nav Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-8 w-1/3">
            {navLinks.map((link) => (
              link.href.startsWith('/#') ? (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-sm uppercase tracking-widest text-ink/80 hover:text-pine transition-colors font-medium"
                >
                  {link.name}
                </a>
              ) : (
                <Link 
                  key={link.name} 
                  to={link.href}
                  className="text-sm uppercase tracking-widest text-ink/80 hover:text-pine transition-colors font-medium"
                >
                  {link.name}
                </Link>
              )
            ))}
          </nav>

          {/* Logo */}
          <div className="w-1/3 flex justify-center">
            <Link to="/" className="font-serif text-3xl font-medium tracking-wide text-forest z-50">
              Aethel
            </Link>
          </div>

          {/* Utilities */}
          <div className="w-1/3 flex justify-end items-center gap-6">
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="text-ink hover:text-pine transition-colors"
            >
              <Search size={20} />
            </button>
          </div>
        </div>

        {/* Search Bar Collapse */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="absolute top-full left-0 right-0 bg-sand border-b border-pine/10 overflow-hidden shadow-2xl"
            >
              <div className="max-w-3xl mx-auto px-6 py-8">
                <div className="flex items-center gap-4 border-b border-pine/20 pb-4">
                  <Search size={24} className="text-pine/50" />
                  <input 
                    type="text" 
                    placeholder="Search timepieces..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-transparent border-none outline-none text-xl font-serif placeholder:text-pine/30 text-forest"
                    autoFocus
                  />
                  <button onClick={() => {
                    setIsSearchOpen(false);
                    setSearchQuery('');
                  }}>
                    <X size={24} className="text-ink/50 hover:text-ink transition-colors" />
                  </button>
                </div>
                
                {/* Search Results */}
                {searchQuery.trim().length > 0 && (
                  <div className="mt-6 flex flex-col gap-2 max-h-[50vh] overflow-y-auto">
                    {searchResults.length > 0 ? (
                      searchResults.map(product => (
                        <button 
                          key={product.id}
                          onClick={() => {
                            setIsSearchOpen(false);
                            setSearchQuery('');
                            navigate(`/product/${product.id}`);
                          }}
                          className="flex items-center gap-6 p-4 hover:bg-sand-dark transition-colors text-left w-full group"
                        >
                          <img 
                            src={product.image} 
                            alt={product.name} 
                            className="w-16 h-16 object-cover bg-sand-dark group-hover:scale-105 transition-transform" 
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <h4 className="font-serif text-lg text-forest group-hover:text-pine transition-colors">{product.name}</h4>
                            <p className="text-xs uppercase tracking-widest text-ink/50">{product.category}</p>
                          </div>
                        </button>
                      ))
                    ) : (
                      <p className="text-ink/50 py-8 text-center font-light">No timepieces found matching "{searchQuery}"</p>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-sand z-40 flex flex-col justify-center px-8 lg:hidden"
          >
            <nav className="flex flex-col gap-8 mb-12">
              {navLinks.map((link) => (
                link.href.startsWith('/#') ? (
                  <motion.a 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    key={link.name} 
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="font-serif text-4xl text-forest hover:text-pine transition-colors"
                  >
                    {link.name}
                  </motion.a>
                ) : (
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    key={link.name}
                  >
                    <Link 
                      to={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="font-serif text-4xl text-forest hover:text-pine transition-colors"
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                )
              ))}
            </nav>
            <div className="flex gap-6 mt-12 border-t border-pine/20 pt-8 text-pine">
              <Instagram size={20} />
              <Twitter size={20} />
              <Facebook size={20} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
