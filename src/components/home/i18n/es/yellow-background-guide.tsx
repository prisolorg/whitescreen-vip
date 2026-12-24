import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Yellow Background (es), translated from the English YellowBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function YellowBackgroundGuideEs() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fondo amarillo: muéstralo en pantalla completa o descárgalo"}>
        <Table
          caption={"Cómo usar esta página"}
          head={["Quieres", "Haz esto"]}
          rows={[
            ["Llenar la pantalla de amarillo", "Pulsa Pantalla completa, toca dos veces la vista previa o pulsa F"],
            ["Elegir un tono de amarillo", "Elige uno en el menú Tono, como Limón, Oro o Amarillo claro"],
            ["Guardarlo como imagen", "Pulsa Descargar PNG y elige un tamaño"],
            ["Poner amarillo el fondo de una web", "Pulsa Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"La vista previa, la descarga y el CSS usan el tono que elijas. Cada PNG es un fondo amarillo liso de un solo color, sin marca de agua y sin registro."}</p>
      </Section>
      <Section wide id="images-heading" title={"Imágenes de fondo amarillo HD: 1080p, 4K y tamaño móvil"}>
        <p className={p}>{"Guarda fondos amarillos como PNG sin pérdida, con un color limpio y uniforme:"}</p>
        <ul className={ul}>
          <li>{"1080p HD (1920 × 1080) y 2K (2560 × 1440) para presentaciones, miniaturas y vídeos."}</li>
          <li>{"4K (3840 × 2160) para televisores y edición de vídeo."}</li>
          <li>{"Teléfono (1080 × 2400) como fondo de la pantalla de bloqueo o de inicio."}</li>
          <li>{"Un tamaño personalizado de hasta 8192 × 8192 para banners, publicaciones o un fondo de edición de fotos."}</li>
        </ul>
      </Section>
      <Section wide id="light-heading" title={"Fondo amarillo claro: tonos suaves y pálidos"}>
        <p className={p}>
          {"Para un fondo amarillo claro, abre el menú Tono y elige Amarillo claro (#FFFFE0), el más pálido, o Amarillo pastel (#FDFD96), un tono mantequilla suave. Los dos son lo bastante suaves para poner texto oscuro encima."}</p>
      </Section>
      <Section wide id="design-heading" title={"Diseño de fondo amarillo: dorado, brillante y combinado"}>
        <Table
          caption={"Tonos de amarillo del menú Tono"}
          head={["Tono", "Hex", "Aspecto"]}
          rows={[
            ["Amarillo (por defecto)", "#FACC15", "Cálido y soleado"],
            ["Amarillo puro", "#FFFF00", "El amarillo más brillante que muestra una pantalla"],
            ["Limón", "#FFF700", "Fresco y vivo"],
            ["Oro", "#FFD700", "Dorado e intenso"],
            ["Ámbar", "#FFBF00", "Más profundo, casi naranja"],
          ]}
        />
        <p className={p}>
          {"¿Quieres un fondo amarillo mezclado con blanco u otros colores suaves? Elige el estilo Limón y menta en el"}{' '}
          <Link href="/backgrounds/pastel-background" className={link}>{"Fondo pastel"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
