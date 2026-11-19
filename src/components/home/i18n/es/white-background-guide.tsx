import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * White Background (es), translated from the English WhiteBackgroundGuide: same sections, ids, tables and links.
 * Target keyword: fondo blanco. Button and menu names match the es interface.
 */
export function WhiteBackgroundGuideEs() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fondo blanco: muéstralo en pantalla completa o descárgalo"}>
        <p className={p}>{"Esta página te da un fondo blanco liso de dos formas: en vivo en tu pantalla o como archivo de imagen. Las dos son #FFFFFF puro, sin nada encima."}</p>
        <Table
          caption={"Cómo usar esta página"}
          head={["Quieres", "Haz esto"]}
          rows={[["Llenar la pantalla de blanco", "Pulsa Pantalla completa, toca dos veces la vista previa o pulsa F"], ["Elegir un tono de blanco", "Elige uno en el menú Tono, como Marfil o Crema (Blanco puro viene por defecto)"], ["Salir de pantalla completa", "Pulsa Esc o la X de la esquina"], ["Guardarlo como imagen", "Pulsa Descargar PNG y elige un tamaño"], ["Usar blanco en una web o app", "Pulsa Copiar CSS para copiar background: #FFFFFF;"]]}
        />
        <p className={p}>{"Sin instalar nada y sin registrarte. Guarda la página en favoritos y tendrás un fondo blanco a un toque en cualquier móvil, tablet, portátil o navegador de TV."}</p>
      </Section>

      <Section wide id="screen-heading" title={"Fondo blanco o pantalla blanca: ¿cuál necesitas?"}>
        <p className={p}>{"Las dos muestran el mismo blanco puro. La diferencia está en los controles:"}</p>
        <ul className={ul}>
          <li>
            <strong className="text-foreground">{"Esta página:"}</strong> {"vista en pantalla completa más descarga en PNG y código CSS, para imágenes, fondos de pantalla y diseños."}
          </li>
          <li>
            <strong className="text-foreground"><Link href="/" className={link}>{"Pantalla blanca"}</Link>:</strong> {"una pantalla blanca con brillo, calidez y opción para mantener la pantalla encendida, para iluminar, calcar y revisar pantallas."}
          </li>
        </ul>
        <p className={p}>{"¿Quieres mostrar una imagen blanca, no guardarla? Usa la pantalla blanca, que mantiene tu pantalla encendida."}</p>
      </Section>

      <Section wide id="pure-heading" title={"Fondo blanco completo: #FFFFFF puro y brillante"}>
        <p className={p}>{"Un fondo blanco completo cubre cada píxel de borde a borde, sin barras del navegador al pasar a pantalla completa. El color es blanco puro, el valor más brillante que puede mostrar una pantalla:"}</p>
        <Table
          caption={"Códigos de color del blanco puro"}
          head={["Formato", "Valor"]}
          rows={[
            ['HEX', '#FFFFFF'],
            ['RGB', 'rgb(255, 255, 255)'],
            ['HSL', 'hsl(0, 0%, 100%)'],
          ]}
        />
        <p className={p}>{"Para que un fondo blanco puro se vea lo más brillante posible:"}</p>
        <ul className={ul}>
          <li>{"Sube el brillo de la pantalla al máximo."}</li>
          <li>{"Desactiva el modo nocturno o los filtros de luz azul, que tiñen el blanco de amarillo."}</li>
          <li>{"Pasa a pantalla completa para que ningún menú ni pestaña corte el fondo blanco."}</li>
        </ul>
      </Section>

      <Section wide id="images-heading" title={"Imágenes de fondo blanco: HD, 4K y tamaño móvil"}>
        <p className={p}>{"Cada descarga es un PNG sin pérdida, así que la imagen de fondo blanco no tiene ruido de compresión ni bordes grisáceos."}</p>
        <Table
          caption={"Tamaños de imagen"}
          head={["Tamaño", "Píxeles", "Ideal para"]}
          rows={[["1080p HD", "1920 × 1080", "Presentaciones, vídeos y la mayoría de monitores"], ["2K", "2560 × 1440", "Portátiles y monitores gaming"], ["4K", "3840 × 2160", "Televisores y monitores 4K y edición de vídeo"], ["Teléfono", "1080 × 2400", "Un fondo de pantalla blanco para la pantalla de bloqueo o de inicio"], ["Tamaño personalizado", "Hasta 8192 × 8192", "Publicaciones cuadradas, historias o cualquier tamaño exacto"]]}
        />
      </Section>
    </div>
  )
}
