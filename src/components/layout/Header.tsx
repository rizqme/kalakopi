'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';

export default function Header() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0); // Cart count state

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const switchLanguage = (newLocale: string) => {
    // Get the current pathname without the locale
    const segments = pathname.split('/');
    segments[1] = newLocale;
    const newPathname = segments.join('/') || `/${newLocale}`;
    
    // Set cookie to remember language preference
    document.cookie = `locale=${newLocale};path=/;max-age=31536000`; // 1 year
    router.push(newPathname);
    router.refresh();
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 font-[Outfit] transition-all duration-300 ${
      isScrolled ? 'bg-kalakopi-beige-light/95 backdrop-blur-sm shadow-soft' : 'bg-transparent'
    }`}>
      <nav className="flex items-center justify-between h-20 px-8 lg:px-12">
        {/* Logo - Far Left */}
        <Link href="/" className="flex items-center">
          <Image
            src="/images/logo.png"
            alt="Kalakopi"
            width={140}
            height={45}
            className="h-8 w-auto"
            priority
          />
        </Link>

        {/* Desktop Navigation - Center */}
        <div className="hidden md:flex items-center space-x-8 absolute left-1/2 transform -translate-x-1/2">
            <div className="relative group">
              <button className="flex items-center space-x-1 text-kalakopi-brown-dark hover:text-kalakopi-green transition-colors py-2">
                <span>{t('shop')}</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-kalakopi-beige-light rounded-lg shadow-large opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <Link href="/shop/roasted" className="block px-4 py-3 hover:bg-kalakopi-beige-light transition-colors">
                  {t('roasted')}
                </Link>
                <Link href="/shop/green" className="block px-4 py-3 hover:bg-kalakopi-beige-light transition-colors">
                  {t('green')}
                </Link>
              </div>
            </div>

            <div className="relative group">
              <button className="flex items-center space-x-1 text-kalakopi-brown-dark hover:text-kalakopi-green transition-colors py-2">
                <span>Origin Stories</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-kalakopi-beige-light rounded-lg shadow-large opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <Link href="/origins/sumatra" className="block px-4 py-3 hover:bg-kalakopi-beige-light transition-colors">
                  Sumatra
                </Link>
                <Link href="/origins/java" className="block px-4 py-3 hover:bg-kalakopi-beige-light transition-colors">
                  Java
                </Link>
                <Link href="/origins/flores" className="block px-4 py-3 hover:bg-kalakopi-beige-light transition-colors">
                  Flores
                </Link>
                <Link href="/origins/bali" className="block px-4 py-3 hover:bg-kalakopi-beige-light transition-colors">
                  Bali
                </Link>
              </div>
            </div>

            <div className="relative group">
              <button className="flex items-center space-x-1 text-kalakopi-brown-dark hover:text-kalakopi-green transition-colors py-2">
                <span>Journal</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-kalakopi-beige-light rounded-lg shadow-large opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <Link href="/journal/brewing" className="block px-4 py-3 hover:bg-kalakopi-beige-light transition-colors">
                  Brewing Guides
                </Link>
                <Link href="/journal/farmers" className="block px-4 py-3 hover:bg-kalakopi-beige-light transition-colors">
                  Farmer Stories
                </Link>
                <Link href="/journal/sustainability" className="block px-4 py-3 hover:bg-kalakopi-beige-light transition-colors">
                  Sustainability
                </Link>
              </div>
            </div>

            <div className="relative group">
              <button className="flex items-center space-x-1 text-kalakopi-brown-dark hover:text-kalakopi-green transition-colors py-2">
                <span>About Us</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-kalakopi-beige-light rounded-lg shadow-large opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <Link href="/about" className="block px-4 py-3 hover:bg-kalakopi-beige-light transition-colors">
                  Our Story
                </Link>
                <Link href="/about/mission" className="block px-4 py-3 hover:bg-kalakopi-beige-light transition-colors">
                  Mission
                </Link>
                <Link href="/about/team" className="block px-4 py-3 hover:bg-kalakopi-beige-light transition-colors">
                  Team
                </Link>
              </div>
            </div>

            <div className="relative group">
              <button className="flex items-center space-x-1 text-kalakopi-brown-dark hover:text-kalakopi-green transition-colors py-2">
                <span>Contact</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-kalakopi-beige-light rounded-lg shadow-large opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <Link href="/contact" className="block px-4 py-3 hover:bg-kalakopi-beige-light transition-colors">
                  Get in Touch
                </Link>
                <Link href="/wholesale" className="block px-4 py-3 hover:bg-kalakopi-beige-light transition-colors">
                  Wholesale
                </Link>
              </div>
            </div>
        </div>

        {/* Right side icons - Far Right */}
        <div className="flex items-center space-x-4">
            {/* Search */}
            <button className="p-2 rounded-full transition-colors hover:bg-kalakopi-beige-light/50">
              <svg className="w-5 h-5 text-kalakopi-brown-dark transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            
            {/* Account */}
            <button className="p-2 rounded-full transition-colors hover:bg-kalakopi-beige-light/50">
              <svg className="w-5 h-5 text-kalakopi-brown-dark transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>

            {/* Cart */}
            <button className={`p-2 rounded-full transition-colors relative ${
              isScrolled ? 'hover:bg-kalakopi-beige-light' : 'hover:bg-white/10'
            }`}>
              <svg className="w-5 h-5 text-kalakopi-brown-dark transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-kalakopi-brown-dark text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Language Switcher */}
            <div className="relative group">
              <button className="flex items-center space-x-1 px-3 py-2 rounded-full transition-colors hover:bg-kalakopi-beige-light/50">
                <svg className="w-5 h-5 text-kalakopi-brown-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                <span className="text-sm font-medium text-kalakopi-brown-dark">
                  {locale === 'de' ? 'DE' : 'EN'}
                </span>
              </button>
              <div className="absolute top-full right-0 mt-2 bg-kalakopi-beige-light rounded-lg shadow-large opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <button
                  onClick={() => switchLanguage('de')}
                  className={`block w-full text-left px-4 py-3 hover:bg-kalakopi-beige transition-colors ${
                    locale === 'de' ? 'text-kalakopi-green font-semibold' : 'text-kalakopi-brown-dark'
                  }`}
                >
                  Deutsch
                </button>
                <button
                  onClick={() => switchLanguage('en')}
                  className={`block w-full text-left px-4 py-3 hover:bg-kalakopi-beige transition-colors ${
                    locale === 'en' ? 'text-kalakopi-green font-semibold' : 'text-kalakopi-brown-dark'
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            {/* Mobile menu button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden p-2 rounded-full transition-colors ${
                isScrolled ? 'hover:bg-kalakopi-beige-light' : 'hover:bg-white/10'
              }`}
            >
              <svg className="w-5 h-5 text-kalakopi-brown-dark transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-kalakopi-beige-light">
          <div className="px-8 py-4 space-y-2">
            <Link href="/shop" className="block py-2 text-kalakopi-brown-dark hover:text-kalakopi-green">
              {t('shop')}
            </Link>
            <Link href="/origins" className="block py-2 text-kalakopi-brown-dark hover:text-kalakopi-green">
              Origin Stories
            </Link>
            <Link href="/journal" className="block py-2 text-kalakopi-brown-dark hover:text-kalakopi-green">
              Journal
            </Link>
            <Link href="/about" className="block py-2 text-kalakopi-brown-dark hover:text-kalakopi-green">
              About Us
            </Link>
            <Link href="/contact" className="block py-2 text-kalakopi-brown-dark hover:text-kalakopi-green">
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}