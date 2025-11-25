import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { EMAIL, PHONE_NUMBER } from "@/lib/const";

export default function Footer() {
  return (
    <footer className="w-full border-t bg-background mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <ShoppingCart className="h-5 w-5" />
              <span className="text-lg font-bold">Gerekli Shop</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Качественные товары для вас и вашей семьи. Доставка по всему
              Туркменистану.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Информация</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  О нас
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Доставка и оплата
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Возврат товара
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Контакты</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                Email: <a className="hover:text-gray-700" href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
              <li>
                Телефон: <a className="hover:text-gray-700" href={`tel:${PHONE_NUMBER}`}>{PHONE_NUMBER}</a>
              </li>
              <li>График: Пн-Вс 9:00 - 21:00</li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} Gerekli Shop. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
}
