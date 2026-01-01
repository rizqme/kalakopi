import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

export default function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className="bg-kalakopi-beige text-kalakopi-brown-dark py-16">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <Image
              src="/images/logo.png"
              alt="Kalakopi"
              width={120}
              height={48}
              className="mb-4"
            />
            <p className="text-body-sm text-kalakopi-brown-medium">
              Direct from Indonesian farmers to your cup
            </p>
          </div>
          
          <div>
            <h4 className="text-heading-sm font-serif mb-4 text-kalakopi-brown-dark">{t('company.title')}</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-body-sm text-kalakopi-brown-medium hover:text-kalakopi-green transition-colors">{t('company.about')}</Link></li>
              <li><Link href="/contact" className="text-body-sm text-kalakopi-brown-medium hover:text-kalakopi-green transition-colors">{t('company.contact')}</Link></li>
              <li><Link href="/shipping" className="text-body-sm text-kalakopi-brown-medium hover:text-kalakopi-green transition-colors">{t('company.shipping')}</Link></li>
              <li><Link href="/returns" className="text-body-sm text-kalakopi-brown-medium hover:text-kalakopi-green transition-colors">{t('company.returns')}</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-heading-sm font-serif mb-4 text-kalakopi-brown-dark">{t('connect.title')}</h4>
            <ul className="space-y-2">
              <li><Link href="/newsletter" className="text-body-sm text-kalakopi-brown-medium hover:text-kalakopi-green transition-colors">{t('connect.newsletter')}</Link></li>
              <li><a href="https://instagram.com/kalakopi" className="text-body-sm text-kalakopi-brown-medium hover:text-kalakopi-green transition-colors">{t('connect.instagram')}</a></li>
              <li><Link href="/wholesale" className="text-body-sm text-kalakopi-brown-medium hover:text-kalakopi-green transition-colors">{t('connect.wholesale')}</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-heading-sm font-serif mb-4 text-kalakopi-brown-dark">Contact</h4>
            <p className="text-body-sm text-kalakopi-brown-medium">
              hello@kalakopi.com<br />
              +49 123 456 789
            </p>
          </div>
        </div>
        
        <div className="border-t border-kalakopi-brown-medium/20 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-caption text-kalakopi-brown-medium/60">{t('copyright')}</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-caption text-kalakopi-brown-medium/60 hover:text-kalakopi-brown-dark transition-colors">{t('legal.privacy')}</Link>
            <Link href="/terms" className="text-caption text-kalakopi-brown-medium/60 hover:text-kalakopi-brown-dark transition-colors">{t('legal.terms')}</Link>
            <Link href="/imprint" className="text-caption text-kalakopi-brown-medium/60 hover:text-kalakopi-brown-dark transition-colors">{t('legal.imprint')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}