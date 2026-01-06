export const formatDate = (date?: string) => {
  if (!date) return "—";
  return new Date(date).toLocaleDateString("es-CO");
};

export const formatPlate = (plate: string) =>
  plate.toUpperCase().replace(/-/g, "");
