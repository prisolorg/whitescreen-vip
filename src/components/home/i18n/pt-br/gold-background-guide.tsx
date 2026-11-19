import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Gold Background (pt-br), translated from the English GoldBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GoldBackgroundGuidePtBr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fundo dourado: mostre em tela cheia ou baixe"}>
        <Table
          caption={"Como usar esta página"}
          head={["Você quer", "Faça isto"]}
          rows={[
            ["Encher a tela de dourado", "Toque em Tela cheia, toque duas vezes na prévia ou aperte F (Esc para sair)"],
            ["Escolher um tipo de dourado", "Escolha um no menu Estilo, como Dourado brilhante, Ouro rosé ou Ouro branco"],
            ["Salvar como imagem", "Toque em Baixar PNG e escolha um tamanho"],
            ["Dar um fundo dourado a uma página web", "Toque em Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"Um dourado liso parece mostarda, então cada fundo dourado aqui é um degradê diagonal da sombra até um brilho claro e de volta. Essa mudança de luz dá a aparência de metal. A prévia, o download e o CSS seguem o estilo escolhido, grátis e sem marca d’água."}</p>
      </Section>
      <Section wide id="golden-heading" title={"Fundo dourado ou fundo ouro?"}>
        <p className={p}>
          {"É a mesma coisa: “dourado” e “ouro” descrevem a cor quente e brilhante do metal. Qualquer estilo desta página serve como fundo dourado para convites, certificados, slides de festa e telas de evento. Texto marrom-escuro ou preto é o mais legível por cima."}</p>
      </Section>
      <Section wide id="hd-heading" title={"Fundo dourado em HD e PNG 4K"}>
        <p className={p}>
          {"Cada fundo dourado baixa em 1080p HD, 2K, 4K, Celular (1080 × 2400) ou um tamanho personalizado até 8192 × 8192. O PNG é sem perdas, então um fundo dourado continua liso quando você amplia para um banner ou impressão."}</p>
      </Section>
      <Section wide id="styles-heading" title={"Estilos de fundo dourado: claro, escuro e ouro rosé"}>
        <Table
          caption={"Estilos de dourado no menu Estilo"}
          head={["Estilo", "Aparência", "Ideal para"]}
          rows={[
            ["Dourado clássico (padrão)", "Dourado profundo com brilho claro", "A maioria dos designs"],
            ["Dourado brilhante", "Ouro amarelo, o mais brilhante", "Telas de festa e premiação"],
            ["Dourado champanhe", "Dourado claro e suave", "Casamentos, cartões elegantes"],
            ["Ouro velho", "Dourado escuro, bordas marrons", "Visuais vintage e formais"],
            ["Ouro rosé", "Dourado com toque rosado", "Beleza, moda, aniversários"],
            ["Ouro branco", "Dourado claro, quase prata", "Designs limpos e modernos"],
          ]}
        />
      </Section>
      <Section wide id="design-heading" title={"Ideias de design elegante com fundo dourado"}>
        <ul className={ul}>
          <li>{"Coloque texto escuro sobre Dourado champanhe para um convite ou certificado elegante."}</li>
          <li>{"Use Ouro velho atrás de um logo branco; o branco fica legível nos cantos mais escuros."}</li>
          <li>
            {"Para uma cor lisa e viva em vez de metal, experimente o "}<Link href="/backgrounds/yellow-background" className={link}>{"Fundo amarelo"}</Link>{' '}
            {"ou o mais suave "}<Link href="/backgrounds/beige-background" className={link}>{"Fundo bege"}</Link>{"."}</li>
        </ul>
      </Section>
    </div>
  )
}
