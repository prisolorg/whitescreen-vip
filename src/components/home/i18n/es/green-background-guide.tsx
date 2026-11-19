import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Green Background (es), translated from the English GreenBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GreenBackgroundGuideEs() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fondo verde: muéstralo en pantalla completa o descárgalo"}>
        <Table
          caption={"Cómo usar esta página"}
          head={["Quieres", "Haz esto"]}
          rows={[
            ["Llenar la pantalla de verde", "Pulsa Pantalla completa, toca dos veces la vista previa o pulsa F (Esc para salir)"],
            ["Elegir un tono de verde", "Elige uno en el menú Tono, como Esmeralda, Verde claro o Verde oscuro"],
            ["Guardarlo como imagen", "Pulsa Descargar PNG y elige un tamaño"],
            ["Poner verde el fondo de una web", "Pulsa Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"La vista previa, la descarga y el CSS usan el tono que elijas. Cada PNG es un fondo verde liso de un solo color, sin marca de agua y sin registro. Es un verde decorativo y tranquilo; para eliminar un fondo de vídeo, usa en su lugar el"}{' '}
          <Link href="/backgrounds/green-screen-background" className={link}>{"Fondo de pantalla verde"}</Link> {"."}</p>
      </Section>
      <Section wide id="images-heading" title={"Fondo verde HD: descarga un PNG de alta resolución"}>
        <p className={p}>{"Descarga gratis una imagen de fondo verde HD en cualquiera de estos tamaños:"}</p>
        <ul className={ul}>
          <li>{"1080p HD (1920 × 1080) y 2K (2560 × 1440) para presentaciones, vídeos y edición de fotos."}</li>
          <li>{"4K (3840 × 2160) cuando necesites un fondo verde de alta resolución para impresiones o televisores."}</li>
          <li>{"Teléfono (1080 × 2400) para un fondo de pantalla verde o un fondo de historia."}</li>
          <li>{"Un tamaño personalizado de hasta 8192 × 8192 para banners, lonas y miniaturas."}</li>
        </ul>
        <p className={p}>{"Cada archivo es un PNG sin pérdida, así que el verde se mantiene limpio y uniforme cuando editas encima."}</p>
      </Section>
      <Section wide id="design-heading" title={"Ideas de diseño con fondo verde: looks llamativos y elegantes"}>
        <ul className={ul}>
          <li>{"Elegante: elige Verde cazador o Verde oscuro y añade texto blanco o dorado para invitaciones y diplomas."}</li>
          <li>{"Fresco y natural: elige Esmeralda o Verde hierba para carteles ecológicos, de salud o de jardín."}</li>
          <li>
            {"Fondo verde con degradado: elige el estilo Bosque en el"}{' '}
            <Link href="/backgrounds/gradient-background" className={link}>{"Fondo degradado"}</Link>{", que funde un verde azulado oscuro con un verde suave."}</li>
          <li>
            {"Verde mezclado con otros colores suaves: el estilo Mezcla menta del"}{' '}
            <Link href="/backgrounds/pastel-background" className={link}>{"Fondo pastel"}</Link> {"mezcla menta, lavanda y melocotón."}</li>
        </ul>
      </Section>
      <Section wide id="shades-heading" title={"Fondo verde claro y otros tonos de fondo verde"}>
        <Table
          caption={"Tonos de verde del menú Tono"}
          head={["Tono", "Hex", "Aspecto"]}
          rows={[
            ["Verde (por defecto)", '#16A34A', "Verde hoja fresco"],
            ["Verde claro", "#90EE90", "Fondo verde claro y suave"],
            ["Pistacho", '#93C572', "Verde pistacho apagado"],
            ["Verde lima / Verde hierba", "#32CD32 / #4CBB17", "Vivo y alegre"],
            ["Esmeralda / Menta", "#50C878 / #3EB489", "Verde fresco, algo azulado"],
            ["Verde bosque / Verde cazador / Verde oscuro", '#228B22 / #355E3B / #006400', "Profundo y tranquilo"],
            ["Oliva", '#808000', "Verde amarillento terroso"],
          ]}
        />
        <p className={p}>
          {"Para un fondo verde claro, elige Verde claro; para un fondo verde pistacho, elige Pistacho. Usa texto oscuro en ambos. Para un look más oscuro, elige Verde oscuro o Verde cazador y usa texto blanco."}</p>
      </Section>
      <Section wide id="white-heading" title={"Fondo verde con blanco: looks en verde y blanco"}>
        <p className={p}>
          {"Esta página crea un solo verde liso. Para un fondo verde y blanco, descarga un PNG verde y añade texto blanco, un borde blanco o formas blancas en tu editor, o pulsa Copiar CSS y pon texto blanco en tu web. Para un look casi blanco con un toque de verde, elige Verde claro, o parte del"}{' '}
          <Link href="/backgrounds/white-background" className={link}>{"Fondo blanco"}</Link> {"y añade verde encima."}</p>
      </Section>
    </div>
  )
}
