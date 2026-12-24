import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Dark Background (pt-br), translated from the English DarkBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function DarkBackgroundGuidePtBr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fundo escuro: mostre em tela cheia ou baixe"}>
        <Table
          caption={"Como usar esta página"}
          head={["Você quer", "Faça isto"]}
          rows={[
            ["Encher a tela com uma cor escura", "Toque em Tela cheia, toque duas vezes na prévia ou aperte F (Esc para sair)"],
            ["Escolher o quão escuro", "Escolha um tom no menu Tom, como Carvão, Cinza-chumbo ou Azeviche"],
            ["Salvar como imagem", "Toque em Baixar PNG e escolha um tamanho"],
            ["Dar um fundo escuro a uma página web", "Toque em Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"Cada fundo escuro é uma cor lisa e simples. A prévia, o download e o CSS seguem o tom escolhido, e cada fundo escuro é um PNG grátis, sem marca d’água. Ele escurece uma segunda tela à noite, deixa a área de trabalho calma e faz texto claro e fotos se destacarem."}</p>
      </Section>
      <Section wide id="design-heading" title={"Designs de fundo escuro estilosos"}>
        <ul className={ul}>
          <li>{"Para um design de fundo preto, comece com um tom escuro liso e adicione um elemento brilhante: texto branco ou dourado, um logo ou uma linha fina de cor."}</li>
          <li>{"Carvão e Cinza-chumbo têm um toque de azul, que fica moderno ao lado de ciano, azul-petróleo ou branco."}</li>
          <li>
            {"Para um brilho sobre base escura, o "}<Link href="/backgrounds/neon-background" className={link}>{"Fundo neon"}</Link> {"ilumina o preto com ciano, rosa, roxo ou lima."}</li>
        </ul>
      </Section>
      <Section wide id="black-heading" title={"Fundo escuro ou fundo preto?"}>
        <p className={p}>
          {"Aqui, um fundo escuro é um cinza bem escuro, de #121212 a #36454F, não preto puro. O cinza mantém visíveis sombras, bordas e fotos escuras, e o texto branco ofusca menos. Para um preto de verdade #000000, em que os pixels OLED se apagam por completo, use o"}{' '}
          <Link href="/backgrounds/black-background" className={link}>{"Fundo preto"}</Link>{"."}</p>
      </Section>
      <Section wide id="hd-heading" title={"Fundo escuro em HD e PNG 4K"}>
        <p className={p}>
          {"O Baixar PNG oferece 1080p HD, 2K, 4K, Celular (1080 × 2400) ou um tamanho personalizado até 8192 × 8192. O arquivo é sem perdas, então um PNG de fundo escuro fica limpo, sem os blocos manchados que imagens escuras comprimidas costumam mostrar."}</p>
      </Section>
      <Section wide id="shades-heading" title={"Cores de fundo escuro e cinzas de tema escuro"}>
        <Table
          caption={"Tons escuros no menu Tom"}
          head={["Tom", "Hex", "Aparência"]}
          rows={[
            ["Cinza do modo escuro (padrão)", '#121212', "O cinza de tema escuro que muitos apps usam"],
            ["Preto noturno / Preto uva-passa", '#1B1B1B / #242124', "Quase preto, suave"],
            ["Azeviche / Ônix", '#343434 / #353839', "Cinza neutro profundo"],
            ["Cinza-chumbo / Carvão", '#2A3439 / #36454F', "Cinza-escuro com tom azul frio"],
            ["Cinza-ardósia escuro", '#2F4F4F', "Cinza-esverdeado escuro"],
          ]}
        />
      </Section>
      <Section wide id="uses-heading" title={"Fundo escuro para edição de fotos, stories e thumbnails"}>
        <ul className={ul}>
          <li>{"Edição de fotos: um fundo escuro atrás de um produto ou retrato recortado facilita avaliar cores e bordas."}</li>
          <li>{"Story do Instagram ou papel de parede do celular: baixe o tamanho Celular (1080 × 2400)."}</li>
          <li>{"Thumbnails, banners e slides: baixe em 1080p ou 4K e coloque por cima um texto claro e em negrito."}</li>
        </ul>
      </Section>
    </div>
  )
}
