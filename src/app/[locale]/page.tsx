'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/layout/Footer';
import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { getBestSellers, type Product } from '@/lib/api/products';
import { FaHandshake, FaLeaf, FaRoute, FaAward } from 'react-icons/fa';

export default function HomePage() {
  const t = useTranslations('home');
  const locale = useLocale() as 'en' | 'de';
  const [scrollOpacity, setScrollOpacity] = useState(0);
  const [scrollBlur, setScrollBlur] = useState(10);
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const [bestSellers, setBestSellers] = useState<Product[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      
      // Parallax effect calculation
      setParallaxOffset(scrollY * 0.5);
      
      // Smooth transition from 30% to 80% of viewport
      const startTransition = viewportHeight * 0.3;
      const endTransition = viewportHeight * 0.8;
      
      if (scrollY < startTransition) {
        setScrollOpacity(0);
        setScrollBlur(12);
      } else if (scrollY >= startTransition && scrollY <= endTransition) {
        const progress = (scrollY - startTransition) / (endTransition - startTransition);
        // Smooth curve for opacity
        const smoothProgress = progress * progress * (3 - 2 * progress); // Smooth step function
        setScrollOpacity(smoothProgress);
        setScrollBlur(12 - (smoothProgress * 12));
      } else {
        setScrollOpacity(1);
        setScrollBlur(0);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Load best sellers
    getBestSellers(4).then(setBestSellers);
  }, []);

  return (
    <main className="min-h-screen">
      {/* Fixed Background Image with Parallax */}
      <div className="fixed inset-0 z-0">
        <div 
          style={{
            transform: `translateY(${parallaxOffset * -0.5}px) scale(1.1)`,
            width: '100%',
            height: '110%',
            position: 'relative'
          }}
        >
          <Image
            src="/images/plantation2.png"
            alt="Indonesian Coffee Plantation"
            fill
            className="object-cover"
            priority
            quality={100}
          />
        </div>
        {/* Subtle overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30"></div>
      </div>

      {/* Hero Section Content */}
      <section className="relative h-screen flex items-center justify-center z-10">
        <div className="container text-center">
          <h1 className="text-display-lg md:text-6xl lg:text-7xl mb-6 text-kalakopi-brown-dark font-serif">
            {t('hero.title')}
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-kalakopi-brown-dark/80 max-w-3xl mx-auto">
            {t('hero.subtitle')}
          </p>
          <Link href="/shop" className="btn-primary text-lg px-10 py-4 inline-block shadow-xl">
            {t('hero.cta')}
          </Link>
        </div>
      </section>

      {/* Categories Section with Fade-in Effect */}
      <section className="relative py-24 z-10">
        {/* Background with opacity and blur */}
        <div 
          className="absolute inset-0"
          style={{
            backgroundColor: `rgba(244, 239, 234, ${scrollOpacity})`, // Beige tint instead of pure white
            backdropFilter: `blur(${scrollBlur}px)`,
            WebkitBackdropFilter: `blur(${scrollBlur}px)`,
          }}
        />
        <div className="container relative z-10">
          <div className="grid md:grid-cols-3 gap-8">
            <Link href="/shop/roasted" className="group">
              <div 
                className="relative overflow-hidden rounded-2xl transition-transform group-hover:scale-[1.02] shadow-soft hover:shadow-large"
                style={{
                  backgroundColor: `rgba(255, 255, 255, ${Math.max(scrollOpacity * 0.95, 0)})`,
                  backdropFilter: `blur(${Math.max(scrollBlur/2, 1)}px)`,
                  WebkitBackdropFilter: `blur(${Math.max(scrollBlur/2, 1)}px)`,
                  border: scrollOpacity > 0 ? `1px solid rgba(75, 46, 25, ${scrollOpacity * 0.1})` : 'none',
                }}
              >
                <div className="relative h-64">
                  <Image
                    src="/images/roasted_coffee.png"
                    alt="Roasted Coffee Beans"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="px-8 pt-6 pb-6">
                  <h3 className="text-heading-lg font-serif mb-2 text-kalakopi-brown-dark">{t('categories.roasted.title')}</h3>
                  <p className="text-body-sm text-kalakopi-brown-medium mb-4">
                    {t('categories.roasted.description')}
                  </p>
                  <div className="flex justify-end">
                    <button className="text-kalakopi-green hover:text-kalakopi-green-dark font-medium text-sm flex items-center gap-2 transition-colors">
                      Shop Now
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </Link>
            
            <Link href="/shop/green" className="group">
              <div 
                className="relative overflow-hidden rounded-2xl transition-transform group-hover:scale-[1.02] shadow-soft hover:shadow-large"
                style={{
                  backgroundColor: `rgba(255, 255, 255, ${Math.max(scrollOpacity * 0.95, 0)})`,
                  backdropFilter: `blur(${Math.max(scrollBlur/2, 1)}px)`,
                  WebkitBackdropFilter: `blur(${Math.max(scrollBlur/2, 1)}px)`,
                  border: scrollOpacity > 0 ? `1px solid rgba(75, 46, 25, ${scrollOpacity * 0.1})` : 'none',
                }}
              >
                <div className="relative h-64">
                  <Image
                    src="/images/raw_coffee.png"
                    alt="Raw Coffee Beans"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="px-8 pt-6 pb-6">
                  <h3 className="text-heading-lg font-serif mb-2 text-kalakopi-brown-dark">{t('categories.green.title')}</h3>
                  <p className="text-body-sm text-kalakopi-brown-medium mb-4">
                    {t('categories.green.description')}
                  </p>
                  <div className="flex justify-end">
                    <button className="text-kalakopi-green hover:text-kalakopi-green-dark font-medium text-sm flex items-center gap-2 transition-colors">
                      Shop Now
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </Link>
            
            <Link href="/origins" className="group">
              <div 
                className="relative overflow-hidden rounded-2xl transition-transform group-hover:scale-[1.02] shadow-soft hover:shadow-large"
                style={{
                  backgroundColor: `rgba(255, 255, 255, ${Math.max(scrollOpacity * 0.95, 0)})`,
                  backdropFilter: `blur(${Math.max(scrollBlur/2, 1)}px)`,
                  WebkitBackdropFilter: `blur(${Math.max(scrollBlur/2, 1)}px)`,
                  border: scrollOpacity > 0 ? `1px solid rgba(75, 46, 25, ${scrollOpacity * 0.1})` : 'none',
                }}
              >
                <div className="relative h-64">
                  <Image
                    src="/images/origin_history.png"
                    alt="Coffee Origins and History"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="px-8 pt-6 pb-6">
                  <h3 className="text-heading-lg font-serif mb-2 text-kalakopi-brown-dark">{t('categories.origins.title')}</h3>
                  <p className="text-body-sm text-kalakopi-brown-medium mb-4">
                    {t('categories.origins.description')}
                  </p>
                  <div className="flex justify-end">
                    <button className="text-kalakopi-green hover:text-kalakopi-green-dark font-medium text-sm flex items-center gap-2 transition-colors">
                      Explore
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Origins Carousel */}
      <section className="relative py-24 z-10 overflow-hidden">
        {/* Parallax background for this section */}
        <div 
          className="absolute z-0"
          style={{
            transform: `translateY(${parallaxOffset * 0.3}px)`,
            height: '200%',
            top: '-120%',
            left: 0,
            right: 0
          }}
        >
          <Image
            src="/images/plantation2.png"
            alt="Coffee Plantation Background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/40"></div>
        </div>
        
        <div className="container relative z-10">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-white">{t('featured.title')}</h2>
            <Link href="/origins" className="text-white hover:text-kalakopi-beige-light text-lg transition-colors">
              {t('featured.viewAll')} →
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Origin Card 1 - Sumatra */}
            <div className="rounded-xl overflow-hidden shadow-large hover:shadow-xl transition-all hover:scale-[1.02]">
              <div className="relative h-64">
                <Image
                  src="/images/sumatra_gayo.png"
                  alt="Sumatra Gayo"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 backdrop-blur-md bg-white/10">
                <h3 className="text-heading font-serif mb-2 text-white">Sumatra Gayo</h3>
                <p className="text-body-sm text-white/90 mb-4">Highland arabica with earthy notes</p>
                <div className="flex items-center justify-between">
                  <span className="text-caption text-white/80">1,500m elevation</span>
                  <Link href="/origins/sumatra" className="text-white hover:text-kalakopi-beige-light transition-colors">
                    Explore →
                  </Link>
                </div>
              </div>
            </div>
            
            {/* Origin Card 2 - Java */}
            <div className="rounded-xl overflow-hidden shadow-large hover:shadow-xl transition-all hover:scale-[1.02]">
              <div className="relative h-64">
                <Image
                  src="/images/java_ijen.png"
                  alt="Java Ijen"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 backdrop-blur-md bg-white/10">
                <h3 className="text-heading font-serif mb-2 text-white">Java Ijen</h3>
                <p className="text-body-sm text-white/90 mb-4">Volcanic soil, complex flavor profile</p>
                <div className="flex items-center justify-between">
                  <span className="text-caption text-white/80">1,400m elevation</span>
                  <Link href="/origins/java" className="text-white hover:text-kalakopi-beige-light transition-colors">
                    Explore →
                  </Link>
                </div>
              </div>
            </div>
            
            {/* Origin Card 3 - Flores */}
            <div className="rounded-xl overflow-hidden shadow-large hover:shadow-xl transition-all hover:scale-[1.02]">
              <div className="relative h-64">
                <Image
                  src="/images/flores_bajawa.png"
                  alt="Flores Bajawa"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 backdrop-blur-md bg-white/10">
                <h3 className="text-heading font-serif mb-2 text-white">Flores Bajawa</h3>
                <p className="text-body-sm text-white/90 mb-4">Floral notes with chocolate finish</p>
                <div className="flex items-center justify-between">
                  <span className="text-caption text-white/80">1,600m elevation</span>
                  <Link href="/origins/flores" className="text-white hover:text-kalakopi-beige-light transition-colors">
                    Explore →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Farmer Story Spotlight */}
      <section className="relative py-24 bg-white z-10">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif mb-6">{t('farmers.title')}</h2>
              <h3 className="text-heading-lg mb-4 text-kalakopi-green">Pak Surya - Sumatra Gayo</h3>
              <p className="text-body-lg text-kalakopi-brown-medium mb-6">
                Third-generation coffee farmer cultivating exceptional arabica at 1,500 meters above sea level. 
                His sustainable farming practices and meticulous processing create beans with distinctive earthy 
                notes and bright acidity that define Gayo coffee.
              </p>
              <Link href="/farmers/pak-surya" className="btn-outline inline-block px-8 py-3">
                {t('farmers.readMore')}
              </Link>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden">
              <Image
                src="/images/origin_history.png"
                alt="Pak Surya - Sumatra Gayo Farmer"
                fill
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent">
                <p className="text-white text-body">Gayo Highlands, Aceh</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Products */}
      <section className="relative py-24 bg-[#FAF8F5] z-10">
        <div className="container">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-kalakopi-brown-dark">{t('bestsellers.title')}</h2>
            <Link href="/shop" className="text-kalakopi-brown-dark hover:text-kalakopi-green text-lg transition-colors">
              {t('bestsellers.viewAll')} →
            </Link>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            {bestSellers.length > 0 ? (
              bestSellers.map((product) => (
                <div key={product.id} className="bg-white rounded-xl overflow-hidden shadow-soft hover:shadow-large transition-all group">
                  <div className="relative h-64">
                    <Image
                      src={product.image}
                      alt={product.name[locale]}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4 bg-kalakopi-green text-white px-3 py-1 rounded-full text-caption">
                      Recommended
                    </div>
                  </div>
                  <div className="p-6">
                    <h4 className="text-heading-sm font-serif mb-2">{product.name[locale]}</h4>
                    <p className="text-body-sm text-kalakopi-brown-medium mb-4">{product.roastLevel[locale]}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-heading-sm font-semibold">€{product.price.toFixed(2)}</span>
                      <button className="btn-primary py-2 px-4 text-sm">{t('bestsellers.addToCart')}</button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              // Loading skeleton
              [...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl overflow-hidden shadow-soft animate-pulse">
                  <div className="h-64 bg-gray-200"></div>
                  <div className="p-6">
                    <div className="h-6 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded mb-4 w-2/3"></div>
                    <div className="flex items-center justify-between">
                      <div className="h-6 bg-gray-200 rounded w-1/3"></div>
                      <div className="h-10 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="relative py-32 bg-gradient-to-br from-white via-kalakopi-beige-light/30 to-white z-10 overflow-hidden">
        {/* Decorative background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-kalakopi-green rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-kalakopi-brown-medium rounded-full blur-3xl"></div>
        </div>
        
        <div className="container relative">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-serif mb-4 text-kalakopi-brown-dark">{t('values.title')}</h2>
            <p className="text-body-lg text-kalakopi-brown-medium max-w-2xl mx-auto">
              Our commitment to excellence starts at the source and extends to every cup
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {/* Direct Trade */}
            <div className="group relative">
              <div className="bg-white rounded-2xl p-8 shadow-soft hover:shadow-xl transition-all duration-300 hover:-translate-y-2 h-full">
                <div className="w-24 h-24 bg-gradient-to-br from-kalakopi-beige to-kalakopi-beige-light rounded-2xl mx-auto mb-6 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                  <FaHandshake className="text-kalakopi-brown-dark" size={48} />
                </div>
                <h4 className="text-heading-sm font-serif mb-3 text-center text-kalakopi-brown-dark">{t('values.directTrade.title')}</h4>
                <p className="text-body-sm text-center text-kalakopi-brown-medium leading-relaxed">
                  {t('values.directTrade.description')}
                </p>
              </div>
            </div>
            
            {/* Sustainable */}
            <div className="group relative">
              <div className="bg-white rounded-2xl p-8 shadow-soft hover:shadow-xl transition-all duration-300 hover:-translate-y-2 h-full">
                <div className="w-24 h-24 bg-gradient-to-br from-kalakopi-beige to-kalakopi-beige-light rounded-2xl mx-auto mb-6 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                  <FaLeaf className="text-kalakopi-green-dark" size={48} />
                </div>
                <h4 className="text-heading-sm font-serif mb-3 text-center text-kalakopi-brown-dark">{t('values.sustainable.title')}</h4>
                <p className="text-body-sm text-center text-kalakopi-brown-medium leading-relaxed">
                  {t('values.sustainable.description')}
                </p>
              </div>
            </div>
            
            {/* Traceable */}
            <div className="group relative">
              <div className="bg-white rounded-2xl p-8 shadow-soft hover:shadow-xl transition-all duration-300 hover:-translate-y-2 h-full">
                <div className="w-24 h-24 bg-gradient-to-br from-kalakopi-beige to-kalakopi-beige-light rounded-2xl mx-auto mb-6 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                  <FaRoute className="text-kalakopi-brown-dark" size={48} />
                </div>
                <h4 className="text-heading-sm font-serif mb-3 text-center text-kalakopi-brown-dark">{t('values.traceable.title')}</h4>
                <p className="text-body-sm text-center text-kalakopi-brown-medium leading-relaxed">
                  {t('values.traceable.description')}
                </p>
              </div>
            </div>
            
            {/* Quality */}
            <div className="group relative">
              <div className="bg-white rounded-2xl p-8 shadow-soft hover:shadow-xl transition-all duration-300 hover:-translate-y-2 h-full">
                <div className="w-24 h-24 bg-gradient-to-br from-kalakopi-beige to-kalakopi-beige-light rounded-2xl mx-auto mb-6 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                  <FaAward className="text-kalakopi-brown-dark" size={48} />
                </div>
                <h4 className="text-heading-sm font-serif mb-3 text-center text-kalakopi-brown-dark">{t('values.quality.title')}</h4>
                <p className="text-body-sm text-center text-kalakopi-brown-medium leading-relaxed">
                  {t('values.quality.description')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journal Preview */}
      <section className="relative py-24 bg-kalakopi-beige-light z-10">
        <div className="container">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif">{t('journal.title')}</h2>
            <Link href="/journal" className="link text-lg">
              {t('journal.viewAll')} →
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <article className="bg-white rounded-xl overflow-hidden shadow-soft hover:shadow-large transition-shadow">
              <div className="h-48 bg-gradient-to-br from-kalakopi-green/20 to-kalakopi-green-dark/20"></div>
              <div className="p-6">
                <span className="text-caption text-kalakopi-green">Brewing Guide</span>
                <h3 className="text-heading font-serif my-3">Perfect V60 Pour Over</h3>
                <p className="text-body text-kalakopi-brown-medium mb-4">
                  Master the art of pour-over coffee with our step-by-step guide...
                </p>
                <Link href="/journal/v60-guide" className="link">Read more →</Link>
              </div>
            </article>
            
            <article className="bg-white rounded-xl overflow-hidden shadow-soft hover:shadow-large transition-shadow">
              <div className="h-48 bg-gradient-to-br from-kalakopi-brown-medium/20 to-kalakopi-brown-dark/20"></div>
              <div className="p-6">
                <span className="text-caption text-kalakopi-green">Harvest Update</span>
                <h3 className="text-heading font-serif my-3">2024 Sumatra Harvest</h3>
                <p className="text-body text-kalakopi-brown-medium mb-4">
                  This year's harvest from Gayo highlands shows exceptional quality...
                </p>
                <Link href="/journal/harvest-2024" className="link">Read more →</Link>
              </div>
            </article>
            
            <article className="bg-white rounded-xl overflow-hidden shadow-soft hover:shadow-large transition-shadow">
              <div className="h-48 bg-gradient-to-br from-kalakopi-beige/20 to-kalakopi-brown-medium/20"></div>
              <div className="p-6">
                <span className="text-caption text-kalakopi-green">Sustainability</span>
                <h3 className="text-heading font-serif my-3">Organic Farming Practices</h3>
                <p className="text-body text-kalakopi-brown-medium mb-4">
                  How our partner farmers maintain soil health naturally...
                </p>
                <Link href="/journal/organic-farming" className="link">Read more →</Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="relative py-24 text-kalakopi-brown-dark z-10">
        <div className="container max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-serif mb-6">{t('newsletter.title')}</h2>
          <p className="text-body-lg mb-10 text-kalakopi-brown-medium">
            {t('newsletter.subtitle')}
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder={t('newsletter.placeholder')}
              className="flex-1 px-6 py-4 rounded-md bg-white text-kalakopi-brown-dark placeholder:text-kalakopi-brown-medium/60 focus:outline-none focus:ring-2 focus:ring-kalakopi-brown-dark border border-kalakopi-brown-medium/20"
            />
            <button type="submit" className="px-8 py-4 rounded-md bg-white text-kalakopi-brown-dark hover:bg-kalakopi-beige transition-colors font-medium border border-kalakopi-brown-dark">
              {t('newsletter.button')}
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}