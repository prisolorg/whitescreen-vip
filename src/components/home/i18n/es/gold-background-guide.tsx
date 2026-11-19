import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Gold Background (es), translated from the English GoldBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GoldBackgroundGuideEs() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fondo dorado: muéstralo en pantalla completa o descárgalo"}>
        <Table
          caption={"Cómo usar esta página"}
          head={["Quieres", "Haz esto"]}
          rows={[
            ["Llenar la pantalla de dorado", "Pulsa Pantalla completa, toca dos veces la vista previa o pulsa F (Esc para salir)"],
            ["Elegir un tipo de oro", "Elige uno en el menú Estilo, como Oro brillante, Oro rosa u Oro blanco"],
            ["Guardarlo como imagen", "Pulsa Descargar PNG y elige un tamaño"],
            ["Poner dorado el fondo de una web", "Pulsa Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"Un fondo dorado plano parece mostaza, así que cada fondo dorado de aquí es un degradado diagonal de la sombra a un brillo intenso y de vuelta. Ese cambio de luz es lo que lo hace parecer metal. La vista previa, la descarga y el CSS siguen el estilo que elijas, gratis y sin marca de agua."}</p>
      </Section>
      <Section wide id="golden-heading" title={"¿Fondo dorado o fondo de oro?"}>
        <p className={p}>
          {"Es lo mismo: «dorado» y «de oro» se refieren al color cálido y brillante del metal. Cada estilo de esta página sirve como fondo dorado para invitaciones, diplomas, presentaciones de celebración y pantallas de fiesta. El texto marrón oscuro o negro es el que mejor se lee encima."}</p>
      </Section>
      <Section wide id="hd-heading" title={"Fondo dorado en HD y PNG 4K"}>
        <p className={p}>
          {"Cada fondo dorado se descarga en 1080p HD, 2K, 4K, Teléfono (1080 × 2400) o un tamaño personalizado de hasta 8192 × 8192. El PNG es sin pérdida, así que un fondo dorado se mantiene suave al ampliarlo para un banner o una impresión."}</p>
      </Section>
      <Section wide id="styles-heading" title={"Estilos de fondo dorado: claro, oscuro y oro rosa"}>
        <Table
          caption={"Estilos de oro del menú Estilo"}
          head={["Estilo", "Aspecto", "Ideal para"]}
          rows={[
            ["Oro clásico (por defecto)", "Oro profundo con un brillo pálido", "La mayoría de diseños"],
            ["Oro brillante", "Oro amarillo, el más brillante", "Pantallas de fiesta y premios"],
            ["Oro champán", "Dorado claro y suave", "Bodas, tarjetas elegantes"],
            ["Oro antiguo", "Oro oscuro, bordes marrones", "Looks vintage y formales"],
            ["Oro rosa", "Oro con un toque rosado", "Belleza, moda, cumpleaños"],
            ["Oro blanco", "Oro pálido, casi plateado", "Diseños limpios y modernos"],
          ]}
        />
      </Section>
      <Section wide id="design-heading" title={"Ideas de diseño elegante con fondo dorado"}>
        <ul className={ul}>
          <li>{"Pon texto oscuro sobre Oro champán para una invitación o un diploma elegante."}</li>
          <li>{"Usa Oro antiguo detrás de un logo blanco; el blanco se lee bien en sus esquinas más oscuras."}</li>
          <li>
            {"Para un color plano y brillante en lugar de metal, prueba el "}<Link href="/backgrounds/yellow-background" className={link}>{"Fondo amarillo"}</Link>{' '}
            {"o el más suave "}<Link href="/backgrounds/beige-background" className={link}>{"Fondo beis"}</Link>{"."}</li>
        </ul>
      </Section>
    </div>
  )
}
