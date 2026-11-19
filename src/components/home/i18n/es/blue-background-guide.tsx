import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Blue Background (es), translated from the English BlueBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function BlueBackgroundGuideEs() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fondo azul: muéstralo en pantalla completa o descárgalo"}>
        <Table
          caption={"Cómo usar esta página"}
          head={["Quieres", "Haz esto"]}
          rows={[
            ["Llenar la pantalla de azul", "Pulsa Pantalla completa, toca dos veces la vista previa o pulsa F"],
            ["Elegir un tono de azul", "Elige uno en el menú Tono, como Azul marino, Azul real o Azul cielo"],
            ["Guardarlo como imagen", "Pulsa Descargar PNG y elige un tamaño"],
            ["Poner azul el fondo de una web", "Pulsa Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"La vista previa, la descarga y el CSS usan el tono que elijas. Cada PNG es un fondo azul liso de un solo color, sin marca de agua y sin registro."}</p>
      </Section>
      <Section wide id="images-heading" title={"Imágenes de fondo azul: HD, 4K y tamaño móvil"}>
        <p className={p}>{"Guarda una imagen de fondo azul en cualquiera de estos tamaños:"}</p>
        <ul className={ul}>
          <li>{"1080p HD (1920 × 1080) y 2K (2560 × 1440) para presentaciones, vídeos y la mayoría de monitores."}</li>
          <li>{"4K (3840 × 2160) para televisores, edición de vídeo e impresiones de alta resolución."}</li>
          <li>{"Teléfono (1080 × 2400) para un fondo azul en la pantalla de bloqueo o de inicio."}</li>
          <li>{"Un tamaño personalizado de hasta 8192 × 8192 para publicaciones, banners o un fondo en edición de fotos."}</li>
        </ul>
      </Section>
      <Section wide id="design-heading" title={"Diseños de fondo azul: tonos y degradados"}>
        <Table
          caption={"Tonos de azul del menú Tono"}
          head={["Tono", "Hex", "Aspecto"]}
          rows={[
            ["Azul (por defecto)", "#0066FF", "Vivo y limpio"],
            ["Azul puro", "#0000FF", "El azul más saturado que muestra una pantalla"],
            ["Azul real", '#4169E1', "Intenso y amable"],
            ["Azul marino", '#000080', "Oscuro y profesional"],
            ["Azul cielo", "#87CEEB", "Claro y tranquilo"],
          ]}
        />
        <p className={p}>
          {"¿Quieres fondos azules con más de un color? Elige el estilo Océano o Noche en el"}{' '}
          <Link href="/backgrounds/gradient-background" className={link}>{"Fondo degradado"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
