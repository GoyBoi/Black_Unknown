import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { 
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
  Store 
} from 'lucide-react';

/**
 * Black Unknown E-commerce Platform
 * Footer Component
 */

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    shop: [
    { name: 'All Shops', href: '/shops' },
    { name: 'Mall', href: '/mall' },
    { name: 'New Arrivals', href: '/mall?sort=new' },
    { name: 'Featured Products', href: '/mall?featured=true' },
    { name: 'Sale', href: '/mall?sale=true' }],

    help: [
    { name: 'Customer Service', href: '/help' },
    { name: 'Track Order', href: '/orders/track' },
    { name: 'Returns & Refunds', href: '/help/returns' },
    { name: 'Shipping Info', href: '/help/shipping' },
    { name: 'Size Guide', href: '/help/size-guide' }],

    about: [
    { name: 'About Black Unknown', href: '/about' },
    { name: 'Sell on Black Unknown', href: '/sell' },
    { name: 'Careers', href: '/careers' },
    { name: 'Press', href: '/press' },
    { name: 'Sustainability', href: '/sustainability' }],

    legal: [
    { name: 'Terms of Service', href: '/legal/terms' },
    { name: 'Privacy Policy', href: '/legal/privacy' },
    { name: 'Cookie Policy', href: '/legal/cookies' },
    { name: 'Accessibility', href: '/legal/accessibility' },
    { name: 'Compliance', href: '/legal/compliance' }]

  };

  const socialLinks = [
  { name: 'Facebook', href: '#', icon: Facebook },
  { name: 'Twitter', href: '#', icon: Twitter },
  { name: 'Instagram', href: '#', icon: Instagram },
  { name: 'YouTube', href: '#', icon: Youtube }];


  const paymentMethods = [
  { name: 'Visa', src: '/payments/visa.svg' },
  { name: 'Mastercard', src: '/payments/mastercard.svg' },
  { name: 'PayFast', src: '/payments/payfast.svg' },
  { name: 'EFT', src: '/payments/eft.svg' }];


  return (
    <footer className="bg-card border-t border-border">
      {/* Newsletter Section */}
      <div className="bg-muted/50 py-12">
        <div className="mobile-first">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Stay in the Loop
            </h3>
            <p className="text-muted-foreground mb-6">
              Get exclusive offers, new arrivals, and the latest from Black Unknown delivered to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-background border-border"
                required />

              <Button type="submit" className="btn-primary">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="py-12">
        <div className="mobile-first">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <div className="flex items-center space-x-2 mb-4">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, oklch(0.88 0.10 80), oklch(0.65 0.12 75))'
                  }}>

                  <Store className="w-5 h-5 text-background" />
                </div>
                <span className="font-bold text-xl text-foreground">Black Unknown</span>
              </div>
              <p className="text-muted-foreground mb-6 text-sm">
                The pulse of African commerce. Discover unique products from South Africa's finest shops and creators.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3 text-sm">
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Mail className="w-4 h-4" />
                  <span>hello@blackunknown.co.za</span>
                </div>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Phone className="w-4 h-4" />
                  <span>+27 21 123 4567</span>
                </div>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>Cape Town, South Africa</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex space-x-3 mt-6">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <Button
                      key={social.name}
                      variant="ghost"
                      size="icon"
                      asChild
                      className="hover:bg-gold-2/10 hover:text-gold-2">

                      <Link href={social.href} aria-label={social.name}>
                        <Icon className="w-4 h-4" />
                      </Link>
                    </Button>);

                })}
              </div>
            </div>

            {/* Shop Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Shop</h4>
              <ul className="space-y-2">
                {footerLinks.shop.map((link) =>
                <li key={link.name}>
                    <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-gold-2 transition-colors">

                      {link.name}
                    </Link>
                  </li>
                )}
              </ul>
            </div>

            {/* Help Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Help</h4>
              <ul className="space-y-2">
                {footerLinks.help.map((link) =>
                <li key={link.name}>
                    <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-gold-2 transition-colors">

                      {link.name}
                    </Link>
                  </li>
                )}
              </ul>
            </div>

            {/* About Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">About</h4>
              <ul className="space-y-2">
                {footerLinks.about.map((link) =>
                <li key={link.name}>
                    <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-gold-2 transition-colors">

                      {link.name}
                    </Link>
                  </li>
                )}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2">
                {footerLinks.legal.map((link) =>
                <li key={link.name}>
                    <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-gold-2 transition-colors">

                      {link.name}
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Methods & Bottom Bar */}
      <div className="border-t border-border py-6">
        <div className="mobile-first">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Payment Methods */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground">We accept:</span>
              <div className="flex space-x-3">
                {paymentMethods.map((method) =>
                <div
                  key={method.name}
                  className="w-8 h-5 bg-muted rounded flex items-center justify-center"
                  title={method.name}>

                    <span className="text-xs font-bold text-muted-foreground">
                      {method.name.slice(0, 2).toUpperCase()}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Copyright */}
            <div className="text-sm text-muted-foreground text-center">
              © {currentYear} Black Unknown. All rights reserved. Made with ❤️ in South Africa.
            </div>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="bg-muted/30 py-4">
        <div className="mobile-first">
          <div className="flex flex-wrap justify-center items-center space-x-6 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-gold-2 rounded-full"></div>
              <span>Secure Payments</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-gold-2 rounded-full"></div>
              <span>Local Support</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-gold-2 rounded-full"></div>
              <span>Quality Guaranteed</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-gold-2 rounded-full"></div>
              <span>Fast Delivery</span>
            </div>
          </div>
        </div>
      </div>
    </footer>);

}