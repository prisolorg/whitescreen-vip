import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Aesthetic Background (es), translated from the English AestheticBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function AestheticBackgroundGuideEs() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fondo estético: muéstralo en pantalla completa o descárgalo"}>
        <Table
          caption={"Cómo usar esta página"}
          head={["Quieres", "Haz esto"]}
          rows={[
            ["Llenar la pantalla con él", "Pulsa Pantalla completa, toca dos veces la vista previa o pulsa F (Esc para salir)"],
            ["Elegir un ambiente de color", "Elige uno en el menú Estilo, como Bruma lavanda o Calma salvia"],
            ["Guardarlo como imagen", "Pulsa Descargar PNG: 1080p, 2K, 4K, Teléfono (1080 × 2400) o un tamaño personalizado"],
            ["Usarlo en una web", "Pulsa Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"Un fondo estético es una imagen suave y tranquila, con colores delicados y sin detalles recargados, para que destaque lo que pongas encima. Cada uno de aquí es una mezcla diagonal suave de tres colores claros. La vista previa, la descarga y el CSS siguen el estilo que elijas, y cada fondo estético es un PNG gratis y sin pérdida, sin marca de agua."}</p>
      </Section>
      <Section wide id="design-heading" title={"Ideas de diseño con fondo estético"}>
        <Table
          caption={"Estilos del menú Estilo"}
          head={["Estilo", "Colores", "Ideal para"]}
          rows={[
            ["Sueño melocotón (por defecto)", "Melocotón, rosa, azul pervinca", "Fondos de móvil, historias"],
            ["Bruma lavanda", "Lavanda, lila, azul cielo", "Diseños soñadores y tranquilos"],
            ["Algodón de azúcar", "Rosa, rubor, azul bebé", "Publicaciones tiernas y divertidas"],
            ["Atardecer rosado", "Melocotón, orquídea pálida, rosa", "Looks cálidos y románticos"],
            ["Calma salvia", "Salvia, verde suave, menta", "Diseños minimalistas y naturales"],
            ["Rosa vintage", "Rosa empolvado, rubor, topo", "Moodboards retro y apagados"],
          ]}
        />
        <ul className={ul}>
          <li>{"Usa texto gris oscuro, azul marino o ciruela profundo sobre un fondo estético. El texto blanco cuesta leerlo sobre estos colores claros."}</li>
          <li>{"Deja espacio libre alrededor de tus palabras; la mezcla lisa es lo que hace que un diseño de fondo estético resulte bonito."}</li>
          <li>
            {"Para colores más pálidos, prueba el "}<Link href="/backgrounds/pastel-background" className={link}>{"Fondo pastel"}</Link>{"; para otros más intensos, el "}<Link href="/backgrounds/gradient-background" className={link}>{"Fondo degradado"}</Link>{"."}</li>
        </ul>
      </Section>
      <Section wide id="uses-heading" title={"Fondo estético para móvil, web o trabajos"}>
        <p className={p}>
          {"Para una pantalla de móvil en vertical, descarga el fondo estético en tamaño Teléfono. Para una web, Copiar CSS te da el degradado como código. Para la portada de un trabajo o una diapositiva, descarga 1080p o 4K y coloca el PNG detrás de tu texto."}</p>
      </Section>
    </div>
  )
}
