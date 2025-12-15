import { Loader2 } from "lucide-react";

interface MapPlaceholderProps {
  className?: string;
  text?: string;
}

const MapPlaceholder = ({ className, text = "Cargando mapa..." }: MapPlaceholderProps) => {
  return (
    <div className={`w-full h-full min-h-[400px] bg-muted/30 rounded-lg border-2 border-dashed border-muted flex flex-col items-center justify-center text-muted-foreground animate-pulse ${className || ''}`}>
      <Loader2 className="h-10 w-10 animate-spin mb-4 text-primary" />
      <p className="text-sm font-medium">{text}</p>
    </div>
  );
};

export default MapPlaceholder;