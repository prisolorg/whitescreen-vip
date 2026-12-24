import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Graph Paper (es), translated from the English GraphPaperGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GraphPaperGuideEs() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Papel cuadriculado: muestra la cuadrícula en pantalla completa o descárgala"}>
        <p className={p}>
          {"Papel cuadriculado gratis, también llamado papel milimetrado o papel de cuadros: líneas finas en cada cuadrito y una línea gruesa cada 5 cuadros, como en un cuaderno de matemáticas."}</p>
        <Table
          caption={"Cómo usar esta página"}
          head={["Quieres", "Haz esto"]}
          rows={[
            ["Llenar la pantalla con la cuadrícula", "Pulsa Pantalla completa, toca dos veces la vista previa o pulsa F"],
            ["Cambiar el color de la cuadrícula", "Elige Cuadrícula azul, verde, gris, rosa u oscura o Bloc amarillo en el menú Estilo"],
            ["Guardarla o imprimirla", "Pulsa Descargar PNG y elige un tamaño"],
            ["Usar la cuadrícula en una web", "Pulsa Copiar CSS"],
          ]}
        />
        <p className={p}>{"La vista previa, la descarga y el CSS usan el estilo que elijas. Sin registro y sin marca de agua."}</p>
      </Section>
      <Section wide id="print-heading" title={"Papel cuadriculado para imprimir: en Carta o A4"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Pulsa Descargar PNG e introduce un tamaño personalizado: 2550 × 3300 para Carta o 2480 × 3508 para A4."}</li>
          <li>{"Abre la imagen e imprímela con Ajustar a la página."}</li>
          <li>{"Elige Cuadrícula gris para una hoja neutra o Cuadrícula azul para el aspecto clásico de cuaderno."}</li>
        </ol>
        <p className={p}>
          {"No hay descarga en PDF del papel cuadriculado. Para obtener un PDF, elige Guardar como PDF en el cuadro de impresión en lugar de una impresora."}</p>
      </Section>
      <Section wide id="online-heading" title={"Papel cuadriculado online: dibuja, calca o úsalo de fondo"}>
        <ul className={ul}>
          <li>
            <strong className="text-foreground">{"Dibujar y calcar:"}</strong> {"pasa a pantalla completa, sube el brillo y pon un papel fino sobre una tablet para calcar siguiendo la cuadrícula, o planifica pixel art y lettering."}</li>
          <li>
            <strong className="text-foreground">{"Imágenes y fondos:"}</strong> {"guarda una imagen de papel cuadriculado en 1080p o 4K para presentaciones y vídeos, o en tamaño Teléfono como fondo de pantalla."}</li>
        </ul>
      </Section>
      <Section wide id="size-heading" title={"Tamaño de los cuadros del papel cuadriculado: ¿cuánto miden?"}>
        <p className={p}>
          {"La cuadrícula se adapta a la imagen, así que siempre hay unos 54 cuadritos en el lado corto, con una línea gruesa cada 5. Impreso en Carta o A4, cada cuadrito mide unos 4 mm, un buen tamaño para los deberes de matemáticas."}</p>
        <p className={p}>
          {"Las líneas no tienen una medida fija, así que para papel cuadriculado exacto de 5 mm o 1 cm usa una plantilla con medidas precisas."}</p>
      </Section>
      <Section wide id="blank-heading" title={"Papel cuadriculado en blanco: una cuadrícula sin números"}>
        <p className={p}>
          {"La cuadrícula no tiene ejes, números ni etiquetas. Dibuja tus propios ejes para un gráfico de líneas, de barras o un plano cartesiano, o déjala vacía para notas. Para una hoja lisa sin líneas, usa el"}{' '}
          <Link href="/backgrounds/white-background" className={link}>{"Fondo blanco"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
