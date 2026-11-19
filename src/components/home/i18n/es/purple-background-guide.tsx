import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Purple Background (es), translated from the English PurpleBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function PurpleBackgroundGuideEs() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fondo morado: muéstralo en pantalla completa o descárgalo"}>
        <Table
          caption={"Cómo usar esta página"}
          head={["Quieres", "Haz esto"]}
          rows={[
            ["Llenar la pantalla de morado", "Pulsa Pantalla completa, toca dos veces la vista previa o pulsa F (Esc para salir)"],
            ["Elegir un tono de morado", "Elige uno en el menú Tono, como Violeta, Púrpura real o Lavanda"],
            ["Guardarlo como imagen", "Pulsa Descargar PNG y elige un tamaño"],
            ["Poner morado el fondo de una web", "Pulsa Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"La vista previa, la descarga y el CSS siguen el tono que elijas. Cada PNG es un fondo morado liso de un solo color, sin marca de agua y sin registro. El texto blanco se lee bien sobre los tonos oscuros; usa texto oscuro sobre Lila, Malva o Lavanda."}</p>
      </Section>
      <Section wide id="shades-heading" title={"Tonos de fondo morado: violeta, claro y oscuro"}>
        <Table
          caption={"Tonos de morado del menú Tono"}
          head={["Tono", "Hex", "Aspecto"]}
          rows={[
            ["Morado (por defecto)", "#7C3AED", "Intenso y luminoso"],
            ["Violeta", "#8F00FF", "Vivo, el morado más brillante"],
            ["Púrpura real", '#7851A9', "Apagado y clásico"],
            ["Índigo", '#4B0082', "Muy oscuro, casi azul"],
            ["Ciruela / Berenjena", '#8E4585 / #614051', "Oscuro y cálido"],
            ["Lila / Malva / Lavanda", "#C8A2C8 / #E0B0FF / #E6E6FA", "Claro y suave"],
          ]}
        />
        <p className={p}>
          {"¿Quieres un fondo violeta? Elige Violeta. Para un fondo morado oscuro, elige Índigo o Berenjena; para uno claro, Lavanda."}</p>
      </Section>
      <Section wide id="design-heading" title={"Diseños de fondo morado con estilo"}>
        <ul className={ul}>
          <li>{"Para un fondo morado con estilo de un solo color, elige Índigo o Violeta y añade texto o formas claras encima."}</li>
          <li>
            {"Para un morado que se funde con rosa, elige el estilo Bruma morada en el"}{' '}
            <Link href="/backgrounds/gradient-background" className={link}>{"Fondo degradado"}</Link>{"."}</li>
          <li>
            {"Para líneas brillantes sobre negro, elige Azul y morado en el"}{' '}
            <Link href="/backgrounds/neon-background" className={link}>{"Fondo neón"}</Link>{"."}</li>
        </ul>
      </Section>
      <Section wide id="images-heading" title={"Imágenes de fondo morado HD, gratis"}>
        <p className={p}>
          {"Cada fondo morado se descarga gratis como PNG sin pérdida: 1080p HD, 2K, 4K, Teléfono (1080 × 2400) para fondos de pantalla e historias, o un tamaño personalizado de hasta 8192 × 8192 para miniaturas y banners. ¿Necesitas luz morada en vez de una imagen? Usa la"}{' '}
          <Link href="/purple-screen" className={link}>{"Pantalla Púrpura"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
