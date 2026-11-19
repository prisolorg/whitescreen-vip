import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Graph Paper (pt-br), translated from the English GraphPaperGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GraphPaperGuidePtBr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Papel quadriculado: mostre a grade em tela cheia ou baixe"}>
        <p className={p}>
          {"Papel quadriculado grátis, também chamado de papel milimetrado: linhas finas em volta de cada quadradinho e uma linha mais grossa a cada 5 quadrados, como num caderno de matemática."}</p>
        <Table
          caption={"Como usar esta página"}
          head={["Você quer", "Faça isto"]}
          rows={[
            ["Encher a tela com a grade", "Toque em Tela cheia, toque duas vezes na prévia ou aperte F"],
            ["Mudar a cor da grade", "Escolha Grade azul, verde, cinza, rosa ou escura, ou Bloco amarelo no menu Estilo"],
            ["Salvar ou imprimir", "Toque em Baixar PNG e escolha um tamanho"],
            ["Usar a grade em uma página web", "Toque em Copiar CSS"],
          ]}
        />
        <p className={p}>{"A prévia, o download e o CSS usam o estilo escolhido. Sem cadastro, sem marca d’água."}</p>
      </Section>
      <Section wide id="print-heading" title={"Papel quadriculado para imprimir: em Carta ou A4"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Toque em Baixar PNG e digite um tamanho personalizado: 2550 × 3300 para Carta ou 2480 × 3508 para A4."}</li>
          <li>{"Abra a imagem e imprima com Ajustar à página."}</li>
          <li>{"Escolha Grade cinza para uma página neutra ou Grade azul para o visual clássico de caderno."}</li>
        </ol>
        <p className={p}>
          {"Não há download em PDF do papel quadriculado. Para ter um PDF, escolha Salvar como PDF na janela de impressão em vez de uma impressora."}</p>
      </Section>
      <Section wide id="online-heading" title={"Papel quadriculado online: desenhe, decalque ou use como fundo"}>
        <ul className={ul}>
          <li>
            <strong className="text-foreground">{"Desenho e decalque:"}</strong> {"entre em tela cheia, aumente o brilho e coloque um papel fino sobre um tablet para decalcar seguindo a grade, ou planeje pixel art e lettering."}</li>
          <li>
            <strong className="text-foreground">{"Imagens e fundos:"}</strong> {"salve uma imagem de papel quadriculado em 1080p ou 4K para slides e vídeos, ou no formato Celular como papel de parede."}</li>
        </ul>
      </Section>
      <Section wide id="size-heading" title={"Tamanho dos quadrados do papel quadriculado: qual o tamanho?"}>
        <p className={p}>
          {"A grade se ajusta à imagem: sempre cabem cerca de 54 quadradinhos no lado menor, com uma linha grossa a cada 5. Impresso em Carta ou A4, cada quadradinho fica com uns 4 mm, um bom tamanho para lição de matemática."}</p>
        <p className={p}>
          {"As linhas não têm medida fixa: para um papel quadriculado exato de 5 mm ou 1 cm, use um modelo com medidas precisas."}</p>
      </Section>
      <Section wide id="blank-heading" title={"Papel quadriculado em branco: uma grade sem números"}>
        <p className={p}>
          {"A grade não tem eixos, números nem legendas. Desenhe seus próprios eixos para um gráfico de linhas, de barras ou um plano cartesiano, ou deixe em branco para anotações. Para uma página lisa sem linhas, use o"}{' '}
          <Link href="/backgrounds/white-background" className={link}>{"Fundo branco"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
