import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Black Background (pt-br), translated from the English BlackBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function BlackBackgroundGuidePtBr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fundo preto: mostre em tela cheia ou baixe"}>
        <Table
          caption={"Como usar esta página"}
          head={["Você quer", "Faça isto"]}
          rows={[
            ["Encher a tela de preto", "Toque em Tela cheia, toque duas vezes na prévia ou aperte F"],
            ["Escolher um tom de preto", "Escolha um no menu Tom (Preto puro é o padrão)"],
            ["Sair da tela cheia", "Aperte Esc ou o X no canto"],
            ["Salvar como imagem", "Toque em Baixar PNG e escolha 1080p, 2K, 4K, Celular ou um tamanho personalizado"],
            ["Usar preto em uma página web ou app", "Toque em Copiar CSS para copiar background: #000000;"],
          ]}
        />
        <p className={p}>
          {"Cada download é um PNG sem perdas em preto uniforme, sem ruído nem marca d’água. Para deixar uma tela preta ligada por horas, use a "}<Link href="/black-screen" className={link}>{"Tela Preta"}</Link>{", que pode impedir que a tela entre em repouso."}</p>
        <p className={p}>{"Nada para instalar, sem cadastro. Salve a página nos favoritos e um fundo preto fica a um toque em qualquer aparelho."}</p>
      </Section>
      <Section wide id="pure-heading" title={"Fundo preto total: #000000 puro de ponta a ponta"}>
        <p className={p}>
          {"A cor é o preto puro, o valor mais escuro que uma tela consegue mostrar. Em tela cheia, um fundo preto puro cobre cada pixel, sem barras nem abas."}</p>
        <Table
          caption={"Códigos de cor do preto puro"}
          head={["Formato", "Valor"]}
          rows={[
            ["HEX", '#000000'],
            ["RGB", "rgb(0, 0, 0)"],
            ["HSL", "hsl(0, 0%, 0%)"],
          ]}
        />
        <p className={p}>{"O quão escuro um fundo preto total parece depende da sua tela:"}</p>
        <ul className={ul}>
          <li><strong className="text-foreground">{"OLED e AMOLED:"}</strong> {"totalmente preto, porque os pixels se apagam."}</li>
          <li><strong className="text-foreground">{"LCD:"}</strong> {"cinza bem escuro num quarto escuro, porque a luz de fundo continua acesa."}</li>
        </ul>
      </Section>
      <Section wide id="light-heading" title={"Fundo preto suave: um quase preto mais confortável"}>
        <p className={p}>
          {"Quer um fundo preto mais suave para os olhos? Abra o menu Tom e escolha um quase preto como Preto noturno (#1B1B1B) ou Carvão (#36454F). A prévia, o download e o CSS usam o tom escolhido. Para mais tons escuros e suaves, veja o"}{' '}
          <Link href="/backgrounds/dark-background" className={link}>{"Fundo escuro"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
