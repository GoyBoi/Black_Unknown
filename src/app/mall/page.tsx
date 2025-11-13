'use client';
/**
 * Black Unknown E-commerce Platform
 * Mall Page - Aggregated Products
 */

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { ProductCard } from '@/components/client/product-card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Slider } from '@/components/ui/slider';
import { useSearchParams } from 'next/navigation';
import { useState, useMemo } from 'react';
import { 
  Search,
  Filter,
  Grid,
  List,
  SlidersHorizontal,
  Star,
  ShoppingCart,
  Heart,
  X 
} from 'lucide-react';

// Mock products data
const mockProducts = [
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
},
{
  id: '5',
  name: 'Leather Handbag',
  description: 'Handcrafted leather bag with African-inspired design',
  price: 899.99,
  imageUrl: '/products/handbag.jpg',
  stock: 7,
  category: 'Fashion',
  shop: {
    id: 'shop5',
    name: 'Township Fashion',
    location: 'Soweto'
  }
},
{
  id: '6',
  name: 'Ceramic Vase Set',
  description: 'Set of 3 hand-painted ceramic vases',
  price: 449.99,
  imageUrl: '/products/vases.jpg',
  stock: 4,
  category: 'Home & Living',
  shop: {
    id: 'shop1',
    name: 'African Crafts Co.',
    location: 'Cape Town'
  }
},
{
  id: '7',
  name: 'Silver Earrings',
  description: 'Sterling silver earrings with beaded details',
  price: 259.99,
  imageUrl: '/products/earrings.jpg',
  stock: 15,
  category: 'Jewelry',
  shop: {
    id: 'shop2',
    name: 'Bead & Beauty',
    location: 'Johannesburg'
  }
},
{
  id: '8',
  name: 'Wooden Sculpture',
  description: 'Hand-carved wooden wildlife sculpture',
  price: 1299.99,
  imageUrl: '/products/sculpture.jpg',
  stock: 2,
  category: 'Art',
  shop: {
    id: 'shop4',
    name: 'SA Art Gallery',
    location: 'Durban'
  }
}];


const categories = [
{ id: 'all', name: 'All Categories', count: 156 },
{ id: 'fashion', name: 'Fashion', count: 45 },
{ id: 'home-living', name: 'Home & Living', count: 32 },
{ id: 'jewelry', name: 'Jewelry', count: 28 },
{ id: 'art', name: 'Art', count: 19 },
{ id: 'food-beverages', name: 'Food & Beverages', count: 15 },
{ id: 'crafts', name: 'Crafts', count: 12 },
{ id: 'electronics', name: 'Electronics', count: 5 }];


const sortOptions = [
{ value: 'featured', label: 'Featured' },
{ value: 'newest', label: 'Newest First' },
{ value: 'price-low', label: 'Price: Low to High' },
{ value: 'price-high', label: 'Price: High to Low' },
{ value: 'rating', label: 'Highest Rated' },
{ value: 'name', label: 'Name: A-Z' }];


