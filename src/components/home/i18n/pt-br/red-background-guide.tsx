import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Red Background (pt-br), translated from the English RedBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function RedBackgroundGuidePtBr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fundo vermelho: mostre em tela cheia ou baixe"}>
        <Table
          caption={"Como usar esta página"}
          head={["Você quer", "Faça isto"]}
          rows={[
            ["Encher a tela de vermelho", "Toque em Tela cheia, toque duas vezes na prévia ou aperte F"],
            ["Escolher um tom de vermelho", "Escolha um no menu Tom, como Carmesim, Escarlate ou Bordô"],
            ["Salvar como imagem", "Toque em Baixar PNG e escolha um tamanho"],
            ["Dar um fundo vermelho a uma página web", "Toque em Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"A prévia, o download e o CSS usam o tom escolhido. Cada PNG de fundo vermelho é liso, sem marca d’água nem cadastro."}</p>
      </Section>
      <Section wide id="images-heading" title={"Imagens de fundo vermelho: HD, 4K e tamanho de celular"}>
        <p className={p}>{"Salve fundos vermelhos em qualquer um destes tamanhos:"}</p>
        <ul className={ul}>
          <li>{"1080p (1920 × 1080) e 2K (2560 × 1440) para slides, vídeos e a maioria dos monitores."}</li>
          <li>{"4K (3840 × 2160) para TVs e edição de vídeo."}</li>
          <li>{"Celular (1080 × 2400) para papel de parede da tela de bloqueio ou inicial."}</li>
          <li>{"Um tamanho personalizado até 8192 × 8192 para posts, banners ou um fundo de foto."}</li>
        </ul>
      </Section>
      <Section wide id="cool-heading" title={"Fundo vermelho bonito: tons do escarlate ao bordô"}>
        <Table
          caption={"Tons de vermelho no menu Tom"}
          head={["Tom", "Hex", "Aparência"]}
          rows={[
            ["Vermelho (padrão)", "#DC2626", "Marcante e limpo"],
            ["Vermelho puro", "#FF0000", "O vermelho mais vivo que uma tela mostra"],
            ["Escarlate", "#FF2400", "Vivo, levemente alaranjado"],
            ["Carmesim", "#DC143C", "Intenso, levemente rosado"],
            ["Bordô", '#800020', "Escuro e profundo"],
          ]}
        />
        <p className={p}>
          {"Quer um fundo vermelho que se mistura com laranja e dourado? Escolha o estilo Fogo no"}{' '}
          <Link href="/backgrounds/gradient-background" className={link}>{"Fundo em degradê"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
