import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Neon Background (pt-br), translated from the English NeonBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function NeonBackgroundGuidePtBr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fundo neon: mostre em tela cheia ou baixe"}>
        <Table
          caption={"Como usar esta página"}
          head={["Você quer", "Faça isto"]}
          rows={[
            ["Encher a tela de brilho neon", "Toque em Tela cheia, toque duas vezes na prévia ou aperte F (Esc para sair)"],
            ["Escolher as cores neon", "Escolha um par no menu Estilo, como Azul e roxo ou Lima e magenta"],
            ["Salvar como imagem", "Toque em Baixar PNG: 1080p, 2K, 4K, Celular (1080 × 2400) ou um tamanho personalizado"],
            ["Dar um fundo neon a uma página web", "Toque em Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"Cada fundo neon tem duas nuvens de cor brilhantes sobre uma base quase preta, como tubos de neon iluminando um quarto escuro. A prévia, o download e o CSS seguem o estilo escolhido. Cada fundo neon é um PNG grátis e sem perdas, sem marca d’água. Coloque texto e ícones nas áreas mais escuras, onde ficam legíveis."}</p>
      </Section>
      <Section wide id="light-heading" title={"Fundo neon como luz para quartos, lives e stories"}>
        <ul className={ul}>
          <li>{"Mostre o fundo neon em tela cheia numa TV ou monitor num quarto escuro, como luz neon atrás de uma mesa, live ou festa."}</li>
          <li>{"Para um story do Instagram ou papel de parede do celular, baixe o tamanho Celular (1080 × 2400); ele fica nítido em telas HD."}</li>
          <li>
            {"Prefere uma luz redonda no rosto? O "}<Link href="/ring-light" className={link}>{"Ring Light Online"}</Link> {"transforma sua tela num anel de luz branco, rosa, azul ou roxo."}</li>
        </ul>
      </Section>
      <Section wide id="colors-heading" title={"Cores do fundo neon"}>
        <Table
          caption={"Estilos neon no menu Estilo"}
          head={["Estilo", "Cores do brilho", "Clima"]}
          rows={[
            ["Ciano e rosa (padrão)", "Ciano elétrico, rosa-choque", "Retrofuturista clássico"],
            ["Azul e roxo", "Azul vivo, violeta", "Cidade à noite, fria"],
            ["Lima e magenta", "Verde ácido, magenta", "Chamativo e divertido"],
            ["Laranja e azul", "Laranja, azul-céu", "Brilho quente de pôr do sol"],
            ["Vermelho e água", "Vermelho, água", "Ousado e dramático"],
          ]}
        />
        <p className={p}>
          {"Os cinco fundos neon usam a mesma base quase preta. Para uma cor só e calma em vez de um fundo neon colorido, experimente o"}{' '}
          <Link href="/backgrounds/purple-background" className={link}>{"Fundo roxo"}</Link> {"ou o"}{' '}
          <Link href="/backgrounds/black-background" className={link}>{"Fundo preto"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