export default function MallPage() {
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams?.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams?.get('category') || 'all');
  const [sortBy, setSortBy] = useState(searchParams?.get('sort') || 'featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [selectedShops, setSelectedShops] = useState<string[]>([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  // Get unique shops from products
  const availableShops = useMemo(() => {
    const shops = [...new Set(mockProducts.map((p) => p.shop.name))];
    return shops.map((name) => ({
      name,
      id: name.toLowerCase().replace(/\s+/g, '-'),
      count: mockProducts.filter((p) => p.shop.name === name).length
    }));
  }, []);

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = mockProducts.filter((product) => {
      const matchesSearch = !searchQuery ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = selectedCategory === 'all' ||
      product.category?.toLowerCase().replace(' & ', '-') === selectedCategory;

      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];

      const matchesShop = selectedShops.length === 0 ||
      selectedShops.includes(product.shop.name);

      const matchesStock = !inStockOnly || product.stock > 0;

      return matchesSearch && matchesCategory && matchesPrice && matchesShop && matchesStock;
    });

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return 4.5 - 4.5; // TODO: Add rating when available
        case 'name':
          return a.name.localeCompare(b.name);
        case 'newest':
          return b.id.localeCompare(a.id); // Simple reverse ID sort for demo
        case 'featured':
        default:
          return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      }
    });

    return filtered;
  }, [searchQuery, selectedCategory, sortBy, priceRange, selectedShops, inStockOnly]);

  const stats = {
    totalProducts: mockProducts.length,
    totalShops: availableShops.length,
    avgPrice: Math.round(mockProducts.reduce((sum, p) => sum + p.price, 0) / mockProducts.length),
    featuredCount: mockProducts.filter((p) => p.featured).length
  };

  const clearFilters = () => {
    setSelectedCategory('all');
    setPriceRange([0, 2000]);
    setSelectedShops([]);
    setInStockOnly(false);
  };

  const activeFilterCount = [
  selectedCategory !== 'all',
  priceRange[0] > 0 || priceRange[1] < 2000,
  selectedShops.length > 0,
  inStockOnly].
  filter(Boolean).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              The Mall
            </h1>
            <p className="text-lg text-muted-foreground">
              Discover {filteredAndSortedProducts.length} products from {stats.totalShops} shops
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

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="p-4">
            <CardContent className="p-0 text-center">
              <div className="text-2xl font-bold text-gold-2">{stats.totalProducts}</div>
              <div className="text-sm text-muted-foreground">Products</div>
            </CardContent>
          </Card>
          <Card className="p-4">
            <CardContent className="p-0 text-center">
              <div className="text-2xl font-bold text-gold-2">{stats.totalShops}</div>
              <div className="text-sm text-muted-foreground">Shops</div>
            </CardContent>
          </Card>
          <Card className="p-4">
            <CardContent className="p-0 text-center">
              <div className="text-2xl font-bold text-gold-2">{stats.featuredCount}</div>
              <div className="text-sm text-muted-foreground">Featured</div>
            </CardContent>
          </Card>
          <Card className="p-4">
            <CardContent className="p-0 text-center">
              <div className="text-2xl font-bold text-gold-2">R{stats.avgPrice}</div>
              <div className="text-sm text-muted-foreground">Avg Price</div>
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
            placeholder="Search products, shops, or categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-muted border-border" />

        </div>

        {/* Desktop Filters */}
        <div className="hidden lg:flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {/* Category Filter */}
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) =>
                <SelectItem key={category.id} value={category.id}>
                    {category.name} ({category.count})
                  </SelectItem>
                )}
              </SelectContent>
            </Select>

            {/* Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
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

            {/* Active Filters Badge */}
            {activeFilterCount > 0 &&
            <Badge variant="secondary" className="flex items-center space-x-1">
                <span>{activeFilterCount} filters</span>
                <Button
                variant="ghost"
                size="sm"
                className="h-4 w-4 p-0 hover:bg-transparent"
                onClick={clearFilters}>

                  <X className="w-3 h-3" />
                </Button>
              </Badge>
            }
          </div>

          {/* Mobile Filter Trigger */}
          <Sheet open={showFilters} onOpenChange={setShowFilters}>
            <SheetTrigger asChild>
              <Button variant="outline" className="lg:hidden">
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                Filters
                {activeFilterCount > 0 &&
                <Badge variant="secondary" className="ml-2 h-5 w-5 p-0 text-xs">
                    {activeFilterCount}
                  </Badge>
                }
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 overflow-y-auto">
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
              </SheetHeader>
              <FilterPanel
                categories={categories}
                shops={availableShops}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
                selectedShops={selectedShops}
                setSelectedShops={setSelectedShops}
                inStockOnly={inStockOnly}
                setInStockOnly={setInStockOnly}
                onClearFilters={clearFilters} />

            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Results */}
      {filteredAndSortedProducts.length > 0 ?
      <div className={
      viewMode === 'grid' ?
      'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' :
      'space-y-4'
      }>
          {filteredAndSortedProducts.map((product) =>
        <ProductCard
          key={product.id}
          product={product}
          className={viewMode === 'list' ? 'w-full' : ''} />

        )}
        </div> :

      <div className="text-center py-12">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            No products found
          </h3>
          <p className="text-muted-foreground mb-4">
            Try adjusting your search or filters to find what you're looking for.
          </p>
          <Button variant="outline" onClick={clearFilters}>
            Clear All Filters
          </Button>
        </div>
      }

      {/* Load More */}
      {filteredAndSortedProducts.length > 0 &&
      <div className="text-center pt-8">
          <Button variant="outline" size="lg">
            Load More Products
          </Button>
        </div>
      }
    </div>);

}

// Filter Panel Component
function FilterPanel({
  categories,
  shops,
  selectedCategory,
  setSelectedCategory,
  priceRange,
  setPriceRange,
  selectedShops,
  setSelectedShops,
  inStockOnly,
  setInStockOnly,
  onClearFilters












}: {categories: any[];shops: any[];selectedCategory: string;setSelectedCategory: (category: string) => void;priceRange: number[];setPriceRange: (range: number[]) => void;selectedShops: string[];setSelectedShops: (shops: string[]) => void;inStockOnly: boolean;setInStockOnly: (inStock: boolean) => void;onClearFilters: () => void;}) {
  const handleShopToggle = (shopName: string) => {
    setSelectedShops((prev) =>
    prev.includes(shopName) ?
    prev.filter((s) => s !== shopName) :
    [...prev, shopName]
    );
  };

  return (
    <div className="space-y-6 py-4">
      {/* Categories */}
      <div>
        <h3 className="font-medium text-foreground mb-3">Category</h3>
        <div className="space-y-2">
          {categories.map((category) =>
          <div key={category.id} className="flex items-center space-x-2">
              <Checkbox
              id={category.id}
              checked={selectedCategory === category.id}
              onCheckedChange={() => setSelectedCategory(category.id)} />

              <label
              htmlFor={category.id}
              className="text-sm text-foreground cursor-pointer flex-1">

                {category.name}
              </label>
              <span className="text-xs text-muted-foreground">
                ({category.count})
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-medium text-foreground mb-3">Price Range</h3>
        <div className="space-y-3">
          <Slider
            value={priceRange}
            onValueChange={setPriceRange}
            max={2000}
            step={10}
            className="w-full" />

          <div className="flex justify-between text-sm text-muted-foreground">
            <span>R{priceRange[0]}</span>
            <span>R{priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Shops */}
      <div>
        <h3 className="font-medium text-foreground mb-3">Shops</h3>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {shops.map((shop) =>
          <div key={shop.id} className="flex items-center space-x-2">
              <Checkbox
              id={shop.id}
              checked={selectedShops.includes(shop.name)}
              onCheckedChange={() => handleShopToggle(shop.name)} />

              <label
              htmlFor={shop.id}
              className="text-sm text-foreground cursor-pointer flex-1">

                {shop.name}
              </label>
              <span className="text-xs text-muted-foreground">
                ({shop.count})
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Availability */}
      <div>
        <h3 className="font-medium text-foreground mb-3">Availability</h3>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="in-stock"
            checked={inStockOnly}
            onCheckedChange={setInStockOnly} />

          <label
            htmlFor="in-stock"
            className="text-sm text-foreground cursor-pointer">

            In Stock Only
          </label>
        </div>
      </div>

      {/* Clear Filters */}
      <Button
        variant="outline"
        className="w-full"
        onClick={onClearFilters}>

        Clear All Filters
      </Button>
    </div>);

}