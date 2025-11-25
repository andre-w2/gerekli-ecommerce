export default function ProductDeliveryInfo() {
  return (
    <div className="bg-muted p-4 rounded-lg space-y-2 text-sm">
      <p className="flex justify-between">
        <span className="text-muted-foreground">Доставка:</span>
        <span className="font-medium">Бесплатно от 5000 ТМТ</span>
      </p>
      <p className="flex justify-between">
        <span className="text-muted-foreground">Возврат:</span>
        <span className="font-medium">14 дней</span>
      </p>
      <p className="flex justify-between">
        <span className="text-muted-foreground">Гарантия:</span>
        <span className="font-medium">1 год</span>
      </p>
    </div>
  );
}
