import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Black Background (es), translated from the English BlackBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function BlackBackgroundGuideEs() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fondo negro: muéstralo en pantalla completa o descárgalo"}>
        <Table
          caption={"Cómo usar esta página"}
          head={["Quieres", "Haz esto"]}
          rows={[
            ["Llenar la pantalla de negro", "Pulsa Pantalla completa, toca dos veces la vista previa o pulsa F"],
            ["Elegir un tono de negro", "Elige uno en el menú Tono (Negro puro viene por defecto)"],
            ["Salir de pantalla completa", "Pulsa Esc o la X de la esquina"],
            ["Guardarlo como imagen", "Pulsa Descargar PNG y elige 1080p, 2K, 4K, Teléfono o un tamaño personalizado"],
            ["Usar negro en una web o app", "Pulsa Copiar CSS para copiar background: #000000;"],
          ]}
        />
        <p className={p}>
          {"Cada descarga es un PNG sin pérdida de negro sólido, sin ruido ni marca de agua. Para mantener una pantalla negra encendida durante horas, usa la "}<Link href="/black-screen" className={link}>{"Pantalla Negra"}</Link>{", que puede evitar que tu pantalla entre en reposo."}</p>
        <p className={p}>{"Sin instalar nada y sin registrarte. Guarda la página en favoritos y tendrás un fondo negro a un toque en cualquier dispositivo."}</p>
      </Section>
      <Section wide id="pure-heading" title={"Fondo negro total: #000000 puro de borde a borde"}>
        <p className={p}>
          {"El color es negro puro, el valor más oscuro que puede mostrar una pantalla. En pantalla completa, un fondo negro puro cubre cada píxel sin barras ni pestañas."}</p>
        <Table
          caption={"Códigos de color del negro puro"}
          head={["Formato", "Valor"]}
          rows={[
            ["HEX", '#000000'],
            ["RGB", "rgb(0, 0, 0)"],
            ["HSL", "hsl(0, 0%, 0%)"],
          ]}
        />
        <p className={p}>{"Lo oscuro que se ve un fondo negro total depende de tu pantalla:"}</p>
        <ul className={ul}>
          <li><strong className="text-foreground">{"OLED y AMOLED:"}</strong> {"negro total, porque los píxeles se apagan."}</li>
          <li><strong className="text-foreground">{"LCD:"}</strong> {"gris muy oscuro en una habitación a oscuras, porque la retroiluminación sigue encendida."}</li>
        </ul>
      </Section>
      <Section wide id="light-heading" title={"Fondo negro suave: un casi negro más amable"}>
        <p className={p}>
          {"¿Quieres un fondo negro que canse menos la vista? Abre el menú Tono y elige un casi negro como Negro noche (#1B1B1B) o Carbón (#36454F). La vista previa, la descarga y el CSS usan el tono que elijas. Para más tonos oscuros y suaves, mira el"}{' '}
          <Link href="/backgrounds/dark-background" className={link}>{"Fondo oscuro"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
