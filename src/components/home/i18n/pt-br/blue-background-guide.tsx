import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Blue Background (pt-br), translated from the English BlueBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function BlueBackgroundGuidePtBr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fundo azul: mostre em tela cheia ou baixe"}>
        <Table
          caption={"Como usar esta página"}
          head={["Você quer", "Faça isto"]}
          rows={[
            ["Encher a tela de azul", "Toque em Tela cheia, toque duas vezes na prévia ou aperte F"],
            ["Escolher um tom de azul", "Escolha um no menu Tom, como Azul-marinho, Azul royal ou Azul-céu"],
            ["Salvar como imagem", "Toque em Baixar PNG e escolha um tamanho"],
            ["Dar um fundo azul a uma página web", "Toque em Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"A prévia, o download e o CSS usam o tom escolhido. Cada PNG é um fundo azul liso de uma cor só, sem marca d’água nem cadastro."}</p>
      </Section>
      <Section wide id="images-heading" title={"Imagens de fundo azul: HD, 4K e tamanho de celular"}>
        <p className={p}>{"Salve uma imagem de fundo azul em qualquer um destes tamanhos:"}</p>
        <ul className={ul}>
          <li>{"1080p HD (1920 × 1080) e 2K (2560 × 1440) para slides, vídeos e a maioria dos monitores."}</li>
          <li>{"4K (3840 × 2160) para TVs, edição de vídeo e impressões em alta resolução."}</li>
          <li>{"Celular (1080 × 2400) para um fundo azul na tela de bloqueio ou inicial."}</li>
          <li>{"Um tamanho personalizado até 8192 × 8192 para posts, banners ou um fundo na edição de fotos."}</li>
        </ul>
      </Section>
      <Section wide id="design-heading" title={"Designs de fundo azul: tons e degradês"}>
        <Table
          caption={"Tons de azul no menu Tom"}
          head={["Tom", "Hex", "Aparência"]}
          rows={[
            ["Azul (padrão)", "#0066FF", "Vivo e limpo"],
            ["Azul puro", "#0000FF", "O azul mais saturado que uma tela mostra"],
            ["Azul royal", '#4169E1', "Intenso e quente"],
            ["Azul-marinho", '#000080', "Escuro e profissional"],
            ["Azul-céu", "#87CEEB", "Claro e relaxante"],
          ]}
        />
        <p className={p}>
          {"Quer fundos azuis com mais de uma cor? Escolha o estilo Oceano ou Noite no"}{' '}
          <Link href="/backgrounds/gradient-background" className={link}>{"Fundo em degradê"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
