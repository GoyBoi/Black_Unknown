import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Star, ShoppingBag, TrendingUp, MapPin, Heart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ProductCard } from '@/components/client/product-card';
import { ShopCard } from '@/components/client/shop-card';
import { useMemo } from 'react';
/**
 * Black Unknown E-commerce Platform
 * Home Page
 */


// Mock data for demonstration
const featuredProducts = [
{
  id: '1',
  name: 'Handwoven African Basket',
  description: 'Traditional handwoven basket made from local materials',
  price: 299.99,
  imageUrl: '/products/basket.jpg',
  stock: 5,
  category: 'Home & Living',
  featured: true,
  shop: {
    id: 'shop1',
    name: 'African Crafts Co.',
    location: 'Cape Town'
  }
},
{
  id: '2',
  name: 'Modern Beaded Necklace',
  description: 'Contemporary design with traditional African beadwork',
  price: 189.99,
  imageUrl: '/products/necklace.jpg',
  stock: 12,
  category: 'Jewelry',
  featured: true,
  shop: {
    id: 'shop2',
    name: 'Bead & Beauty',
    location: 'Johannesburg'
  }
},
{
  id: '3',
  name: 'Organic Rooibos Tea Set',
  description: 'Premium organic rooibos tea from Cederberg mountains',
  price: 149.99,
  imageUrl: '/products/tea.jpg',
  stock: 20,
  category: 'Food & Beverages',
  featured: true,
  shop: {
    id: 'shop3',
    name: 'Cape Tea Gardens',
    location: 'Cederberg'
  }
},
{
  id: '4',
  name: 'Contemporary Art Print',
  description: 'Limited edition print by South African artist',
  price: 599.99,
  imageUrl: '/products/artprint.jpg',
  stock: 3,
  category: 'Art',
  featured: true,
  shop: {
    id: 'shop4',
    name: 'SA Art Gallery',
    location: 'Durban'
  }
}];


const featuredShops = [
{
  id: 'shop1',
  name: 'African Crafts Co.',
  description: 'Authentic handcrafted African treasures and contemporary designs',
  logoUrl: '/shops/crafts.jpg',
  bannerUrl: '/shops/crafts-banner.jpg',
  isActive: true,
  location: 'Cape Town, Western Cape',
  _count: {
    products: 45,
    followers: 234
  },
  rating: 4.8,
  reviewCount: 89,
  joinedAt: '2023-01-15'
},
{
  id: 'shop2',
  name: 'Bead & Beauty',
  description: 'Handcrafted jewelry and accessories inspired by African heritage',
  logoUrl: '/shops/beads.jpg',
  bannerUrl: '/shops/beads-banner.jpg',
  isActive: true,
  location: 'Johannesburg, Gauteng',
  _count: {
    products: 67,
    followers: 456
  },
  rating: 4.9,
  reviewCount: 156,
  joinedAt: '2022-11-20'
},
{
  id: 'shop3',
  name: 'Cape Tea Gardens',
  description: 'Premium South African teas and herbal infusions',
  logoUrl: '/shops/tea.jpg',
  bannerUrl: '/shops/tea-banner.jpg',
  isActive: true,
  location: 'Cederberg, Western Cape',
  _count: {
    products: 28,
    followers: 189
  },
  rating: 4.7,
  reviewCount: 67,
  joinedAt: '2023-03-10'
}];


const categories = [
{ name: 'Fashion', icon: '👗', count: 1234 },
{ name: 'Home & Living', icon: '🏠', count: 892 },
{ name: 'Jewelry', icon: '💎', count: 567 },
{ name: 'Art', icon: '🎨', count: 234 },
{ name: 'Food & Beverages', icon: '🍵', count: 445 },
{ name: 'Crafts', icon: '🎭', count: 789 }];


