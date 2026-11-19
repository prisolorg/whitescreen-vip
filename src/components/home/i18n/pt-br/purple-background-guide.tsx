import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Purple Background (pt-br), translated from the English PurpleBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function PurpleBackgroundGuidePtBr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fundo roxo: mostre em tela cheia ou baixe"}>
        <Table
          caption={"Como usar esta página"}
          head={["Você quer", "Faça isto"]}
          rows={[
            ["Encher a tela de roxo", "Toque em Tela cheia, toque duas vezes na prévia ou aperte F (Esc para sair)"],
            ["Escolher um tom de roxo", "Escolha um no menu Tom, como Violeta, Roxo real ou Lavanda"],
            ["Salvar como imagem", "Toque em Baixar PNG e escolha um tamanho"],
            ["Dar um fundo roxo a uma página web", "Toque em Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"A prévia, o download e o CSS seguem o tom escolhido. Cada PNG é um fundo roxo liso de uma cor só, sem marca d’água nem cadastro. Texto branco fica legível nos tons escuros; use texto escuro em Lilás, Malva ou Lavanda."}</p>
      </Section>
      <Section wide id="shades-heading" title={"Tons de fundo roxo: vivo, claro e escuro"}>
        <Table
          caption={"Tons de roxo no menu Tom"}
          head={["Tom", "Hex", "Aparência"]}
          rows={[
            ["Roxo (padrão)", "#7C3AED", "Intenso e luminoso"],
            ["Violeta", "#8F00FF", "Brilhante, o roxo mais vivo"],
            ["Roxo real", '#7851A9', "Discreto e clássico"],
            ["Índigo", '#4B0082', "Muito escuro, quase azul"],
            ["Ameixa / Berinjela", '#8E4585 / #614051', "Escuro e quente"],
            ["Lilás / Malva / Lavanda", "#C8A2C8 / #E0B0FF / #E6E6FA", "Claro e suave"],
          ]}
        />
        <p className={p}>
          {"Quer um fundo roxo vivo? Escolha Violeta. Para um fundo roxo escuro, escolha Índigo ou Berinjela; para um claro, Lavanda."}</p>
      </Section>
      <Section wide id="design-heading" title={"Designs de fundo roxo estilosos"}>
        <ul className={ul}>
          <li>{"Para um fundo roxo estiloso de uma cor só, escolha Índigo ou Violeta e coloque texto ou formas claras por cima."}</li>
          <li>
            {"Para um roxo que se mistura com rosa, escolha o estilo Névoa roxa no"}{' '}
            <Link href="/backgrounds/gradient-background" className={link}>{"Fundo em degradê"}</Link>{"."}</li>
          <li>
            {"Para linhas brilhantes sobre preto, escolha Azul e roxo no"}{' '}
            <Link href="/backgrounds/neon-background" className={link}>{"Fundo neon"}</Link>{"."}</li>
        </ul>
      </Section>
      <Section wide id="images-heading" title={"Imagens de fundo roxo em HD, grátis"}>
        <p className={p}>
          {"Cada fundo roxo baixa grátis como PNG sem perdas: 1080p HD, 2K, 4K, Celular (1080 × 2400) para papéis de parede e stories, ou um tamanho personalizado até 8192 × 8192 para thumbnails e banners. Precisa de luz roxa em vez de imagem? Use a"}{' '}
          <Link href="/purple-screen" className={link}>{"Tela Roxa"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
