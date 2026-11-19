import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Dark Background (es), translated from the English DarkBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function DarkBackgroundGuideEs() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fondo oscuro: muéstralo en pantalla completa o descárgalo"}>
        <Table
          caption={"Cómo usar esta página"}
          head={["Quieres", "Haz esto"]}
          rows={[
            ["Llenar la pantalla de un color oscuro", "Pulsa Pantalla completa, toca dos veces la vista previa o pulsa F (Esc para salir)"],
            ["Elegir cuánto de oscuro", "Elige un tono en el menú Tono, como Carbón, Gris metal o Azabache"],
            ["Guardarlo como imagen", "Pulsa Descargar PNG y elige un tamaño"],
            ["Poner oscuro el fondo de una web", "Pulsa Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"Cada fondo oscuro es un solo color plano y sencillo. La vista previa, la descarga y el CSS siguen el tono que elijas, y cada fondo oscuro es un PNG gratis sin marca de agua. Atenúa un segundo monitor por la noche, mantiene tranquilo el escritorio y hace que el texto claro y las fotos destaquen."}</p>
      </Section>
      <Section wide id="design-heading" title={"Diseños de fondo oscuro con estilo"}>
        <ul className={ul}>
          <li>{"Para un diseño de fondo negro, parte de un tono oscuro liso y añade un elemento brillante: texto blanco o dorado, un logo o una línea fina de color."}</li>
          <li>{"Carbón y Gris metal tienen un toque de azul que queda moderno junto al cian, el verde azulado o el blanco."}</li>
          <li>
            {"Para brillo sobre una base oscura, el "}<Link href="/backgrounds/neon-background" className={link}>{"Fondo neón"}</Link> {"ilumina el negro con cian, rosa, morado o lima."}</li>
        </ul>
      </Section>
      <Section wide id="black-heading" title={"¿Fondo oscuro o fondo negro?"}>
        <p className={p}>
          {"Aquí un fondo oscuro es un gris muy oscuro, de #121212 a #36454F, no negro puro. El gris mantiene visibles las sombras, los bordes y las fotos oscuras, y el texto blanco deslumbra menos. Para un negro real #000000, en el que los píxeles OLED se apagan del todo, usa el"}{' '}
          <Link href="/backgrounds/black-background" className={link}>{"Fondo negro"}</Link>{"."}</p>
      </Section>
      <Section wide id="hd-heading" title={"Fondo oscuro en HD y PNG 4K"}>
        <p className={p}>
          {"Descargar PNG ofrece 1080p HD, 2K, 4K, Teléfono (1080 × 2400) o un tamaño personalizado de hasta 8192 × 8192. El archivo es sin pérdida, así que un PNG de fondo oscuro se mantiene limpio, sin los bloques manchados que suelen mostrar las imágenes oscuras comprimidas."}</p>
      </Section>
      <Section wide id="shades-heading" title={"Colores de fondo oscuro y gris de tema oscuro"}>
        <Table
          caption={"Tonos oscuros del menú Tono"}
          head={["Tono", "Hex", "Aspecto"]}
          rows={[
            ["Gris modo oscuro (por defecto)", '#121212', "El gris de tema oscuro que usan muchas apps"],
            ["Negro noche / Negro pasa", '#1B1B1B / #242124', "Casi negro, suave"],
            ["Azabache / Ónix", '#343434 / #353839', "Gris neutro profundo"],
            ["Gris metal / Carbón", '#2A3439 / #36454F', "Gris oscuro con un toque azul frío"],
            ["Gris pizarra oscuro", '#2F4F4F', "Gris verdoso oscuro"],
          ]}
        />
      </Section>
      <Section wide id="uses-heading" title={"Fondo oscuro para edición, historias y miniaturas"}>
        <ul className={ul}>
          <li>{"Edición de fotos: un fondo oscuro detrás de un recorte de producto o retrato facilita juzgar colores y bordes."}</li>
          <li>{"Historia de Instagram o fondo de móvil: descarga el tamaño Teléfono (1080 × 2400)."}</li>
          <li>{"Miniaturas, banners y presentaciones: descarga 1080p o 4K y añade texto claro y grueso encima."}</li>
        </ul>
      </Section>
    </div>
  )
}
