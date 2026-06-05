
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const Header = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Solutions', path: '/solutions' },
    { name: 'Technology', path: '/technology' },
    { name: 'Industries', path: '/industries' },
    { name: 'Tender Readiness', path: '/tender-readiness' },
    { name: 'Careers', path: '/careers' },
    { name: 'Contact', path: '/contact' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex py-2 lg:py-3 items-center justify-between transition-all duration-300">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center transition-opacity duration-200 hover:opacity-80 flex-shrink-0 mr-4 hover:no-underline text-[hsl(var(--heading-color))]"
          >
            <img 
              src="https://horizons-cdn.hostinger.com/7038c288-3635-4816-a4a7-e3fd770c294e/84109f1156856a69b0f3dc73d30358b7.png" 
              alt="Gauravi Infrastructure Pvt Ltd" 
              className="h-10 md:h-12 lg:h-16 w-auto object-contain transition-all duration-300"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 text-sm transition-all duration-200 rounded-md ${
                  isActive(link.path)
                    ? 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] font-semibold shadow-sm hover:no-underline hover:text-[hsl(var(--primary-foreground))]'
                    : 'text-[hsl(var(--text-color))] hover:text-[hsl(var(--primary))] hover:bg-[hsl(var(--primary))/0.05] hover:no-underline font-medium'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block ml-4">
            <Link to="/contact" className="hover:no-underline">
              <Button className="bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] hover:bg-[hsl(var(--primary-hover))] transition-all duration-200 active:scale-[0.98] shadow-sm whitespace-nowrap">
                Request Company Profile
              </Button>
            </Link>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="transition-all duration-200 text-[hsl(var(--primary))] hover:bg-[hsl(var(--primary))/0.05]">
                <Menu className="h-7 w-7" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-4 mt-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`px-4 py-3 text-base transition-all duration-200 rounded-lg ${
                      isActive(link.path)
                        ? 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] font-bold shadow-sm hover:no-underline'
                        : 'text-[hsl(var(--text-color))] hover:text-[hsl(var(--primary))] hover:bg-[hsl(var(--primary))/0.05] hover:no-underline font-medium'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <Link to="/contact" onClick={() => setIsOpen(false)} className="mt-4 hover:no-underline">
                  <Button className="w-full bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] hover:bg-[hsl(var(--primary-hover))] transition-all duration-200 active:scale-[0.98]">
                    Request Company Profile
                  </Button>
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
