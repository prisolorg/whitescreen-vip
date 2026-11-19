import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Neon Background (es), translated from the English NeonBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function NeonBackgroundGuideEs() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fondo neón: muéstralo en pantalla completa o descárgalo"}>
        <Table
          caption={"Cómo usar esta página"}
          head={["Quieres", "Haz esto"]}
          rows={[
            ["Llenar la pantalla de brillo neón", "Pulsa Pantalla completa, toca dos veces la vista previa o pulsa F (Esc para salir)"],
            ["Elegir colores neón", "Elige una pareja en el menú Estilo, como Azul y morado o Lima y magenta"],
            ["Guardarlo como imagen", "Pulsa Descargar PNG: 1080p, 2K, 4K, Teléfono (1080 × 2400) o un tamaño personalizado"],
            ["Poner neón el fondo de una web", "Pulsa Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"Cada fondo neón son dos nubes de color brillantes sobre una base casi negra, como tubos de neón iluminando una habitación oscura. La vista previa, la descarga y el CSS siguen el estilo que elijas. Cada fondo neón es un PNG gratis y sin pérdida, sin marca de agua. Pon el texto y los iconos sobre las zonas más oscuras, donde se leen mejor."}</p>
      </Section>
      <Section wide id="light-heading" title={"Fondo neón como luz para habitaciones, streams e historias"}>
        <ul className={ul}>
          <li>{"Muestra el fondo neón en pantalla completa en un televisor o monitor en una habitación oscura como luz neón detrás de un escritorio, un stream o una fiesta."}</li>
          <li>{"Para una historia de Instagram o un fondo del móvil, descarga el tamaño Teléfono (1080 × 2400); se ve nítido en pantallas HD de móvil."}</li>
          <li>
            {"¿Prefieres un brillo redondo en la cara? El "}<Link href="/ring-light" className={link}>{"Aro de luz"}</Link> {"convierte tu pantalla en un aro de luz blanco, rosa, azul o morado."}</li>
        </ul>
      </Section>
      <Section wide id="colors-heading" title={"Colores del fondo neón"}>
        <Table
          caption={"Estilos neón del menú Estilo"}
          head={["Estilo", "Colores de brillo", "Ambiente"]}
          rows={[
            ["Cian y rosa (por defecto)", "Cian eléctrico, rosa intenso", "Clásico retrofuturista"],
            ["Azul y morado", "Azul vivo, violeta", "Ciudad nocturna fría"],
            ["Lima y magenta", "Verde ácido, magenta", "Llamativo y divertido"],
            ["Naranja y azul", "Naranja, azul cielo", "Brillo cálido de atardecer"],
            ["Rojo y aguamarina", "Rojo, aguamarina", "Intenso y dramático"],
          ]}
        />
        <p className={p}>
          {"Los cinco fondos neón comparten la misma base casi negra. Para un solo color tranquilo en vez de un fondo neón colorido, prueba el"}{' '}
          <Link href="/backgrounds/purple-background" className={link}>{"Fondo morado"}</Link> {"o el"}{' '}
          <Link href="/backgrounds/black-background" className={link}>{"Fondo negro"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
