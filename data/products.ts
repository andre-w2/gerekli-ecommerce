import { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: 1,
    name: "Классическая футболка",
    price: 1999,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=600&fit=crop",
    description: "Удобная классическая футболка из 100% хлопка. Идеально подходит для повседневной носки. Мягкая ткань обеспечивает комфорт на протяжении всего дня.",
    colors: ["Белый", "Черный", "Серый", "Синий"],
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "Одежда"
  },
  {
    id: 2,
    name: "Джинсы Slim Fit",
    price: 4499,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=600&fit=crop",
    description: "Стильные джинсы slim fit с современным кроем. Изготовлены из качественного денима с добавлением эластана для лучшей посадки и комфорта.",
    colors: ["Синий", "Черный", "Серый"],
    sizes: ["28", "30", "32", "34", "36"],
    category: "Одежда"
  },
  {
    id: 3,
    name: "Кроссовки Running",
    price: 6999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=600&fit=crop",
    description: "Профессиональные беговые кроссовки с отличной амортизацией. Легкая конструкция и дышащий материал обеспечивают максимальный комфорт при тренировках.",
    colors: ["Белый", "Черный", "Красный", "Синий"],
    sizes: ["38", "39", "40", "41", "42", "43", "44"],
    category: "Обувь"
  },
  {
    id: 4,
    name: "Рюкзак городской",
    price: 3499,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=600&fit=crop",
    description: "Вместительный городской рюкзак с отделением для ноутбука до 15.6 дюймов. Множество карманов для организации вещей. Водоотталкивающий материал.",
    colors: ["Черный", "Серый", "Синий"],
    sizes: ["One Size"],
    category: "Аксессуары"
  },
  {
    id: 5,
    name: "Худи с капюшоном",
    price: 3999,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=600&fit=crop",
    description: "Теплый и уютный худи из мягкого флиса. Классический крой с карманом-кенгуру и регулируемым капюшоном. Отлично подходит для прохладной погоды.",
    colors: ["Черный", "Серый", "Синий", "Бордовый"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "Одежда"
  },
  {
    id: 6,
    name: "Часы Smart Watch",
    price: 12999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=600&fit=crop",
    description: "Умные часы с цветным AMOLED дисплеем. Мониторинг здоровья, уведомления, управление музыкой. Водонепроницаемые, время работы до 7 дней.",
    colors: ["Черный", "Серебристый", "Золотой"],
    sizes: ["One Size"],
    category: "Электроника"
  },
  {
    id: 7,
    name: "Куртка весенняя",
    price: 7999,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=600&fit=crop",
    description: "Легкая весенняя куртка с водоотталкивающей пропиткой. Множество карманов, регулируемый капюшон. Идеальна для переменчивой весенней погоды.",
    colors: ["Черный", "Синий", "Зеленый", "Бежевый"],
    sizes: ["S", "M", "L", "XL"],
    category: "Одежда"
  },
  {
    id: 8,
    name: "Наушники Bluetooth",
    price: 4999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=600&fit=crop",
    description: "Беспроводные наушники с активным шумоподавлением. Высококачественный звук, до 30 часов работы от батареи. Удобная складная конструкция.",
    colors: ["Черный", "Белый", "Синий"],
    sizes: ["One Size"],
    category: "Электроника"
  }
];

export function getProductById(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}
