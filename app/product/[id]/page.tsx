"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { getProductById } from "@/data/products";
import { useCartStore } from "@/store/cartStore";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Loader from "@/components/Loader";
import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import BackButton from "@/components/BackButton";
import ProductOptions from "@/components/ProductOptions";
import ProductDeliveryInfo from "@/app/product/[id]/_components/ProductDeliveryInfo";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const items = useCartStore((state) => state.items);

  const product = getProductById(Number(params.id));

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0]);
      setSelectedSize(product.sizes[0]);
    }
  }, [product]);

  if (loading) {
    return <Loader />;
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="py-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Товар не найден</h2>
            <Button onClick={() => router.push("/")}>
              Вернуться к каталогу
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const isInCart = items.some(
    (item) =>
      item.product.id === product.id &&
      item.selectedColor === selectedColor &&
      item.selectedSize === selectedSize
  );

  const handleAddToCart = () => {
    addItem(product, quantity, selectedColor, selectedSize);
    toast("Товар добавлен в корзину!");
  };

  const handleRemoveToCart = () => {
    removeItem(product.id);
    toast("Товар удален из корзины!");
  };

  const handleBuyNow = () => {
    addItem(product, quantity, selectedColor, selectedSize);
    toast("Товар добавлен в корзину!");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <BackButton />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="relative h-[400px] lg:h-[600px] rounded-lg overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div className="space-y-6">
          <div>
            <Badge className="mb-2">{product.category}</Badge>
            <h1 className="text-3xl lg:text-4xl font-bold mb-2">
              {product.name}
            </h1>
            <p className="text-3xl lg:text-4xl font-bold text-primary">
              {product.price} ТМТ
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2">Описание</h2>
            <p className="text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          </div>

          <ProductOptions
            colors={product.colors}
            sizes={product.sizes}
            selectedColor={selectedColor}
            selectedSize={selectedSize}
            quantity={quantity}
            onColorChange={setSelectedColor}
            onSizeChange={setSelectedSize}
            onQuantityChange={setQuantity}
          />

          <div className="space-y-3 pt-4">
            <Button size="lg" className="w-full" onClick={handleBuyNow}>
              Купить сейчас
            </Button>
            <Button
              size="lg"
              variant={isInCart ? "default" : "outline"}
              className="w-full"
              onClick={isInCart ? handleRemoveToCart : handleAddToCart}
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              {isInCart ? "Уже в корзине" : "Добавить в корзину"}
            </Button>
          </div>

          <ProductDeliveryInfo />
        </div>
      </div>
    </div>
  );
}
