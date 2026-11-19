import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Pink Background (es), translated from the English PinkBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function PinkBackgroundGuideEs() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fondo rosa: muéstralo en pantalla completa o descárgalo"}>
        <Table
          caption={"Cómo usar esta página"}
          head={["Quieres", "Haz esto"]}
          rows={[
            ["Llenar la pantalla de rosa", "Pulsa Pantalla completa, toca dos veces la vista previa o pulsa F"],
            ["Elegir un tono de rosa", "Elige uno en el menú Tono, como Rosa intenso, Rosa bebé o Rosa pastel"],
            ["Guardarlo como imagen", "Pulsa Descargar PNG y elige un tamaño"],
            ["Poner rosa el fondo de una web", "Pulsa Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"La vista previa, la descarga y el CSS usan el tono que elijas. Cada PNG es un fondo rosa liso de un solo color, sin marca de agua y sin registro."}</p>
      </Section>
      <Section wide id="wallpaper-heading" title={"Fondo rosa de pantalla para móvil y ordenador"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Elige tu tono en el menú Tono."}</li>
          <li>{"Pulsa Descargar PNG y elige Teléfono (1080 × 2400), o 1080p o 4K para un ordenador."}</li>
          <li>{"Ponlo como fondo de pantalla rosa en los ajustes de pantalla o de fondo de tu dispositivo."}</li>
        </ol>
      </Section>
      <Section wide id="shades-heading" title={"Tonos de fondo rosa: intenso, bebé y claro"}>
        <Table
          caption={"Tonos de rosa del menú Tono"}
          head={["Tono", "Hex", "Aspecto"]}
          rows={[
            ["Rosa (por defecto)", '#F472B6', "Vivo y amable"],
            ["Rosa intenso", "#FF69B4", "Llamativo y divertido"],
            ["Rosa profundo", "#FF1493", "Vivo, casi magenta"],
            ["Rosa bebé", '#F4C2C2', "Suave y delicado"],
            ["Rosa pastel", "#FFD1DC", "Pálido y tranquilo"],
          ]}
        />
        <p className={p}>
          {"Para una página aún más pálida, el "}<Link href="/backgrounds/light-pink-background" className={link}>{"fondo rosa claro"}</Link>{' '}
          {"tiene su propia serie de tonos suaves."}</p>
      </Section>
      <Section wide id="aesthetic-heading" title={"Fondo rosa estético: looks tiernos y suaves"}>
        <ul className={ul}>
          <li>{"Para un fondo rosa estético y tierno de un solo color, elige Rosa bebé, Rosa pastel o Rubor."}</li>
          <li>
            {"Para un rosa que se funde con melocotón o lavanda, elige el estilo Algodón de azúcar o Sueño melocotón en el"}{' '}
            <Link href="/backgrounds/aesthetic-background" className={link}>{"Fondo estético"}</Link>{"."}</li>
        </ul>
      </Section>
      <Section wide id="images-heading" title={"Imágenes y diseños de fondo rosa en HD"}>
        <p className={p}>
          {"Todos los fondos rosas se descargan como PNG sin pérdida, nítidos a cualquier tamaño: 1080p HD, 2K, 4K, Teléfono o un tamaño personalizado de hasta 8192 × 8192 para historias, banners y presentaciones. Añade tu propio texto o formas encima en cualquier app de diseño."}</p>
      </Section>
    </div>
  )
}
