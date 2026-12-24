import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Orange Background (pt-br), translated from the English OrangeBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function OrangeBackgroundGuidePtBr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fundo laranja: mostre em tela cheia ou baixe"}>
        <Table
          caption={"Como usar esta página"}
          head={["Você quer", "Faça isto"]}
          rows={[
            ["Encher a tela de laranja", "Toque em Tela cheia, toque duas vezes na prévia ou aperte F"],
            ["Escolher um tom de laranja", "Escolha um no menu Tom, como Tangerina ou Laranja queimado"],
            ["Salvar como imagem", "Toque em Baixar PNG e escolha um tamanho"],
            ["Usar laranja em uma página web ou app", "Toque em Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"A prévia, o download e o CSS usam o tom escolhido. Cada PNG de fundo laranja é liso, sem marca d’água nem cadastro."}</p>
      </Section>
      <Section wide id="images-heading" title={"Imagens de fundo laranja: HD, 4K e tamanho de celular"}>
        <p className={p}>{"Salve fundos laranja em qualquer um destes tamanhos:"}</p>
        <ul className={ul}>
          <li>{"1080p (1920 × 1080) e 2K (2560 × 1440) para slides, vídeos e a maioria dos monitores."}</li>
          <li>{"4K (3840 × 2160) para TVs e edição de vídeo."}</li>
          <li>{"Celular (1080 × 2400) para papel de parede da tela de bloqueio ou inicial."}</li>
          <li>{"Um tamanho personalizado até 8192 × 8192 para posts, stories ou banners."}</li>
        </ul>
      </Section>
      <Section wide id="cool-heading" title={"Fundo laranja bonito: tons do pêssego ao laranja queimado"}>
        <Table
          caption={"Tons de laranja no menu Tom"}
          head={["Tom", "Hex", "Aparência"]}
          rows={[
            ["Laranja (padrão)", "#FF7A00", "Vibrante e marcante"],
            ["Tangerina", '#F28500', "Quente, levemente dourado"],
            ["Coral", "#FF7F50", "Suave e rosado"],
            ["Laranja queimado", "#CC5500", "Profundo e terroso"],
            ["Pêssego", "#FFE5B4", "Claro e relaxante"],
          ]}
        />
        <p className={p}>
          {"Quer um fundo laranja que se mistura com vermelho e dourado? Escolha o estilo Fogo no"}{' '}
          <Link href="/backgrounds/gradient-background" className={link}>{"Fundo em degradê"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
