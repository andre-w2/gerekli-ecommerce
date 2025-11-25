"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

interface BackButtonProps {
  to?: string;
  label?: string;
}

export default function BackButton({ to = "/", label = "Назад к каталогу" }: BackButtonProps) {
  const router = useRouter();

  return (
    <Button variant="ghost" className="mb-6" onClick={() => router.push(to)}>
      <ArrowLeft className="mr-2 h-4 w-4" />
      {label}
    </Button>
  );
}
