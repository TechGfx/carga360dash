
import React, { useState, useEffect, useRef } from 'react';
import { Check, ChevronsUpDown, Search, X } from 'lucide-react';
import { cn } from '../../lib/utils';
import { colombianCities } from '../../data/colombia-cities';

interface CitySelectProps {
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  error?: string;
}

export function CitySelect({
  value,
  onChange,
  placeholder = "Seleccionar ciudad...",
  disabled = false,
  className,
  error
}: CitySelectProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  // Filter cities based on search
  const filteredCities = colombianCities.filter((city) =>
    city.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(
      search.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    )
  ).slice(0, 50); // Limit to top 50 for performance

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

  const handleSelect = (city: string) => {
    onChange(city);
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
          "flex h-10 w-full items-center justify-between rounded-md border bg-background px-3 py-2 text-sm ring-offset-background cursor-pointer transition-colors hover:bg-muted/30",
          open ? "ring-2 ring-ring ring-offset-2 border-primary" : "border-input",
          error ? "border-destructive ring-destructive/20" : "",
          disabled && "cursor-not-allowed opacity-50"
        )}
        onClick={() => !disabled && setOpen(!open)}
      >
        <span className={cn("truncate", !value && "text-muted-foreground")}>
          {value || placeholder}
        </span>
        <div className="flex items-center gap-1">
            {value && !disabled && (
                <div 
                    onClick={clearSelection}
                    className="rounded-full hover:bg-muted p-0.5 cursor-pointer text-muted-foreground hover:text-foreground mr-1"
                >
                    <X className="h-3 w-3" />
                </div>
            )}
            <ChevronsUpDown className="h-4 w-4 opacity-50 shrink-0" />
        </div>
      </div>

      {/* Error Message */}
      {error && <span className="text-xs text-destructive mt-1 absolute -bottom-5 left-0">{error}</span>}

      {/* Dropdown Menu */}
      {open && (
        <div className="absolute z-50 mt-1 max-h-60 w-full overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-lg animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95">
          {/* Search Input */}
          <div className="flex items-center border-b px-3">
            <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
            <input
              ref={(input) => input?.focus()} 
              className="flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Buscar municipio..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking input
            />
          </div>

          {/* List */}
          <div className="max-h-[200px] overflow-y-auto overflow-x-hidden py-1">
            {filteredCities.length === 0 ? (
              <div className="py-6 text-center text-sm text-muted-foreground">
                No se encontraron municipios.
              </div>
            ) : (
              filteredCities.map((city) => (
                <div
                  key={city}
                  className={cn(
                    "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none mx-1",
                    "hover:bg-accent hover:text-accent-foreground cursor-pointer",
                    value === city && "bg-accent text-accent-foreground font-medium"
                  )}
                  onClick={() => handleSelect(city)}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === city ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {city}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
