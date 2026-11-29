/**
 * Estructura base de política de tratamiento de datos (Ley 1581 de 2012).
 * NO es un texto jurídico definitivo: debe validarlo la asesoría jurídica de cada empresa.
 */
export function DataPolicy({ entity, nit, address, email, accent }: { entity: string; nit?: string; address: string; email: string; accent: string }) {
  const sections = [
    { h: "Responsable del tratamiento", p: `${entity}${nit ? `, NIT ${nit}` : ""}. Dirección: ${address}. Correo: ${email}.` },
    { h: "Datos que recopilamos", p: "Los que usted suministra en los formularios del sitio: nombre, correo, teléfono, institución, NIT, cargo, ciudad y el detalle de su solicitud. No solicitamos datos clínicos ni información de pacientes." },
    { h: "Finalidades", p: "Atender solicitudes de contacto y cotización, gestionar la relación comercial con instituciones y cumplir obligaciones legales." },
    { h: "Derechos del titular", p: "Conocer, actualizar, rectificar y suprimir sus datos, solicitar prueba de la autorización y revocarla, conforme a la Ley 1581 de 2012 y sus decretos reglamentarios." },
    { h: "Canal de atención", p: `Consultas y reclamos sobre datos personales: ${email}.` },
  ];
  return (
    <div className="mx-auto max-w-3xl">
      <p role="note" className="rounded-md border border-[#ecd6b4] bg-[#fdf8f0] p-4 text-sm text-[#5a4a2a]">
        Documento en revisión jurídica: esta es una estructura base. El texto definitivo se publicará tras su validación.
      </p>
      <div className="mt-10 space-y-8">
        {sections.map((s) => (
          <section key={s.h}>
            <h2 className="text-xl font-bold" style={{ color: accent }}>{s.h}</h2>
            <p className="mt-2 text-lg leading-relaxed opacity-85">{s.p}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
