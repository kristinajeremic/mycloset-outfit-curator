import { Search } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CATEGORIES, SEASONS, type WardrobeFilters } from "@/lib/wardrobe";

type FilterPatch = { [K in keyof WardrobeFilters]?: string | undefined };

interface FilterBarProps {
  filters: WardrobeFilters;
  onChange: (patch: FilterPatch) => void;
}

const ALL = "all";
const TYPING_DELAY_MS = 250;

export function FilterBar({ filters, onChange }: FilterBarProps) {
  const id = useId();
  const applied = filters.q ?? "";
  const [text, setText] = useState(applied);
  const lastSent = useRef(applied);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Follow changes made elsewhere, such as a navigation link that clears the search.
  useEffect(() => {
    if (applied !== lastSent.current) {
      lastSent.current = applied;
      setText(applied);
    }
  }, [applied]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const search = (value: string) => {
    setText(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      lastSent.current = value.trim() ? value : "";
      onChange({ q: value });
    }, TYPING_DELAY_MS);
  };

  const clear = () => {
    clearTimeout(timer.current);
    lastSent.current = "";
    setText("");
    onChange({ q: undefined, category: undefined, season: undefined });
  };

  const selects = [
    { key: "category", label: "Category", all: "All categories", options: CATEGORIES },
    { key: "season", label: "Season", all: "Any season", options: SEASONS },
  ] as const;

  return (
    <div role="search" className="grid gap-3 sm:grid-cols-2 md:flex">
      <div className="relative sm:col-span-2 md:flex-1">
        <Search
          aria-hidden="true"
          className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          type="search"
          aria-label="Search by name"
          placeholder="Search by name"
          maxLength={100}
          value={text}
          onChange={(event) => search(event.target.value)}
          className="pl-11"
        />
      </div>
      {selects.map(({ key, label, all, options }) => (
        <Select
          key={key}
          value={filters[key] ?? ALL}
          onValueChange={(value) => onChange({ [key]: value === ALL ? undefined : value })}
        >
          <SelectTrigger id={`${id}-${key}`} aria-label={label} className="md:w-44">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>{all}</SelectItem>
            {options.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ))}
      {(text || filters.category || filters.season) && (
        <Button type="button" variant="ghost" onClick={clear}>
          Clear
        </Button>
      )}
    </div>
  );
}
