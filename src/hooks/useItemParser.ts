import { useState, useMemo, useEffect } from "react";
import { ParsedLine, ParseSummary } from "@/types/batch";

export function useItemParser(text: string, delayMs = 200) {
  const [debouncedText, setDebouncedText] = useState(text);
  const [isParsing, setIsParsing] = useState(false);

  useEffect(() => {
    setIsParsing(true);
    const handler = setTimeout(() => {
      setDebouncedText(text);
      setIsParsing(false);
    }, delayMs);

    return () => clearTimeout(handler);
  }, [text, delayMs]);

  const parsed = useMemo<ParsedLine[]>(() => {
    const lines = debouncedText.split("\n");
    const seen = new Set<string>();

    return lines.map((raw) => {
      const trimmed = raw.trim();
      const isEmpty = trimmed.length === 0;
      const itemName = trimmed;
      const isDuplicate = !isEmpty && seen.has(itemName);
      if (!isEmpty) seen.add(itemName);
      return { raw, itemName, isDuplicate, isEmpty };
    });
  }, [debouncedText]);

  const summary = useMemo<ParseSummary>(() => {
    const totalLines = parsed.length;
    const emptyLines = parsed.filter((l) => l.isEmpty).length;
    const duplicates = parsed.filter((l) => l.isDuplicate).length;
    const validItems = totalLines - emptyLines - duplicates;
    return { totalLines, validItems, duplicates, emptyLines };
  }, [parsed]);

  const cleanedItems = useMemo(() => {
    const seen = new Set<string>();
    return parsed.filter((l) => {
      if (l.isEmpty || l.isDuplicate) return false;
      if (seen.has(l.itemName)) return false;
      seen.add(l.itemName);
      return true;
    });
  }, [parsed]);

  return { parsed, summary, cleanedItems, isParsing };
}
