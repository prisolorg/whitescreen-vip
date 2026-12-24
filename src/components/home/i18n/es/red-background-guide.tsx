import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Red Background (es), translated from the English RedBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function RedBackgroundGuideEs() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fondo rojo: muéstralo en pantalla completa o descárgalo"}>
        <Table
          caption={"Cómo usar esta página"}
          head={["Quieres", "Haz esto"]}
          rows={[
            ["Llenar la pantalla de rojo", "Pulsa Pantalla completa, toca dos veces la vista previa o pulsa F"],
            ["Elegir un tono de rojo", "Elige uno en el menú Tono, como Carmesí, Escarlata o Burdeos"],
            ["Guardarlo como imagen", "Pulsa Descargar PNG y elige un tamaño"],
            ["Poner rojo el fondo de una web", "Pulsa Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"La vista previa, la descarga y el CSS usan el tono que elijas. Cada PNG de fondo rojo es de color sólido, sin marca de agua y sin registro."}</p>
      </Section>
      <Section wide id="images-heading" title={"Imágenes de fondo rojo: HD, 4K y tamaño móvil"}>
        <p className={p}>{"Guarda fondos rojos en cualquiera de estos tamaños:"}</p>
        <ul className={ul}>
          <li>{"1080p (1920 × 1080) y 2K (2560 × 1440) para presentaciones, vídeos y la mayoría de monitores."}</li>
          <li>{"4K (3840 × 2160) para televisores y edición de vídeo."}</li>
          <li>{"Teléfono (1080 × 2400) como fondo de la pantalla de bloqueo o de inicio."}</li>
          <li>{"Un tamaño personalizado de hasta 8192 × 8192 para publicaciones, banners o un fondo de fotos."}</li>
        </ul>
      </Section>
      <Section wide id="cool-heading" title={"Fondo rojo bonito: tonos del escarlata al burdeos"}>
        <Table
          caption={"Tonos de rojo del menú Tono"}
          head={["Tono", "Hex", "Aspecto"]}
          rows={[
            ["Rojo (por defecto)", "#DC2626", "Intenso y limpio"],
            ["Rojo puro", "#FF0000", "El rojo más brillante que muestra una pantalla"],
            ["Escarlata", "#FF2400", "Vivo, algo anaranjado"],
            ["Carmesí", "#DC143C", "Profundo, algo rosado"],
            ["Burdeos", '#800020', "Oscuro e intenso"],
          ]}
        />
        <p className={p}>
          {"¿Quieres un fondo rojo que se funda con naranja y dorado? Elige el estilo Fuego en el"}{' '}
          <Link href="/backgrounds/gradient-background" className={link}>{"Fondo degradado"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
