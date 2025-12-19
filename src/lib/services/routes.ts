import { createClient } from '../supabase';
import { Route, RouteFormData } from '../../types/route';

export const getRoutes = async () => {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('rutas')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Route[];
};

export const createRoute = async (route: RouteFormData) => {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('rutas')
    .insert([route])
    .select()
    .single();

  if (error) throw error;
  return data as Route;
};

export const updateRoute = async (id: string, route: Partial<RouteFormData>) => {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('rutas')
    .update(route)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data as Route;
};

export const deleteRoute = async (id: string) => {
  const supabase = createClient();
  const { error } = await supabase
    .from('rutas')
    .delete()
    .eq('id', id);

  if (error) throw error;
  return true;
};