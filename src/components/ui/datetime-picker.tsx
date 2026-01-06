"use client";

import React from "react";
import { Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import { Calendar } from "./calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { TimePicker } from "./time-picker"; // Import the new component

interface DateTimePickerProps {
  value?: string; // ISO string
  onChange: (value: string | undefined) => void;
  placeholder?: string;
}

export function DateTimePicker({
  value,
  onChange,
  placeholder,
}: DateTimePickerProps) {
  const date = value ? new Date(value) : undefined;

  const handleDateSelect = (newDatePart: Date | undefined) => {
    if (!newDatePart) {
      // Keep time if date is cleared but a time was set
      if (date) {
        const newDate = new Date(); // Today
        newDate.setHours(date.getHours());
        newDate.setMinutes(date.getMinutes());
        newDate.setSeconds(0, 0);
        onChange(newDate.toISOString());
      } else {
        onChange(undefined);
      }
      return;
    }
    // If a date is selected, combine it with existing time or default to midnight
    const newDate = date ? new Date(date) : new Date();
    newDate.setFullYear(
      newDatePart.getFullYear(),
      newDatePart.getMonth(),
      newDatePart.getDate(),
    );
    onChange(newDate.toISOString());
  };

  const handleTimeChange = (part: "hours" | "minutes", timeValue: number) => {
    const newDate = date ? new Date(date) : new Date();
    if (part === "hours") {
      newDate.setHours(timeValue);
    } else {
      newDate.setMinutes(timeValue);
    }
    newDate.setSeconds(0, 0);
    onChange(newDate.toISOString());
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant={"outline"}
          className={cn(
            "w-[280px] justify-start text-left font-normal",
            !date && "text-muted-foreground",
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {date ? (
            format(date, "PPP p", { locale: es })
          ) : (
            <span>{placeholder || "Seleccione fecha y hora..."}</span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0 bg-popover/95 backdrop-blur-sm shadow-lg">
        <Calendar
          mode="single"
          selected={date}
          onSelect={handleDateSelect}
          initialFocus
          locale={es}
          className="border-b"
        />
        <TimePicker date={date} onTimeChange={handleTimeChange} />
      </PopoverContent>
    </Popover>
  );
}
