'use client';
/**
 * Black Unknown E-commerce Platform
 * Product Card Component
 */

import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, ShoppingCart, Star, MapPin } from 'lucide-react';
import { formatZAR } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';
import { useCart } from '@/hooks/use-cart';
import { useState, useCallback, memo } from 'react';



interface ProductCardProps {
  product: {
    id: string;
    name: string;
    description?: string;
    price: number;
    currency?: string;
    imageUrl?: string;
    images?: string[];
    stock: number;
    category?: string;
    tags?: string[];
    featured?: boolean;
    shop?: {
      id: string;
      name: string;
      logoUrl?: string;
      location?: string;
    };
  };
  className?: string;
  showShopInfo?: boolean;
}

const ProductCardComponent = ({
  product,
  className = '',
  showShopInfo = true
}: ProductCardProps) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const { addItem } = useCart();
  const { user } = useAuth();

  const handleAddToCart = useCallback(async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      // Redirect to auth or show login modal
      window.location.href = '/auth';
      return;
    }

    if (product.stock <= 0) return;

    setIsAddingToCart(true);
    try {
      await addItem({
        productId: product.id,
        quantity: 1,
        price: product.price,
        name: product.name,
        imageUrl: product.imageUrl
      });
    } catch (error) {
      console.error('Failed to add to cart:', error);
    } finally {
      setIsAddingToCart(false);
    }
  }, [user, product, addItem]);

  const handleToggleWishlist = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
    // TODO: Implement wishlist functionality
  }, []);

  const isOutOfStock = product.stock <= 0;
  const displayImage = product.imageUrl || '/placeholder-product.jpg';
  const discount = Math.random() > 0.7 ? Math.floor(Math.random() * 30) + 10 : 0; // Random discount for demo

  return (
    <Link href={`/products/${product.id}`}>
      <Card className={`product-card group cursor-pointer ${className}`}>
        <CardContent className="p-0">
          {/* Product Image Container */}
          <div className="relative aspect-square overflow-hidden bg-muted">
            {/* Badge Overlay */}
            <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
              {product.featured && (
                <Badge className="bg-gold-2 text-background text-xs">
                  Featured
                </Badge>
              )}
              {discount > 0 && (
                <Badge variant="destructive" className="text-xs">
                  -{discount}%
                </Badge>
              )}
              {isOutOfStock && (
                <Badge variant="secondary" className="text-xs">
                  Out of Stock
                </Badge>
              )}
            </div>

            {/* Action Buttons */}
            <div className="absolute top-2 right-2 z-10 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                variant="secondary"
                size="icon"
                className="w-8 h-8 bg-background/80 backdrop-blur-sm hover:bg-background"
                onClick={handleToggleWishlist}
              >
                <Heart
                  className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`}
                />
              </Button>
            </div>

            {/* Product Image */}
            <div className="relative w-full h-full">
              <Image
                src={displayImage}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              />
            </div>

            {/* Quick Add to Cart (Desktop) */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                className="w-full btn-primary text-sm"
                onClick={handleAddToCart}
                disabled={isOutOfStock || isAddingToCart}
              >
                {isAddingToCart ? (
                  <>Adding...</>
                ) : isOutOfStock ? (
                  <>Out of Stock</>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add to Basket
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Product Info */}
          <div className="p-4">
            {/* Shop Info */}
            {showShopInfo && product.shop && (
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-5 h-5 bg-muted rounded-full flex items-center justify-center">
                  {product.shop.logoUrl ? (
                    <Image
                      src={product.shop.logoUrl}
                      alt={product.shop.name}
                      width={20}
                      height={20}
                      className="rounded-full"
                    />
                  ) : (
                    <div className="w-2 h-2 bg-gold-2 rounded-full"></div>
                  )}
                </div>
                <span className="text-xs text-muted-foreground truncate">
                  {product.shop.name}
                </span>
                {product.shop.location && (
                  <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    <span>{product.shop.location}</span>
                  </div>
                )}
              </div>
            )}

            {/* Product Name */}
            <h3 className="font-medium text-sm text-foreground line-clamp-2 mb-2 min-h-[2.5rem] group-hover:text-gold-2 transition-colors">
              {product.name}
            </h3>

            {/* Product Description (Optional) */}
            {product.description && (
              <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                {product.description}
              </p>
            )}

            {/* Rating */}
            <div className="flex items-center space-x-1 mb-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3 h-3 ${
                      i < 4 ? 'fill-gold-2 text-gold-2' : 'text-muted-foreground'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-muted-foreground">(4.0)</span>
              <span className="text-xs text-muted-foreground">(24 reviews)</span>
            </div>

            {/* Price and Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="font-bold text-foreground">
                  {formatZAR(product.price)}
                </span>
                {discount > 0 && (
                  <span className="text-xs text-muted-foreground line-through">
                    {formatZAR(product.price * (1 + discount / 100))}
                  </span>
                )}
              </div>

              {/* Mobile Add to Cart */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden w-8 h-8"
                onClick={handleAddToCart}
                disabled={isOutOfStock || isAddingToCart}
              >
                <ShoppingCart className="w-4 h-4" />
              </Button>
            </div>

            {/* Category Tags */}
            {product.category && (
              <div className="mt-2">
                <Badge variant="outline" className="text-xs">
                  {product.category}
                </Badge>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export const ProductCard = memo(ProductCardComponent);