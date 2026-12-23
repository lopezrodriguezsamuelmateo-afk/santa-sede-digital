import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://yjtkwywfpkgrgmfleqfh.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_XNoFcBCKKJ_yDbDohaQjPQ_AQgSJGtW";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

export async function cargarCatalogos() {
  const { data: paises, error: errPaises } = await supabase
    .from("paises")
    .select("*")
    .order("nombre");

  const { data: diocesis, error: errDiocesis } = await supabase
    .from("diocesis")
    .select("*")
    .order("nombre");

  if (errPaises || errDiocesis) {
    console.error(errPaises || errDiocesis);
    return null;
  }

  return { paises, diocesis };
}
