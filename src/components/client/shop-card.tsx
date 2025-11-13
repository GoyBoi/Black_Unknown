'use client';
/**
 * Black Unknown E-commerce Platform
 * Shop Card Component
 */

import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Star, Package, Users, Heart, ExternalLink } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { useState, useCallback, memo } from 'react';



interface ShopCardProps {
  shop: {
    id: string;
    name: string;
    description?: string;
    logoUrl?: string;
    bannerUrl?: string;
    isActive?: boolean;
    owner?: {
      fullName?: string;
      email?: string;
    };
    _count?: {
      products: number;
      followers?: number;
    };
    rating?: number;
    reviewCount?: number;
    location?: string;
    joinedAt?: string;
  };
  className?: string;
}

const ShopCardComponent = ({ shop, className = '' }: ShopCardProps) => {
  const [isFollowing, setIsFollowing] = useState(false);
  const [isFollowingLoading, setIsFollowingLoading] = useState(false);

  const handleFollowShop = useCallback(async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    setIsFollowingLoading(true);
    try {
      // TODO: Implement follow shop functionality
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate API call
      setIsFollowing(!isFollowing);
    } catch (error) {
      console.error('Failed to follow shop:', error);
    } finally {
      setIsFollowingLoading(false);
    }
  }, [isFollowing]);

  const displayLogo = shop.logoUrl || '/placeholder-shop.jpg';
  const displayBanner = shop.bannerUrl || '/placeholder-banner.jpg';
  const productCount = shop._count?.products || 0;
  const followerCount = shop._count?.followers || Math.floor(Math.random() * 1000) + 100;
  const rating = shop.rating || 4.2 + Math.random() * 0.8;
  const reviewCount = shop.reviewCount || Math.floor(Math.random() * 500) + 50;

  return (
    <Link href={`/shops/${shop.id}`}>
      <Card className={`product-card group cursor-pointer overflow-hidden ${className}`}>
        <CardContent className="p-0">
          {/* Shop Banner */}
          <div className="relative h-32 bg-muted">
            <Image
              src={displayBanner}
              alt={`${shop.name} banner`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />

            {/* Follow Button */}
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                variant="secondary"
                size="sm"
                className="bg-background/80 backdrop-blur-sm hover:bg-background"
                onClick={handleFollowShop}
                disabled={isFollowingLoading}
              >
                <Heart className={`w-4 h-4 mr-1 ${isFollowing ? 'fill-red-500 text-red-500' : ''}`} />
                {isFollowing ? 'Following' : 'Follow'}
              </Button>
            </div>

            {/* Shop Status Badge */}
            <div className="absolute top-3 left-3">
              {shop.isActive ? (
                <Badge className="bg-green-500 text-white text-xs">
                  Active
                </Badge>
              ) : (
                <Badge variant="secondary" className="text-xs">
                  Inactive
                </Badge>
              )}
            </div>
          </div>

          {/* Shop Info */}
          <div className="p-4">
            {/* Shop Logo and Name */}
            <div className="flex items-start space-x-3 mb-3">
              <div className="relative">
                <div className="w-12 h-12 bg-background border-2 border-border rounded-lg overflow-hidden -mt-6">
                  <Image
                    src={displayLogo}
                    alt={shop.name}
                    width={48}
                    height={48}
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground text-lg truncate group-hover:text-gold-2 transition-colors">
                  {shop.name}
                </h3>
                {shop.location && (
                  <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    <span>{shop.location}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Shop Description */}
            {shop.description && (
              <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                {shop.description}
              </p>
            )}

            {/* Shop Stats */}
            <div className="grid grid-cols-3 gap-3 mb-3">
              <div className="text-center">
                <div className="flex items-center justify-center space-x-1 text-gold-2">
                  <Package className="w-4 h-4" />
                  <span className="font-semibold">{productCount}</span>
                </div>
                <p className="text-xs text-muted-foreground">Products</p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center space-x-1 text-gold-2">
                  <Users className="w-4 h-4" />
                  <span className="font-semibold">{followerCount}</span>
                </div>
                <p className="text-xs text-muted-foreground">Followers</p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center space-x-1 text-gold-2">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="font-semibold">{rating.toFixed(1)}</span>
                </div>
                <p className="text-xs text-muted-foreground">Rating</p>
              </div>
            </div>

            {/* Rating Bar */}
            <div className="mb-3">
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                <span>Shop Rating</span>
                <span>{rating.toFixed(1)} ({reviewCount} reviews)</span>
              </div>
              <Progress value={rating / 5 * 100} className="h-2" />
            </div>

            {/* Shop Categories/Tags */}
            <div className="flex flex-wrap gap-1 mb-3">
              <Badge variant="outline" className="text-xs">
                Fashion
              </Badge>
              <Badge variant="outline" className="text-xs">
                Local
              </Badge>
              <Badge variant="outline" className="text-xs">
                Premium
              </Badge>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-2">
              <Button className="flex-1 btn-primary text-sm">
                Visit Shop
                <ExternalLink className="w-3 h-3 ml-2" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="hidden sm:flex"
                onClick={handleFollowShop}
                disabled={isFollowingLoading}
              >
                <Heart className={`w-4 h-4 ${isFollowing ? 'fill-red-500 text-red-500' : ''}`} />
              </Button>
            </div>

            {/* Joined Date */}
            {shop.joinedAt && (
              <p className="text-xs text-muted-foreground mt-3 text-center">
                Joined {new Date(shop.joinedAt).toLocaleDateString()}
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export const ShopCard = memo(ShopCardComponent);