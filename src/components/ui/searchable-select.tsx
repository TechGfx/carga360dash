
import React, { useState, useEffect, useRef } from 'react';
import { Check, ChevronsUpDown, Search, X } from 'lucide-react';
import { cn } from '../../lib/utils';

interface SearchableSelectProps {
  options: string[];
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  error?: string;
  allowClear?: boolean;
}

export function SearchableSelect({
  options,
  value,
  onChange,
  placeholder = "Seleccionar...",
  disabled = false,
  className,
  error,
  allowClear = true
}: SearchableSelectProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  // Filter options based on search
  const filteredOptions = options.filter((opt) =>
    opt.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(
      search.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    )
  );

  // Handle click outside to close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (opt: string) => {
    onChange(opt);
    setSearch("");
    setOpen(false);
  };

  const clearSelection = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange("");
  };

  return (
    <div className={cn("relative w-full", className)} ref={containerRef}>
      {/* Trigger Button */}
      <div
        className={cn(
          "flex h-9 w-full items-center justify-between rounded-md border bg-background px-3 py-2 text-sm ring-offset-background cursor-pointer transition-colors hover:bg-accent/50",
          open ? "ring-2 ring-primary/20 border-primary" : "border-input",
          error ? "border-destructive ring-destructive/20" : "",
          disabled && "cursor-not-allowed opacity-50 bg-muted"
        )}
        onClick={() => !disabled && setOpen(!open)}
      >
        <span className={cn("truncate text-foreground", !value && "text-muted-foreground")}>
          {value || placeholder}
        </span>
        <div className="flex items-center gap-1">
            {value && !disabled && allowClear && (
                <div 
                    onClick={clearSelection}
                    className="rounded-full hover:bg-muted p-0.5 cursor-pointer text-muted-foreground hover:text-foreground mr-1"
                >
                    <X className="h-3 w-3" />
                </div>
            )}
            <ChevronsUpDown className="h-4 w-4 opacity-50 shrink-0 text-foreground" />
        </div>
      </div>

      {/* Dropdown Menu */}
      {open && (
        <div className="absolute z-[9999] mt-1 max-h-60 w-full overflow-hidden rounded-md border border-border bg-popover text-popover-foreground shadow-xl animate-in fade-in-0 zoom-in-95">
          {/* Search Input */}
          <div className="flex items-center border-b border-border px-3 bg-muted/50">
            <Search className="mr-2 h-4 w-4 shrink-0 opacity-50 text-muted-foreground" />
            <input
              ref={(input) => input?.focus()} 
              className="flex h-9 w-full rounded-md bg-transparent py-2 text-sm outline-none placeholder:text-muted-foreground text-foreground"
              placeholder="Buscar..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onClick={(e) => e.stopPropagation()} 
            />
          </div>

          {/* List */}
          <div className="max-h-[200px] overflow-y-auto overflow-x-hidden py-1 scrollbar-thin scrollbar-thumb-muted">
            {filteredOptions.length === 0 ? (
              <div className="py-6 text-center text-sm text-muted-foreground">
                Sin resultados.
              </div>
            ) : (
              filteredOptions.map((opt) => (
                <div
                  key={opt}
                  className={cn(
                    "relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none mx-1 transition-colors",
                    "hover:bg-accent hover:text-accent-foreground",
                    value === opt && "bg-primary/10 text-primary font-medium"
                  )}
                  onClick={() => handleSelect(opt)}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === opt ? "opacity-100 text-primary" : "opacity-0"
                    )}
                  />
                  {opt}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
