"use client";

import { saveBanner, savePost } from "@/server/admin/actions";
import type { BannerRow, PostRow } from "@/server/admin/queries";
import { ActionForm } from "@/components/admin/action-form";
import { FormField, inputCls } from "@/components/ui/form";

const day = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString("en-CA", { timeZone: "America/Bogota" }) : "");

export function BannerEditor({ banner, canPublish }: { banner?: BannerRow | null; canPublish: boolean }) {
  return (
    <ActionForm action={saveBanner} submitLabel={banner ? "Guardar cambios" : "Crear banner"} className="max-w-3xl rounded-lg border border-line bg-white p-6">
      {(e) => (
        <div className="grid gap-5 sm:grid-cols-2">
          {banner && <input type="hidden" name="id" value={banner.id} />}
          <FormField name="title" label="Título" error={e.title} className="sm:col-span-2">
            {(a) => <input {...a} defaultValue={banner?.title} maxLength={120} className={inputCls} />}
          </FormField>
          <FormField name="body" label="Texto" optional error={e.body} className="sm:col-span-2" hint="Máximo 300 caracteres. Sin promoción de medicamentos de venta bajo fórmula.">
            {(a) => <textarea {...a} rows={2} defaultValue={banner?.body ?? ""} maxLength={300} className={inputCls} />}
          </FormField>
          <FormField name="cta_label" label="Texto del botón" optional error={e.cta_label}>
            {(a) => <input {...a} defaultValue={banner?.cta_label ?? ""} maxLength={40} className={inputCls} />}
          </FormField>
          <FormField name="cta_href" label="Enlace del botón" optional error={e.cta_href} hint="/maxifarma/catalogo o https://…">
            {(a) => <input {...a} defaultValue={banner?.cta_href ?? ""} className={inputCls} />}
          </FormField>
          <FormField name="placement" label="Ubicación" error={e.placement}>
            {(a) => (
              <select {...a} defaultValue={banner?.placement ?? "inicio_anuncio"} className={inputCls}>
                <option value="inicio_anuncio">Inicio · barra de anuncio</option>
                <option value="inicio_destacado">Inicio · carrusel principal</option>
              </select>
            )}
          </FormField>
          <FormField name="priority" label="Prioridad (0–100)" error={e.priority}>
            {(a) => <input {...a} type="number" min={0} max={100} defaultValue={banner?.priority ?? 0} className={inputCls} />}
          </FormField>
          <FormField name="starts_at" label="Visible desde" optional error={e.starts_at}>
            {(a) => <input {...a} type="date" defaultValue={day(banner?.starts_at ?? null)} className={inputCls} />}
          </FormField>
          <FormField name="ends_at" label="Visible hasta" optional error={e.ends_at}>
            {(a) => <input {...a} type="date" defaultValue={day(banner?.ends_at ?? null)} className={inputCls} />}
          </FormField>
          <FormField name="status" label="Estado" error={e.status}>
            {(a) => (
              <select {...a} defaultValue={banner?.status ?? "borrador"} className={inputCls}>
                <option value="borrador">Borrador</option>
                <option value="publicado" disabled={!canPublish}>Publicado{canPublish ? "" : " (requiere aprobación)"}</option>
                <option value="archivado">Archivado</option>
              </select>
            )}
          </FormField>
        </div>
      )}
    </ActionForm>
  );
}

const slugify = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 120);

export function PostEditor({ post, canPublish }: { post?: PostRow | null; canPublish: boolean }) {
  return (
    <ActionForm action={savePost} submitLabel={post ? "Guardar cambios" : "Crear artículo"} className="rounded-lg border border-line bg-white p-6">
      {(e) => (
        <div className="grid gap-5 lg:grid-cols-[1fr_18rem]">
          {post && <input type="hidden" name="id" value={post.id} />}
          <div className="space-y-5">
            <FormField name="title" label="Título" error={e.title}>
              {(a) => (
                <input
                  {...a}
                  defaultValue={post?.title}
                  maxLength={160}
                  className={inputCls}
                  onBlur={(ev) => {
                    const slug = ev.currentTarget.form?.elements.namedItem("slug") as HTMLInputElement | null;
                    if (slug && !slug.value) slug.value = slugify(ev.currentTarget.value);
                  }}
                />
              )}
            </FormField>
            <FormField name="slug" label="URL (slug)" error={e.slug} hint="Se genera a partir del título. Ej.: /recursos/mi-articulo">
              {(a) => <input {...a} defaultValue={post?.slug} className={inputCls} />}
            </FormField>
            <FormField name="excerpt" label="Resumen" optional error={e.excerpt}>
              {(a) => <textarea {...a} rows={2} maxLength={300} defaultValue={post?.excerpt} className={inputCls} />}
            </FormField>
            <FormField name="body" label="Contenido" error={e.body} hint="Texto plano; separe párrafos con una línea en blanco. Use ## para subtítulos.">
              {(a) => <textarea {...a} rows={16} defaultValue={post?.body} className={`${inputCls} font-mono text-sm`} />}
            </FormField>
          </div>
          <div className="space-y-5">
            <FormField name="status" label="Estado" error={e.status}>
              {(a) => (
                <select {...a} defaultValue={post?.status ?? "borrador"} className={inputCls}>
                  <option value="borrador">Borrador</option>
                  <option value="en_revision">Enviar a revisión</option>
                  <option value="publicado" disabled={!canPublish}>Publicado{canPublish ? "" : " (requiere aprobación)"}</option>
                  <option value="archivado">Archivado</option>
                </select>
              )}
            </FormField>
            <FormField name="brand" label="Se publica en" error={e.brand} hint="MAXIFARMA: centro de recursos. Grupo y D&M: noticias del portal MAXAR.">
              {(a) => (
                <select {...a} defaultValue={post?.brand ?? "maxifarma"} className={inputCls}>
                  <option value="maxar">MAXAR Holding Group (noticias del grupo)</option>
                  <option value="maxifarma">MAXIFARMA (recursos)</option>
                  <option value="dym">D&amp;M (noticias del grupo)</option>
                </select>
              )}
            </FormField>
            <FormField name="category" label="Categoría" error={e.category}>
              {(a) => (
                <select {...a} defaultValue={post?.category ?? "noticias"} className={inputCls}>
                  <option value="noticias">Noticias institucionales</option>
                  <option value="innovacion">Innovación farmacéutica</option>
                  <option value="tecnologia">Tecnología de la salud</option>
                  <option value="compania">Actualizaciones de la compañía</option>
                  <option value="educacion">Contenido educativo</option>
                  <option value="responsabilidad_social">Responsabilidad social</option>
                </select>
              )}
            </FormField>
            <FormField name="seo_title" label="Título SEO" optional error={e.seo_title} hint="Máx. 70 caracteres.">
              {(a) => <input {...a} maxLength={70} defaultValue={post?.seo_title ?? ""} className={inputCls} />}
            </FormField>
            <FormField name="seo_description" label="Descripción SEO" optional error={e.seo_description} hint="Máx. 170 caracteres.">
              {(a) => <textarea {...a} rows={3} maxLength={170} defaultValue={post?.seo_description ?? ""} className={inputCls} />}
            </FormField>
            <p className="rounded-lg bg-ice p-3 text-xs leading-relaxed text-muted">
              Contenido educativo e institucional. No incluya recomendaciones médicas ni promoción de medicamentos de venta bajo fórmula.
            </p>
          </div>
        </div>
      )}
    </ActionForm>
  );
}
