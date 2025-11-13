'use client';
/**
 * Black Unknown E-commerce Platform
 * Shops Listing Page
 */

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, Filter, Grid, List, MapPin, Star, Users } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ShopCard } from '@/components/client/shop-card';
import { useState, useMemo } from 'react';



// Mock data for demonstration
const mockShops = [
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
},
{
  id: 'shop4',
  name: 'SA Art Gallery',
  description: 'Contemporary and traditional South African art pieces',
  logoUrl: '/shops/art.jpg',
  bannerUrl: '/shops/art-banner.jpg',
  isActive: true,
  location: 'Durban, KwaZulu-Natal',
  _count: {
    products: 34,
    followers: 312
  },
  rating: 4.6,
  reviewCount: 78,
  joinedAt: '2023-02-28'
},
{
  id: 'shop5',
  name: 'Township Fashion',
  description: 'Urban African fashion with modern street style influences',
  logoUrl: '/shops/fashion.jpg',
  bannerUrl: '/shops/fashion-banner.jpg',
  isActive: true,
  location: 'Soweto, Gauteng',
  _count: {
    products: 89,
    followers: 567
  },
  rating: 4.9,
  reviewCount: 234,
  joinedAt: '2022-08-15'
},
{
  id: 'shop6',
  name: 'Organic Harvest',
  description: 'Fresh organic produce and natural products from local farms',
  logoUrl: '/shops/organic.jpg',
  bannerUrl: '/shops/organic-banner.jpg',
  isActive: true,
  location: 'Stellenbosch, Western Cape',
  _count: {
    products: 56,
    followers: 298
  },
  rating: 4.5,
  reviewCount: 92,
  joinedAt: '2023-04-05'
}];


const categories = [
'All Categories',
'Fashion',
'Home & Living',
'Jewelry',
'Art',
'Food & Beverages',
'Crafts',
'Electronics',
'Books',
'Sports'];


const locations = [
'All Locations',
'Cape Town, Western Cape',
'Johannesburg, Gauteng',
'Durban, KwaZulu-Natal',
'Pretoria, Gauteng',
'Port Elizabeth, Eastern Cape',
'Bloemfontein, Free State'];


const sortOptions = [
{ value: 'newest', label: 'Newest First' },
{ value: 'oldest', label: 'Oldest First' },
{ value: 'rating', label: 'Highest Rated' },
{ value: 'products', label: 'Most Products' },
{ value: 'followers', label: 'Most Followers' },
{ value: 'name', label: 'Name (A-Z)' }];


export default function ShopsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedLocation, setSelectedLocation] = useState('All Locations');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  // Filter and sort shops
  const filteredAndSortedShops = useMemo(() => {
    let filtered = mockShops.filter((shop) => {
      const matchesSearch = shop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shop.description?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All Categories' || true; // TODO: Add category filtering
      const matchesLocation = selectedLocation === 'All Locations' || shop.location === selectedLocation;

      return matchesSearch && matchesCategory && matchesLocation;
    });

    // Sort shops
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return (b.rating || 0) - (a.rating || 0);
        case 'products':
          return (b._count?.products || 0) - (a._count?.products || 0);
        case 'followers':
          return (b._count?.followers || 0) - (a._count?.followers || 0);
        case 'name':
          return a.name.localeCompare(b.name);
        case 'oldest':
          return new Date(a.joinedAt || 0).getTime() - new Date(b.joinedAt || 0).getTime();
        case 'newest':
        default:
          return new Date(b.joinedAt || 0).getTime() - new Date(a.joinedAt || 0).getTime();
      }
    });

    return filtered;
  }, [searchQuery, selectedCategory, selectedLocation, sortBy]);

  const stats = {
    totalShops: mockShops.length,
    activeShops: mockShops.filter((shop) => shop.isActive).length,
    totalProducts: mockShops.reduce((sum, shop) => sum + (shop._count?.products || 0), 0),
    totalFollowers: mockShops.reduce((sum, shop) => sum + (shop._count?.followers || 0), 0)
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              Discover Shops
            </h1>
            <p className="text-lg text-muted-foreground">
              Explore {stats.activeShops} active South African shops
            </p>
          </div>
          
          {/* View Mode Toggle */}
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

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="p-4">
            <CardContent className="p-0 text-center">
              <div className="text-2xl font-bold text-gold-2">{stats.totalShops}</div>
              <div className="text-sm text-muted-foreground">Total Shops</div>
            </CardContent>
          </Card>
          <Card className="p-4">
            <CardContent className="p-0 text-center">
              <div className="text-2xl font-bold text-gold-2">{stats.totalProducts}</div>
              <div className="text-sm text-muted-foreground">Products</div>
            </CardContent>
          </Card>
          <Card className="p-4">
            <CardContent className="p-0 text-center">
              <div className="text-2xl font-bold text-gold-2">{stats.totalFollowers}</div>
              <div className="text-sm text-muted-foreground">Followers</div>
            </CardContent>
          </Card>
          <Card className="p-4">
            <CardContent className="p-0 text-center">
              <div className="text-2xl font-bold text-gold-2">4.8★</div>
              <div className="text-sm text-muted-foreground">Avg Rating</div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            type="text"
            placeholder="Search shops by name or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-muted border-border" />

        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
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

            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger>
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                {locations.map((location) =>
                <SelectItem key={location} value={location}>
                    {location}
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

          <Button
            variant="outline"
            className="lg:hidden"
            onClick={() => setShowFilters(!showFilters)}>

            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">
          Showing {filteredAndSortedShops.length} of {stats.totalShops} shops
        </p>
        
        {searchQuery &&
        <Badge variant="secondary">
            Search: "{searchQuery}"
          </Badge>
        }
      </div>

      {/* Shops Grid/List */}
      {filteredAndSortedShops.length > 0 ?
      <div className={
      viewMode === 'grid' ?
      'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' :
      'space-y-4'
      }>
          {filteredAndSortedShops.map((shop) =>
        <ShopCard
          key={shop.id}
          shop={shop}
          className={viewMode === 'list' ? 'w-full' : ''} />

        )}
        </div> :

      <div className="text-center py-12">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            No shops found
          </h3>
          <p className="text-muted-foreground mb-4">
            Try adjusting your search or filters to find what you're looking for.
          </p>
          <Button
          variant="outline"
          onClick={() => {
            setSearchQuery('');
            setSelectedCategory('All Categories');
            setSelectedLocation('All Locations');
          }}>

            Clear Filters
          </Button>
        </div>
      }

      {/* Load More */}
      {filteredAndSortedShops.length > 0 &&
      <div className="text-center pt-8">
          <Button variant="outline" size="lg">
            Load More Shops
          </Button>
        </div>
      }
    </div>);

}