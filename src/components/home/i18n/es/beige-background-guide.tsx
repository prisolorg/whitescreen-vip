import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Beige Background (es), translated from the English BeigeBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function BeigeBackgroundGuideEs() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fondo beis: muéstralo en pantalla completa o descárgalo"}>
        <Table
          caption={"Cómo usar esta página"}
          head={["Quieres", "Haz esto"]}
          rows={[
            ["Llenar la pantalla de beis", "Pulsa Pantalla completa, toca dos veces la vista previa o pulsa F (Esc para salir)"],
            ["Elegir un tono de beis", "Elige uno en el menú Tono, como Crema, Champán o Canela"],
            ["Guardarlo como imagen", "Pulsa Descargar PNG: 1080p, 2K, 4K, Teléfono (1080 × 2400) o un tamaño personalizado"],
            ["Poner beis el fondo de una web", "Pulsa Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"La vista previa, la descarga y el CSS siguen el tono que elijas. Cada fondo beis es un solo color plano, guardado como PNG gratis, sin pérdida y sin marca de agua. Su tono cálido, como de papel, resulta más suave que el blanco puro, por eso un fondo beis es una base tranquila para leer, para fondos de pantalla y diseños."}</p>
      </Section>
      <Section wide id="shades-heading" title={"Colores de fondo beis: claro, crema y canela"}>
        <Table
          caption={"Tonos de beis del menú Tono"}
          head={["Tono", "Hex", "Aspecto"]}
          rows={[
            ["Beis (por defecto)", "#EADBC8", "Arena cálida, como el papel"],
            ["Beis clásico", "#F5F5DC", "Muy claro, algo verdoso"],
            ["Champán / Almendra", "#F7E7CE / #EFDECD", "Beis claro, suave y cálido"],
            ["Crema", "#FFFDD0", "Pálido y mantecoso"],
            ["Canela", '#D2B48C', "Más profundo, marrón claro"],
            ["Caqui / Arena", '#C3B091 / #C2B280', "Terroso y apagado"],
          ]}
        />
        <p className={p}>
          {"Cada fondo de color beis de aquí es un tono plano. Para un fondo beis claro, elige Champán o Crema. Para un fondo beis estético, Almendra y Canela combinan bien con texto marrón oscuro y dibujos de líneas simples; para una mezcla suave de colores, mira el"}{' '}
          <Link href="/backgrounds/aesthetic-background" className={link}>{"Fondo estético"}</Link>{"."}</p>
      </Section>
      <Section wide id="plain-heading" title={"Usos del fondo beis liso"}>
        <ul className={ul}>
          <li>{"Leer y escribir: un fondo beis liso detrás de un documento puede resultar más suave que el blanco brillante."}</li>
          <li>{"Texto encima: el negro, el gris carbón y el marrón oscuro se leen bien; el texto blanco cuesta verlo."}</li>
          <li>{"Base de diseño: el beis sólido va bien en invitaciones, menús, frases y fondos de pantalla minimalistas."}</li>
        </ul>
        <p className={p}>
          {"¿Necesitas un neutro más nítido? Usa el "}<Link href="/backgrounds/white-background" className={link}>{"Fondo blanco"}</Link>{", o la"}{' '}
          <Link href="/" className={link}>{"Pantalla blanca"}</Link> {"para una luz blanca intensa."}</p>
      </Section>
    </div>
  )
}