export default function Home() {
  const memoizedFeaturedProducts = useMemo(() => featuredProducts, []);
  const memoizedFeaturedShops = useMemo(() => featuredShops, []);
  const memoizedCategories = useMemo(() => categories, []);

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-background via-muted/50 to-background">
        <div className="mobile-first py-16 md:py-24">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Hero Badge */}
            <div className="inline-flex items-center space-x-2 bg-gold-2/10 text-gold-2 px-4 py-2 rounded-full text-sm font-medium">
              <span className="w-2 h-2 bg-gold-2 rounded-full animate-pulse"></span>
              <span>🇿🇦 Proudly South African</span>
            </div>

            {/* Hero Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
                Welcome to
                <span className="block text-gold-2">Black Unknown</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                The Pulse of African Commerce
              </p>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                Discover unique products from South Africa's finest shops and creators.
                Experience authentic African craftsmanship with modern convenience.
              </p>
            </div>

            {/* Hero CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="btn-primary text-lg px-8 py-4" asChild>
                <Link href="/mall">
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Visit the Mall
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>

              <Button size="lg" variant="outline" className="text-lg px-8 py-4" asChild>
                <Link href="/shops">
                  <MapPin className="w-5 h-5 mr-2" />
                  Explore Shops
                </Link>
              </Button>
            </div>

            {/* Hero Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gold-2">500+</div>
                <div className="text-sm text-muted-foreground">Local Shops</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gold-2">10K+</div>
                <div className="text-sm text-muted-foreground">Products</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gold-2">50K+</div>
                <div className="text-sm text-muted-foreground">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gold-2">4.8★</div>
                <div className="text-sm text-muted-foreground">Average Rating</div>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Background Pattern */}
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to right, oklch(0.85 0.08 85), transparent, oklch(0.88 0.10 80))'
            }}>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="mobile-first">
        <div className="text-center space-y-4 mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Shop by Category
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse our curated collections across popular categories
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {memoizedCategories.map((category) =>
          <Link
            key={category.name}
            href={`/mall?category=${category.name.toLowerCase().replace(' & ', '-and-')}`}
            className="group">

              <Card className="card-elevated hover:border-gold-2/50 transition-all duration-200 text-center p-6">
                <CardContent className="p-0 space-y-3">
                  <div className="text-4xl group-hover:scale-110 transition-transform">
                    {category.icon}
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground group-hover:text-gold-2 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {category.count} products
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          )}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="mobile-first">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div className="space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Featured Products
            </h2>
            <p className="text-lg text-muted-foreground">
              Handpicked treasures from our finest shops
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/mall?featured=true">
              View All
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {memoizedFeaturedProducts.map((product) =>
          <ProductCard key={product.id} product={product} />
          )}
        </div>
      </section>

      {/* Featured Shops Section */}
      <section className="mobile-first">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div className="space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Featured Shops
            </h2>
            <p className="text-lg text-muted-foreground">
              Meet the talented creators behind our products
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/shops">
              View All Shops
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {memoizedFeaturedShops.map((shop) =>
          <ShopCard key={shop.id} shop={shop} />
          )}
        </div>
      </section>

      {/* Trust & Quality Section */}
      <section className="bg-muted/30 py-16">
        <div className="mobile-first">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Why Shop With Black Unknown?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're committed to bringing you the best of South African commerce
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="card-elevated text-center p-6">
              <CardContent className="p-0 space-y-4">
                <div className="w-12 h-12 bg-gold-2/10 rounded-full flex items-center justify-center mx-auto">
                  <Heart className="w-6 h-6 text-gold-2" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">
                    Support Local
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Every purchase supports South African businesses and creators
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="card-elevated text-center p-6">
              <CardContent className="p-0 space-y-4">
                <div className="w-12 h-12 bg-gold-2/10 rounded-full flex items-center justify-center mx-auto">
                  <Star className="w-6 h-6 text-gold-2" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">
                    Quality Guaranteed
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    All products are vetted for quality and authenticity
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="card-elevated text-center p-6">
              <CardContent className="p-0 space-y-4">
                <div className="w-12 h-12 bg-gold-2/10 rounded-full flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-6 h-6 text-gold-2" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">
                    Secure Shopping
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Safe payments and buyer protection on every order
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="card-elevated text-center p-6">
              <CardContent className="p-0 space-y-4">
                <div className="w-12 h-12 bg-gold-2/10 rounded-full flex items-center justify-center mx-auto">
                  <TrendingUp className="w-6 h-6 text-gold-2" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">
                    Fast Delivery
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Quick and reliable delivery across South Africa
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="py-16"
        style={{
          background: 'linear-gradient(to right, oklch(0.85 0.08 85 / 0.1), oklch(0.88 0.10 80 / 0.1))'
        }}>

        <div className="mobile-first text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Ready to Start Selling?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join thousands of South African entrepreneurs reaching customers nationwide
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="btn-primary" asChild>
              <Link href="/sell">
                Open Your Shop
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>

            <Button size="lg" variant="outline" asChild>
              <Link href="/learn-more">
                Learn More
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>);

}