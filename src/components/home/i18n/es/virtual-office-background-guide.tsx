import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Office Background for Zoom (es), translated from the English VirtualOfficeBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function VirtualOfficeBackgroundGuideEs() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fondo de oficina para Zoom: descárgalo y añádelo"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Elige un color en el menú Estilo, como Pizarra, Madera cálida o Estudio marino."}</li>
          <li>{"Pulsa Descargar PNG y elige 1080p. Coincide con el formato 16:9 de la imagen de una webcam."}</li>
          <li>{"En tu app de vídeo, abre los ajustes de fondo, añade una imagen y selecciona el PNG."}</li>
        </ol>
        <p className={p}>
          {"Este fondo de oficina para Zoom es un decorado limpio de estudio, no la foto de una sala: un foco de luz suave detrás de tu cabeza que se oscurece hacia los bordes. Sin estanterías, plantas ni ventanas, el efecto de fondo virtual no tiene nada que recortar alrededor del pelo y los hombros, así que se ve ordenado en cualquier llamada."}</p>
      </Section>
      <Section wide id="virtual-heading" title={"Fondo de oficina virtual para Zoom, Teams y Meet"}>
        <p className={p}>
          {"El mismo PNG sirve como fondo de oficina virtual en cualquier app que te deje subir tu propia imagen, incluidas Teams y Google Meet. Para los bordes más limpios, siéntate delante de una pared lisa con luz en la cara; un"}{' '}
          <Link href="/backgrounds/green-screen-background" className={link}>{"Fondo de pantalla verde"}</Link> {"detrás de ti da el recorte más nítido de todos."}</p>
      </Section>
      <Section wide id="professional-heading" title={"Fondo de oficina profesional para reuniones de Zoom"}>
        <Table
          caption={"Estilos del menú Estilo"}
          head={["Estilo", "Aspecto", "Ideal para"]}
          rows={[
            ["Pizarra (por defecto)", "Gris carbón, centro suave", "Reuniones formales, entrevistas"],
            ["Gris suave", "Gris claro", "Llamadas luminosas y cercanas"],
            ["Madera cálida", "Marrón cálido, como una sala con paneles de madera", "Llamadas con clientes, oficina acogedora"],
            ["Estudio marino", "Azul profundo", "Reuniones corporativas y de finanzas"],
            ["Verde bosque", "Verde apagado", "Llamadas tranquilas de equipo"],
            ["Ciruela", "Morado apagado", "Trabajo creativo"],
          ]}
        />
        <ul className={ul}>
          <li>{"Para una entrevista de trabajo o un fondo formal, Pizarra o Estudio marino son los que se ven más serios."}</li>
          <li>{"Viste un color distinto del fondo para que el borde a tu alrededor siga nítido."}</li>
        </ul>
      </Section>
      <Section wide id="home-heading" title={"Fondo de oficina en casa para Zoom"}>
        <p className={p}>
          {"¿Trabajas desde casa? Este fondo de oficina para Zoom oculta la ropa tendida, la cocina y el pasillo detrás de ti. La luz es lo que más cambia lo real que parece: pon una lámpara o una ventana delante de ti, o usa la"}{' '}
          <Link href="/zoom-lighting" className={link}>{"Luz para Videollamadas"}</Link> {"en una segunda pantalla para iluminarte la cara."}</p>
      </Section>
      <Section wide id="free-heading" title={"Fondo de oficina HD gratis para Zoom"}>
        <p className={p}>
          {"Cada estilo se descarga gratis como PNG sin pérdida, sin registro y sin marca de agua: 1080p HD, 2K, 4K o un tamaño personalizado de hasta 8192 × 8192. Pulsa Copiar CSS para usar el mismo decorado de oficina en una web."}</p>
      </Section>
    </div>
  )
}
