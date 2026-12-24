import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Orange Background (es), translated from the English OrangeBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function OrangeBackgroundGuideEs() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fondo naranja: muéstralo en pantalla completa o descárgalo"}>
        <Table
          caption={"Cómo usar esta página"}
          head={["Quieres", "Haz esto"]}
          rows={[
            ["Llenar la pantalla de naranja", "Pulsa Pantalla completa, toca dos veces la vista previa o pulsa F"],
            ["Elegir un tono de naranja", "Elige uno en el menú Tono, como Mandarina o Naranja tostado"],
            ["Guardarlo como imagen", "Pulsa Descargar PNG y elige un tamaño"],
            ["Usar naranja en una web o app", "Pulsa Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"La vista previa, la descarga y el CSS usan el tono que elijas. Cada PNG de fondo naranja es de color sólido, sin marca de agua y sin registro."}</p>
      </Section>
      <Section wide id="images-heading" title={"Imágenes de fondo naranja: HD, 4K y tamaño móvil"}>
        <p className={p}>{"Guarda fondos naranjas en cualquiera de estos tamaños:"}</p>
        <ul className={ul}>
          <li>{"1080p (1920 × 1080) y 2K (2560 × 1440) para presentaciones, vídeos y la mayoría de monitores."}</li>
          <li>{"4K (3840 × 2160) para televisores y edición de vídeo."}</li>
          <li>{"Teléfono (1080 × 2400) como fondo de la pantalla de bloqueo o de inicio."}</li>
          <li>{"Un tamaño personalizado de hasta 8192 × 8192 para publicaciones, historias o banners."}</li>
        </ul>
      </Section>
      <Section wide id="cool-heading" title={"Fondo naranja bonito: tonos del melocotón al naranja tostado"}>
        <Table
          caption={"Tonos de naranja del menú Tono"}
          head={["Tono", "Hex", "Aspecto"]}
          rows={[
            ["Naranja (por defecto)", "#FF7A00", "Vivo y llamativo"],
            ["Mandarina", '#F28500', "Cálido, algo dorado"],
            ["Coral", "#FF7F50", "Suave y rosado"],
            ["Naranja tostado", "#CC5500", "Profundo y terroso"],
            ["Melocotón", "#FFE5B4", "Pálido y tranquilo"],
          ]}
        />
        <p className={p}>
          {"¿Quieres un fondo naranja que se funda con rojo y dorado? Elige el estilo Fuego en el"}{' '}
          <Link href="/backgrounds/gradient-background" className={link}>{"Fondo degradado"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
