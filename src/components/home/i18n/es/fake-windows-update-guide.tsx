import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Actualización Falsa Windows 10 (español). Búsquedas en español: actualización falsa de Windows / pantalla de
 * actualización falsa → broma de actualización de Windows → otros sistemas → actualización real atascada.
 * Los botones se llaman como en la interfaz española: Pausa, Más, Activar broma de BSOD.
 */
export function FakeWindowsUpdateGuideEs() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title="Actualización falsa de Windows: cinco versiones">
        <p className={p}>
          Elige el aspecto en Versión de Windows, dentro de la tarjeta de ajustes. Cada uno recrea una pantalla de actualización real de su época, y no se descarga ni se instala nada.
        </p>
        <ul className={ul}>
          <li>Windows 11: anillo blanco girando, &quot;Trabajando en las actualizaciones&quot; y el porcentaje debajo.</li>
          <li>Windows 10: seis puntos girando y &quot;No apagues el equipo. Esto tardará un rato.&quot;</li>
          <li>Windows 7: fondo azul, &quot;Configurando actualizaciones de Windows&quot; y &quot;No apague el equipo.&quot;</li>
          <li>XP: la pantalla azul de instalación con barra de bloques y mensajes de instalación.</li>
          <li>Arranque XP: el logo sobre negro con tres bloques azules deslizándose. No tiene porcentaje, así que Pausa solo detiene los bloques.</li>
        </ul>
      </Section>

      <Section wide id="prank-heading" title="Broma de la actualización falsa de Windows: cómo prepararla">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Elige la versión de Windows que tenga su ordenador.</li>
          <li>Ajusta Duración de la actualización y Empezar en: por ejemplo 60 min desde el 10 %, o 10 min desde el 80 % para un final rápido.</li>
          <li>Toca Pantalla completa o pulsa F. El cursor se oculta cuando el ratón está quieto.</li>
          <li>Vete y deja que el porcentaje suba. Para darle un giro, toca Activar broma de BSOD.</li>
          <li>Pulsa Esc para terminar. No se cambia nada en el ordenador.</li>
        </ol>
        <Table
          caption="Ajustes de la actualización falsa"
          head={['Ajuste', 'Qué hace']}
          rows={[
            ['Versión de Windows', '11, 10, 7, instalación XP o arranque XP'],
            ['Duración de la actualización', 'De 5 a 120 minutos del 0 al 100 %; por defecto, 30'],
            ['Empezar en', 'El primer porcentaje, del 0 al 90 %; por defecto, 10 %'],
            ['Pausa / Reanudar', 'Congela el porcentaje para que parezca atascada'],
            ['Reiniciar', 'Vuelve a empezar desde tu valor de Empezar en'],
            ['Activar broma de BSOD', 'Cambia la actualización por una pantalla azul; Restaurar actualización la devuelve'],
          ]}
        />
        <p className={p}>Al llegar al 100 % la pantalla se queda tres segundos y vuelve a empezar, así que la actualización nunca termina.</p>
        <p className={p}>
          ¿Quieres solo el fallo? Usa la <Link href="/fake-blue-screen-of-death" className={link}>pantalla azul de la muerte falsa</Link>, o
          rompe el cristal con el <Link href="/broken-screen" className={link}>efecto pantalla rota</Link>.
        </p>
      </Section>

      <Section wide id="systems-heading" title="Actualización falsa de Windows y otros sistemas">
        <Table
          caption="Pantallas de actualización falsas para cada sistema"
          head={['Sistema', 'Pantalla de actualización falsa']}
          rows={[
            ['Windows 11, 10, 7, XP', 'Esta página: selector de versión de Windows'],
            ['Mac', <Link key="mac" href="/fake-mac-update" className={link}>Actualización falsa Mac</Link>],
            ['Chromebook', <Link key="cros" href="/fake-chrome-os-update" className={link}>Actualización falsa Chrome OS</Link>],
            ['Ubuntu / Linux', <Link key="ub" href="/fake-ubuntu-update" className={link}>Actualización falsa Ubuntu</Link>],
            ['Android', <Link key="and" href="/fake-android-update" className={link}>Actualización falsa Android</Link>],
          ]}
        />
      </Section>

      <Section wide id="real-heading" title="¿Actualización falsa de Windows o una real atascada?">
        <p className={p}>
          Si una pantalla real de actualización o de carga de Windows parece atascada, esta página no puede arreglarlo, pero estos pasos suelen
          ayudar:
        </p>
        <ul className={ul}>
          <li>Dale tiempo. Las actualizaciones grandes pueden quedarse mucho rato en el mismo porcentaje.</li>
          <li>Fíjate en la actividad del disco. Si la luz del disco parpadea, sigue trabajando.</li>
          <li>Solo como último recurso, mantén pulsado el botón de encendido para reiniciar. Windows suele revertir por sí solo una actualización fallida.</li>
        </ul>
      </Section>
    </div>
  )
}
