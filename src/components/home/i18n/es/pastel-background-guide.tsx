import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Pastel Background (es), translated from the English PastelBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function PastelBackgroundGuideEs() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fondo pastel: muéstralo en pantalla completa o descárgalo"}>
        <Table
          caption={"Cómo usar esta página"}
          head={["Quieres", "Haz esto"]}
          rows={[
            ["Llenar la pantalla de pastel", "Pulsa Pantalla completa, toca dos veces la vista previa o pulsa F (Esc para salir)"],
            ["Elegir una mezcla pastel", "Elige una en el menú Estilo, como Mezcla azul bebé o Cielo rosa"],
            ["Guardarlo como imagen", "Pulsa Descargar PNG: 1080p, 2K, 4K, Teléfono (1080 × 2400) o un tamaño personalizado"],
            ["Poner pastel el fondo de una web", "Pulsa Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"Cada fondo pastel es una mezcla diagonal suave de tres colores pálidos. La vista previa, la descarga y el CSS siguen el estilo que elijas, y cada PNG es gratis, sin pérdida y sin marca de agua. El texto gris oscuro o azul marino se lee bien encima, por eso un fondo pastel es fácil de usar en agendas, invitaciones, presentaciones y fondos de pantalla."}</p>
      </Section>
      <Section wide id="colors-heading" title={"Colores y mezclas de fondo pastel"}>
        <Table
          caption={"Estilos pastel del menú Estilo"}
          head={["Estilo", "Colores pastel", "Sensación"]}
          rows={[
            ["Mezcla menta (por defecto)", "Menta, lavanda, melocotón", "Fresco y equilibrado"],
            ["Mezcla azul bebé", "Azul bebé, lila, rubor", "Tranquilo y ligero"],
            ["Limón y menta", "Limón, menta, azul pálido", "Luminoso y soleado"],
            ["Melocotón y lila", "Melocotón, lila, verde mar", "Cálido y delicado"],
            ["Cielo rosa", "Rosa pastel, crema, azul empolvado", "Dulce y suave"],
          ]}
        />
        <p className={p}>
          {"Los colores pastel son tonos mezclados con mucho blanco: luminosos, pero poco saturados. Cada fondo pastel de aquí mezcla tres de ellos en un solo fondo de color pastel. Para un fondo pastel colorido con más rosa, prueba el estilo Algodón de azúcar o Sueño melocotón en el"}{' '}
          <Link href="/backgrounds/aesthetic-background" className={link}>{"Fondo estético"}</Link>{"."}</p>
      </Section>
      <Section wide id="plain-heading" title={"Fondo pastel liso de un solo color"}>
        <p className={p}>{"¿Quieres un fondo pastel liso sin mezcla? Estos tonos sueltos están en las páginas de colores sólidos:"}</p>
        <ul className={ul}>
          <li>
            {"Rosa pastel o Rosa bebé en el "}<Link href="/backgrounds/pink-background" className={link}>{"Fondo rosa"}</Link>
          </li>
          <li>
            {"Amarillo pastel o Amarillo claro en el "}<Link href="/backgrounds/yellow-background" className={link}>{"Fondo amarillo"}</Link>
          </li>
          <li>
            {"Lavanda o Lila en el "}<Link href="/backgrounds/purple-background" className={link}>{"Fondo morado"}</Link>
          </li>
          <li>
            {"Azul bebé o Azul cielo en el "}<Link href="/backgrounds/blue-background" className={link}>{"Fondo azul"}</Link>
          </li>
        </ul>
      </Section>
    </div>
  )
}
