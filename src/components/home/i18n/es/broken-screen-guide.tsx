import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Efecto Pantalla Rota (español). Búsquedas en español: pantalla rota / pantalla rajada / pantalla agrietada →
 * ordenador, portátil, Chromebook y TV + móvil → broma de pantalla rota → imagen y fondo → daño real.
 * Los nombres de estilos y botones son los de la interfaz española del efecto.
 */
export function BrokenScreenGuideEs() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="styles-heading" title="Efecto pantalla rota: rajada, hecha añicos o con un trozo menos">
        <p className={p}>
          Elige un tipo de grieta en los ajustes y toca o haz clic en cualquier punto para romper el cristal justo ahí. Cada toque
          añade otra grieta, así que la pantalla rota se extiende igual que el cristal de verdad.
        </p>
        <Table
          caption="Estilos de pantalla rota y su aspecto"
          head={['Estilo', 'Parece']}
          rows={[
            ['Cristal realista', 'Estallido completo: todo el cristal roto en fragmentos alrededor de un impacto, con polvo de vidrio'],
            ['Trozo perdido', 'Una pantalla rajada a la que le falta un trozo de cristal, con grietas alrededor del hueco'],
            ['Caída del móvil', 'Un móvil que se cayó de esquina, con grietas largas que cruzan la pantalla'],
            ['Vidrio templado', 'Una pantalla destrozada, con el cristal partido en cientos de trocitos'],
            ['Mancha negra', 'Una mancha negra con borde violeta y algunos píxeles muertos, para portátil y móvil; se ve mejor sobre un fondo claro'],
            ['Fisura fina', 'Una grieta fina y realista que al principio pasa desapercibida'],
          ]}
        />
      </Section>

      <Section wide id="computer-heading" title="Broma de pantalla rota en el ordenador, el portátil o un Chromebook">
        <ul className={ul}>
          <li>Para simular la pantalla rota de un ordenador, abre esta página en el portátil, PC, Chromebook o smart TV al que quieras gastar la broma.</li>
          <li>Elige Pantalla apagada o Fondo de pantalla en los ajustes para que la pantalla rota parezca el escritorio real.</li>
          <li>Pulsa F o toca Pantalla completa y añade un par de grietas donde la pantalla recibiría el golpe.</li>
          <li>Apártate y espera. El cursor se oculta solo cuando nadie mueve el ratón.</li>
        </ul>
        <h3 className={h3}>Broma de pantalla rota en el móvil: iPhone, Android o iPad</h3>
        <p className={p}>
          Abre la página en el navegador del móvil, elige Pantalla de bloqueo, toca Pantalla completa y rompe el cristal cerca de una esquina,
          que es donde suelen caer los golpes de verdad. Activa el Sonido de rotura para un efecto completo.
        </p>
      </Section>

      <Section wide id="prank-heading" title="Consejos para la broma de la pantalla rota">
        <ul className={ul}>
          <li>
            <strong className="text-foreground">Que sea corta.</strong> Las mejores bromas de pantalla rota terminan con una revelación rápida y
            unas risas.
          </li>
          <li>
            <strong className="text-foreground">Elige bien a quién.</strong> Evita a quien se disgustaría de verdad por un dispositivo roto.
          </li>
          <li>
            <strong className="text-foreground">Revélala pronto.</strong> Pulsa Esc o cierra la pestaña y la pantalla vuelve a la normalidad.
            Nada cambia en el dispositivo.
          </li>
        </ul>
        <p className={p}>
          ¿Quieres otra? Prueba el <Link href="/hacked-screen" className={link}>simulador de pantalla hackeada</Link> o la{' '}
          <Link href="/fake-blue-screen-of-death" className={link}>pantalla azul de la muerte falsa</Link>.
        </p>
      </Section>

      <Section wide id="image-heading" title="Imagen y fondo de pantalla rota">
        <p className={p}>
          ¿Prefieres una foto de pantalla rota en lugar de un efecto en vivo? Rompe el cristal a tu gusto, y usa Descargar PNG en los ajustes. Pon la
          imagen como pantalla de bloqueo del móvil o como fondo de pantalla del ordenador para una broma que dure todo el día.
        </p>
      </Section>

      <Section wide id="real-heading" title="¿Pantalla rota de verdad? Cómo comprobar los daños">
        <p className={p}>¿No vienes a gastar una broma? Estas comprobaciones rápidas te ayudan a distinguir un daño real de un problema de software:</p>
        <Table
          caption="Señales de una pantalla rota de verdad"
          head={['Lo que ves', 'Compruébalo con']}
          rows={[
            ['Grietas que notas al tacto o ves con la pantalla apagada', <Link key="w" href="/" className={link}>Pantalla blanca</Link>],
            ['Manchas negras o tinta que se extiende', <Link key="d" href="/dead-pixel-test" className={link}>Prueba de píxeles muertos</Link>],
            ['Zonas de la pantalla que no responden al tacto', <Link key="t" href="/touch-screen-test" className={link}>Prueba de pantalla táctil</Link>],
            ['Líneas, parpadeo o colores raros', <Link key="s" href="/screen-problems" className={link}>Guía de problemas de pantalla</Link>],
          ]}
        />
      </Section>
    </div>
  )
}
