import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Beige Background (pt-br), translated from the English BeigeBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function BeigeBackgroundGuidePtBr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fundo bege: mostre em tela cheia ou baixe"}>
        <Table
          caption={"Como usar esta página"}
          head={["Você quer", "Faça isto"]}
          rows={[
            ["Encher a tela de bege", "Toque em Tela cheia, toque duas vezes na prévia ou aperte F (Esc para sair)"],
            ["Escolher um tom de bege", "Escolha um no menu Tom, como Creme, Champanhe ou Caramelo"],
            ["Salvar como imagem", "Toque em Baixar PNG: 1080p, 2K, 4K, Celular (1080 × 2400) ou um tamanho personalizado"],
            ["Dar um fundo bege a uma página web", "Toque em Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"A prévia, o download e o CSS seguem o tom escolhido. Cada fundo bege é uma cor lisa só, salva como PNG grátis, sem perdas e sem marca d’água. Seu tom quente, parecido com papel, é mais suave que o branco puro, então um fundo bege é uma base calma para leitura, papéis de parede e designs."}</p>
      </Section>
      <Section wide id="shades-heading" title={"Cores de fundo bege: claro, creme e caramelo"}>
        <Table
          caption={"Tons de bege no menu Tom"}
          head={["Tom", "Hex", "Aparência"]}
          rows={[
            ["Bege (padrão)", "#EADBC8", "Areia quente, como papel"],
            ["Bege clássico", "#F5F5DC", "Bem claro, levemente esverdeado"],
            ["Champanhe / Amêndoa", "#F7E7CE / #EFDECD", "Bege-claro, suave e quente"],
            ["Creme", "#FFFDD0", "Claro e amanteigado"],
            ["Caramelo", '#D2B48C', "Mais profundo, marrom-claro"],
            ["Cáqui / Areia", '#C3B091 / #C2B280', "Terroso e suave"],
          ]}
        />
        <p className={p}>
          {"Cada fundo cor bege aqui é um tom liso. Para um fundo bege-claro, escolha Champanhe ou Creme. Para um fundo bege aesthetic, Amêndoa e Caramelo combinam com texto marrom-escuro e desenhos de traço simples; para uma mistura suave de cores, veja o"}{' '}
          <Link href="/backgrounds/aesthetic-background" className={link}>{"Fundo estético"}</Link>{"."}</p>
      </Section>
      <Section wide id="plain-heading" title={"Usos do fundo bege liso"}>
        <ul className={ul}>
          <li>{"Leitura e escrita: um fundo bege liso atrás de um documento pode parecer mais suave que o branco forte."}</li>
          <li>{"Texto por cima: preto, carvão e marrom-escuro ficam legíveis; texto branco é difícil de ver."}</li>
          <li>{"Base de design: o bege liso combina com convites, cardápios, frases e papéis de parede minimalistas."}</li>
        </ul>
        <p className={p}>
          {"Precisa de um neutro mais limpo? Use o "}<Link href="/backgrounds/white-background" className={link}>{"Fundo branco"}</Link>{", ou a"}{' '}
          <Link href="/" className={link}>{"Tela branca"}</Link> {"para uma luz branca forte."}</p>
      </Section>
    </div>
  )
}
