'use client';
/**
 * Black Unknown E-commerce Platform
 * Individual Shop Page
 */

import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ProductCard } from '@/components/client/product-card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { 
  Heart,
  Share2,
  Star,
  MapPin,
  Mail,
  Phone,
  Calendar,
  Filter,
  Grid,
  List,
  MessageCircle 
} from 'lucide-react';

// Mock shop data
const mockShop = {
  id: 'shop1',
  name: 'African Crafts Co.',
  description: 'We are passionate about preserving and celebrating African craftsmanship. Our shop features authentic handcrafted items created by skilled artisans from across South Africa. Each piece tells a story of tradition, culture, and modern innovation.',
  logoUrl: '/shops/crafts.jpg',
  bannerUrl: '/shops/crafts-banner.jpg',
  isActive: true,
  location: 'Cape Town, Western Cape',
  joinedAt: '2023-01-15',
  owner: {
    fullName: 'Thabo Mokoena',
    email: 'thabo@africancrafts.co.za',
    phone: '+27 21 123 4567'
  },
  _count: {
    products: 45,
    followers: 234
  },
  rating: 4.8,
  reviewCount: 89,
  social: {
    website: 'https://africancrafts.co.za',
    instagram: '@african_crafts_co',
    facebook: 'AfricanCraftsCo'
  }
};

// Mock products for this shop
const mockProducts = [
{
  id: '1',
  name: 'Handwoven African Basket',
  description: 'Traditional handwoven basket made from local grasses and natural dyes',
  price: 299.99,
  imageUrl: '/products/basket.jpg',
  stock: 5,
  category: 'Home & Living',
  featured: true,
  shop: {
    id: mockShop.id,
    name: mockShop.name,
    location: mockShop.location
  }
},
{
  id: '2',
  name: 'Beaded Bracelet Set',
  description: 'Set of three colorful beaded bracelets with traditional patterns',
  price: 149.99,
  imageUrl: '/products/bracelets.jpg',
  stock: 12,
  category: 'Jewelry',
  shop: {
    id: mockShop.id,
    name: mockShop.name,
    location: mockShop.location
  }
},
{
  id: '3',
  name: 'Wooden Sculpture',
  description: 'Hand-carved wooden sculpture depicting African wildlife',
  price: 899.99,
  imageUrl: '/products/sculpture.jpg',
  stock: 2,
  category: 'Art',
  featured: true,
  shop: {
    id: mockShop.id,
    name: mockShop.name,
    location: mockShop.location
  }
},
{
  id: '4',
  name: 'Traditional Textile',
  description: 'Hand-woven textile with geometric patterns inspired by Zulu designs',
  price: 449.99,
  imageUrl: '/products/textile.jpg',
  stock: 8,
  category: 'Fashion',
  shop: {
    id: mockShop.id,
    name: mockShop.name,
    location: mockShop.location
  }
}];


const categories = ['All Products', 'Home & Living', 'Jewelry', 'Art', 'Fashion', 'Crafts'];
const sortOptions = [
{ value: 'newest', label: 'Newest First' },
{ value: 'price-low', label: 'Price: Low to High' },
{ value: 'price-high', label: 'Price: High to Low' },
{ value: 'name', label: 'Name: A-Z' }];


