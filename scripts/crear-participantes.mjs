/**
 * Crea las cuentas de participantes y del equipo en Supabase a partir de un
 * archivo JSON (por ejemplo, la lista de inscritos del CIAM).
 *
 * Uso:
 *   1. cp scripts/.env.example scripts/.env            (y completa la service_role key)
 *   2. cp scripts/participantes.example.json scripts/participantes.json
 *   3. npm run crear-participantes                     (o: ... -- otra-lista.json)
 *
 * Requiere Node 20.6 o superior.
 */
import { readFile } from 'node:fs/promises';
import { createClient } from '@supabase/supabase-js';

const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;
const DOMINIO = process.env.DOMINIO_INTERNO ?? 'participantes.tejiendoconexiones.pe';

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('Falta SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY en scripts/.env');
  process.exit(1);
}

const archivo = process.argv[2] ?? 'scripts/participantes.json';
const lista = JSON.parse(await readFile(archivo, 'utf8'));

const admin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

let creadas = 0;
for (const p of lista) {
  const etiqueta = `${p.nombres} ${p.apellidos} (${p.dni})`;
  if (!/^\d{8}$/.test(p.dni ?? '')) {
    console.error(`✗ DNI inválido: ${etiqueta}`);
    continue;
  }
  if (!p.clave || p.clave.length < 6) {
    console.error(`✗ La contraseña debe tener al menos 6 caracteres: ${etiqueta}`);
    continue;
  }

  const { data, error } = await admin.auth.admin.createUser({
    email: `${p.dni}@${DOMINIO}`,
    password: p.clave,
    email_confirm: true,
  });
  if (error) {
    console.error(`✗ ${etiqueta}: ${error.message}`);
    continue;
  }

  const { error: errorPerfil } = await admin.from('perfiles').insert({
    id: data.user.id,
    dni: p.dni,
    nombres: p.nombres,
    apellidos: p.apellidos,
    fecha_nacimiento: p.fechaNacimiento ?? null,
    rol: p.rol ?? 'participante',
    nivel: p.nivel ?? 'inicial',
    telefono: p.telefono ?? null,
    correo: p.correo || null,
    direccion: p.direccion ?? null,
    emergencia_nombre: p.emergenciaNombre ?? null,
    emergencia_parentesco: p.emergenciaParentesco ?? null,
    emergencia_telefono: p.emergenciaTelefono ?? null,
  });
  if (errorPerfil) {
    console.error(`✗ ${etiqueta}: ${errorPerfil.message} (se deshizo la cuenta)`);
    await admin.auth.admin.deleteUser(data.user.id);
    continue;
  }

  creadas += 1;
  console.log(`✓ ${etiqueta}`);
}

console.log(`\nListo: ${creadas} de ${lista.length} cuentas creadas.`);
