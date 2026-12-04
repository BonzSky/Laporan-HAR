/* Konfigurasi Supabase.
 * Isi dari: Supabase Dashboard -> Project Settings -> API
 *   - Project URL        -> SUPABASE_URL
 *   - anon / public key  -> SUPABASE_ANON_KEY  (aman di sisi klien karena dilindungi RLS)
 * JANGAN pernah memasukkan service_role key ke file ini.
 * Biarkan kosong untuk memakai mode lokal saja (tanpa cloud). */
window.PMS_CONFIG = {
  SUPABASE_URL: 'https://pxvdhkclizikpdugtkyd.supabase.co',
  SUPABASE_ANON_KEY: 'sb_secret_MlS4Ywo4WJTzbfUqZI9vnA__e4kOsFj'
};
