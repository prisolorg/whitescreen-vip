import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Green Screen Background (es), translated from the English GreenScreenBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GreenScreenBackgroundGuideEs() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fondo de pantalla verde: muéstralo o descárgalo"}>
        <Table
          caption={"Cómo usar esta página"}
          head={["Quieres", "Haz esto"]}
          rows={[
            ["Convertir una pantalla en pantalla verde", "Pulsa Pantalla completa, toca dos veces la vista previa o pulsa F (Esc para salir)"],
            ["Elegir el verde", "Elige Verde digital (#00FF00) o Verde croma (#00B140) en el menú Tono"],
            ["Una imagen verde para editar vídeo", "Pulsa Descargar PNG: 1080p, 2K, 4K, Teléfono (1080 × 2400) o un tamaño personalizado"],
            ["Una web o superposición verde", "Pulsa Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"Un fondo de pantalla verde, también llamado fondo de croma o chroma key, es un verde uniforme que el software de vídeo puede detectar y reemplazar. Verde digital es el más brillante y funciona mejor en pantallas y en edición; Verde croma es el verde más oscuro que se usa en telas y pintura de estudio. La descarga es un PNG gratis y sin pérdida del verde exacto, sin marca de agua."}</p>
      </Section>
      <Section wide id="backgrounds-heading" title={"Fondos para pantalla verde que poner detrás de ti"}>
        <p className={p}>
          {"Una vez eliminado el fondo de pantalla verde, necesitas una imagen que aparezca en su lugar. Cada imagen de la"}{' '}
          <Link href="/backgrounds" className={link}>{"Biblioteca de fondos"}</Link> {"se descarga gratis como PNG que puedes poner detrás de ti:"}</p>
        <ul className={ul}>
          <li>
            {"Fondo de oficina para pantalla verde: el "}<Link href="/backgrounds/virtual-office" className={link}>{"Fondo de oficina para Zoom"}</Link>{", en pizarra, madera cálida o azul marino."}</li>
          <li>
            {"Fondos llamativos para pantalla verde: el brillo del "}<Link href="/backgrounds/neon-background" className={link}>{"Fondo neón"}</Link> {"o un degradado vivo."}</li>
          <li>{"Sencillo y limpio: cualquier color liso, como blanco, beis o gris oscuro."}</li>
        </ul>
        <p className={p}>
          {"En tu app de vídeo o streaming, activa la opción de pantalla verde o chroma key, elige el verde y selecciona la imagen."}{' '}
          <Link href="/glossary/chroma-key" className={link}>{"Chroma key"}</Link> {"explica cómo funciona el recorte."}</p>
      </Section>
      <Section wide id="backdrop-heading" title={"Usa un televisor o monitor como fondo de pantalla verde"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Coloca un televisor, monitor o tablet detrás de un producto pequeño o detrás de tu cabeza y hombros."}</li>
          <li>{"Abre esta página en él y muestra el fondo de pantalla verde a pantalla completa en Verde digital."}</li>
          <li>{"Ilumina el sujeto desde delante y sepáralo un poco de la pantalla para que la luz verde no se refleje en él."}</li>
          <li>{"Evita ropa o accesorios verdes; si no puedes, usa la "}<Link href="/blue-screen" className={link}>{"Pantalla Azul"}</Link> {"en su lugar."}</li>
        </ol>
        <p className={p}>
          {"Un fondo verde del tamaño de una pantalla sirve para primeros planos, fotos de producto y el encuadre de la webcam; para un plano de cuerpo entero sigues necesitando una tela o una pared grandes."}</p>
      </Section>
    </div>
  )
}
