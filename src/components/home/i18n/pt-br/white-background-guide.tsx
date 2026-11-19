import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * White Background (pt-br), translated from the English WhiteBackgroundGuide: same sections, ids, tables and links.
 * Target keyword: fundo branco. Button and menu names match the pt-br interface.
 */
export function WhiteBackgroundGuidePtBr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fundo branco: mostre em tela cheia ou baixe"}>
        <p className={p}>{"Esta página te dá um fundo branco liso de dois jeitos: ao vivo na sua tela ou como arquivo de imagem. Os dois são #FFFFFF puro, sem nada por cima."}</p>
        <Table
          caption={"Como usar esta página"}
          head={["Você quer", "Faça isto"]}
          rows={[["Deixar a tela toda branca", "Toque em Tela cheia, toque duas vezes na prévia ou aperte F"], ["Escolher um tom de branco", "Escolha um no menu Tom, como Marfim ou Creme (Branco puro é o padrão)"], ["Sair da tela cheia", "Aperte Esc ou o X no canto"], ["Salvar como imagem", "Toque em Baixar PNG e escolha um tamanho"], ["Usar branco em um site ou app", "Toque em Copiar CSS para copiar background: #FFFFFF;"]]}
        />
        <p className={p}>{"Nada para instalar e sem cadastro. Salve a página nos favoritos e um fundo branco fica a um toque em qualquer celular, tablet, notebook ou navegador de TV."}</p>
      </Section>

      <Section wide id="screen-heading" title={"Fundo branco ou tela branca: qual você precisa?"}>
        <p className={p}>{"Os dois mostram o mesmo branco puro. A diferença está nos controles:"}</p>
        <ul className={ul}>
          <li>
            <strong className="text-foreground">{"Esta página:"}</strong> {"visualização em tela cheia mais download em PNG e código CSS, para imagens, papéis de parede e designs."}
          </li>
          <li>
            <strong className="text-foreground"><Link href="/" className={link}>{"Tela branca"}</Link>:</strong> {"uma tela branca com brilho, temperatura de cor e opção de manter a tela ligada, para iluminar, decalcar e testar a tela."}
          </li>
        </ul>
        <p className={p}>{"Quer mostrar uma imagem branca, e não salvar? Use a tela branca, que mantém sua tela ligada."}</p>
      </Section>

      <Section wide id="pure-heading" title={"Fundo branco completo: #FFFFFF puro e brilhante"}>
        <p className={p}>{"Um fundo branco completo cobre cada pixel de borda a borda, sem barras do navegador quando você entra em tela cheia. A cor é branco puro, o valor mais claro que uma tela consegue mostrar:"}</p>
        <Table
          caption={"Códigos de cor do branco puro"}
          head={["Formato", "Valor"]}
          rows={[
            ['HEX', '#FFFFFF'],
            ['RGB', 'rgb(255, 255, 255)'],
            ['HSL', 'hsl(0, 0%, 100%)'],
          ]}
        />
        <p className={p}>{"Para um fundo branco puro parecer o mais claro possível:"}</p>
        <ul className={ul}>
          <li>{"Coloque o brilho da tela no máximo."}</li>
          <li>{"Desligue o modo noturno e os filtros de luz azul, que deixam o branco amarelado."}</li>
          <li>{"Entre em tela cheia para que nenhum menu ou aba interrompa o fundo branco."}</li>
        </ul>
      </Section>

      <Section wide id="images-heading" title={"Imagens de fundo branco: HD, 4K e tamanho de celular"}>
        <p className={p}>{"Todo download é um PNG sem perda, então a imagem de fundo branco não tem ruído de compressão nem bordas acinzentadas."}</p>
        <Table
          caption={"Tamanhos de imagem"}
          head={["Tamanho", "Pixels", "Bom para"]}
          rows={[["1080p HD", "1920 × 1080", "Slides, vídeos e a maioria dos monitores"], ["2K", "2560 × 1440", "Notebooks e monitores gamer"], ["4K", "3840 × 2160", "TVs e monitores 4K e edição de vídeo"], ["Celular", "1080 × 2400", "Um papel de parede branco para a tela de bloqueio ou inicial"], ["Tamanho personalizado", "Até 8192 × 8192", "Posts quadrados, stories ou qualquer tamanho exato"]]}
        />
      </Section>
    </div>
  )
}