export default function ShopPage() {
  const params = useParams();
  const router = useRouter();
  const [isFollowing, setIsFollowing] = useState(false);
  const [activeTab, setActiveTab] = useState('products');
  const [selectedCategory, setSelectedCategory] = useState('All Products');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // In a real app, fetch shop data based on params.id
  const shop = mockShop;
  const products = mockProducts;

  const handleFollowShop = () => {
    setIsFollowing(!isFollowing);
    // TODO: Implement follow shop functionality
  };

  const handleShareShop = () => {
    if (navigator.share) {
      navigator.share({
        title: shop.name,
        text: shop.description,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      // Show toast notification
    }
  };

  const handleContactShop = () => {

    // TODO: Open contact modal or redirect to contact page
  };
  return (
    <div className="space-y-6">
      {/* Shop Header with Banner */}
      <div className="relative">
        {/* Banner Image */}
        <div className="relative h-48 md:h-64 bg-muted">
          <Image
            src={shop.bannerUrl || '/placeholder-banner.jpg'}
            alt={`${shop.name} banner`}
            fill
            className="object-cover"
            priority />

          
          {/* Overlay Actions */}
          <div className="absolute top-4 right-4 flex space-x-2">
            <Button
              variant="secondary"
              size="icon"
              className="bg-background/80 backdrop-blur-sm"
              onClick={handleShareShop}>

              <Share2 className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Shop Info */}
        <div className="mobile-first -mt-12 relative z-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-end space-y-4 sm:space-y-0 sm:space-x-6">
            {/* Shop Logo */}
            <div className="w-24 h-24 bg-background border-4 border-background rounded-xl overflow-hidden shadow-lg">
              <Image
                src={shop.logoUrl || '/placeholder-shop.jpg'}
                alt={shop.name}
                width={96}
                height={96}
                className="object-cover" />

            </div>

            {/* Shop Details */}
            <div className="flex-1 space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                    {shop.name}
                  </h1>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4" />
                      <span>{shop.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>Joined {new Date(shop.joinedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2 mt-2 sm:mt-0">
                  <Button
                    variant={isFollowing ? "secondary" : "default"}
                    onClick={handleFollowShop}
                    className="btn-primary">

                    <Heart className={`w-4 h-4 mr-2 ${isFollowing ? 'fill-current' : ''}`} />
                    {isFollowing ? 'Following' : 'Follow Shop'}
                  </Button>
                  
                  <Button variant="outline" onClick={handleContactShop}>
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Contact
                  </Button>
                </div>
              </div>

              {/* Shop Stats */}
              <div className="flex flex-wrap items-center gap-6 text-sm">
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-gold-2 fill-current" />
                  <span className="font-medium">{shop.rating}</span>
                  <span className="text-muted-foreground">({shop.reviewCount} reviews)</span>
                </div>
                <div className="text-muted-foreground">
                  {shop._count.products} products
                </div>
                <div className="text-muted-foreground">
                  {shop._count.followers} followers
                </div>
                {shop.isActive &&
                <Badge className="bg-green-500 text-white">
                    Active Shop
                  </Badge>
                }
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Shop Description */}
      <Card className="p-6">
        <CardContent className="p-0">
          <p className="text-muted-foreground leading-relaxed">
            {shop.description}
          </p>
          
          {/* Shop Owner Info */}
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-foreground">Shop Owner</h4>
                <p className="text-sm text-muted-foreground">{shop.owner.fullName}</p>
              </div>
              <div className="flex space-x-2">
                <Button variant="ghost" size="icon">
                  <Mail className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Phone className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Shop Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="about">About</TabsTrigger>
          <TabsTrigger value="reviews">Reviews</TabsTrigger>
        </TabsList>

        <TabsContent value="products" className="space-y-6">
          {/* Product Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) =>
                  <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  )}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map((option) =>
                  <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  )}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center space-x-2 bg-muted rounded-lg p-1">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="h-8 w-8 p-0">

                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                className="h-8 w-8 p-0">

                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Products Grid */}
          <div className={`grid gap-6 ${
          viewMode === 'grid' ?
          'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' :
          'grid-cols-1'}`
          }>
            {products.map((product) =>
            <ProductCard
              key={product.id}
              product={product}
              showShopInfo={false}
              className={viewMode === 'list' ? 'w-full' : ''} />

            )}
          </div>

          {/* Load More */}
          <div className="text-center">
            <Button variant="outline" size="lg">
              Load More Products
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="about" className="space-y-6">
          <Card className="p-6">
            <CardContent className="p-0 space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  Our Story
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {shop.description}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  Shop Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{shop.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{shop.owner.email}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{shop.owner.phone}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm">
                      <span className="font-medium">Member Since:</span> {new Date(shop.joinedAt).toLocaleDateString()}
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Response Time:</span> Usually within 2 hours
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Shipping:</span> Nationwide delivery available
                    </div>
                  </div>
                </div>
              </div>

              {shop.social &&
              <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    Connect With Us
                  </h3>
                  <div className="flex space-x-4">
                    {shop.social.website &&
                  <Button variant="outline" asChild>
                        <Link href={shop.social.website} target="_blank">
                          Website
                        </Link>
                      </Button>
                  }
                    {shop.social.instagram &&
                  <Button variant="outline" asChild>
                        <Link href={`https://instagram.com/${shop.social.instagram.replace('@', '')}`} target="_blank">
                          Instagram
                        </Link>
                      </Button>
                  }
                    {shop.social.facebook &&
                  <Button variant="outline" asChild>
                        <Link href={`https://facebook.com/${shop.social.facebook}`} target="_blank">
                          Facebook
                        </Link>
                      </Button>
                  }
                  </div>
                </div>
              }
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reviews" className="space-y-6">
          <Card className="p-6">
            <CardContent className="p-0">
              <div className="text-center py-8">
                <div className="text-4xl font-bold text-gold-2 mb-2">
                  {shop.rating}
                </div>
                <div className="flex justify-center mb-2">
                  {[...Array(5)].map((_, i) =>
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                    i < Math.floor(shop.rating) ?
                    'fill-current text-gold-2' :
                    'text-muted-foreground'}`
                    } />

                  )}
                </div>
                <p className="text-muted-foreground">
                  Based on {shop.reviewCount} reviews
                </p>
              </div>
              
              {/* TODO: Add actual reviews */}
              <div className="text-center py-8">
                <p className="text-muted-foreground">
                  Reviews will be displayed here
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>);

}