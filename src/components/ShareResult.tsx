"use client";

import { Share2Icon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { buildShareText } from "@/lib/daily";
import { useLocale } from "@/lib/i18n/LocaleProvider";

interface ShareResultProps {
  dateISO: string;
  results: boolean[];
  score: number;
}

export function ShareResult({ dateISO, results, score }: ShareResultProps) {
  const { dict } = useLocale();

  const handleShare = async () => {
    try {
      const url = typeof window === "undefined" ? "" : window.location.origin;
      await navigator.clipboard.writeText(
        buildShareText(dateISO, results, score, url),
      );
      toast.success(dict.daily.copied);
    } catch {
      toast.error(dict.daily.shareError);
    }
  };

  return (
    <Button onClick={handleShare}>
      <Share2Icon />
      {dict.daily.share}
    </Button>
  );
}
