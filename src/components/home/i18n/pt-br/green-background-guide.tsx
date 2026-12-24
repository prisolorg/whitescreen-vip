import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Green Background (pt-br), translated from the English GreenBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GreenBackgroundGuidePtBr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fundo verde: mostre em tela cheia ou baixe"}>
        <Table
          caption={"Como usar esta página"}
          head={["Você quer", "Faça isto"]}
          rows={[
            ["Encher a tela de verde", "Toque em Tela cheia, toque duas vezes na prévia ou aperte F (Esc para sair)"],
            ["Escolher um tom de verde", "Escolha um no menu Tom, como Esmeralda, Verde-claro ou Verde-escuro"],
            ["Salvar como imagem", "Toque em Baixar PNG e escolha um tamanho"],
            ["Dar um fundo verde a uma página web", "Toque em Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"A prévia, o download e o CSS usam o tom escolhido. Cada PNG é um fundo verde liso de uma cor só, sem marca d’água nem cadastro. É um verde decorativo e relaxante; para remover o fundo de um vídeo, use o"}{' '}
          <Link href="/backgrounds/green-screen-background" className={link}>{"Fundo de tela verde"}</Link> {"."}</p>
      </Section>
      <Section wide id="images-heading" title={"Fundo verde HD: baixe um PNG em alta resolução"}>
        <p className={p}>{"Baixe grátis uma imagem de fundo verde HD em qualquer um destes tamanhos:"}</p>
        <ul className={ul}>
          <li>{"1080p HD (1920 × 1080) e 2K (2560 × 1440) para slides, vídeos e edição de fotos."}</li>
          <li>{"4K (3840 × 2160) quando você precisa de um fundo verde em alta resolução para impressões ou TVs."}</li>
          <li>{"Celular (1080 × 2400) para um papel de parede verde ou fundo de story."}</li>
          <li>{"Um tamanho personalizado até 8192 × 8192 para banners, lonas impressas e thumbnails."}</li>
        </ul>
        <p className={p}>{"Cada arquivo é um PNG sem perdas, então o verde continua nítido e uniforme quando você trabalha por cima."}</p>
      </Section>
      <Section wide id="design-heading" title={"Ideias de design de fundo verde: visuais estilosos e elegantes"}>
        <ul className={ul}>
          <li>{"Elegante: escolha Verde-caçador ou Verde-escuro e adicione texto branco ou dourado para convites e certificados."}</li>
          <li>{"Fresco e natural: escolha Esmeralda ou Verde-grama para cartazes sobre meio ambiente, saúde ou jardinagem."}</li>
          <li>
            {"Fundo verde em degradê estiloso: escolha o estilo Floresta no"}{' '}
            <Link href="/backgrounds/gradient-background" className={link}>{"Fundo em degradê"}</Link>{", que mistura um azul-petróleo escuro com um verde suave."}</li>
          <li>
            {"Verde misturado com outras cores suaves: o estilo Mix menta do"}{' '}
            <Link href="/backgrounds/pastel-background" className={link}>{"Fundo pastel"}</Link> {"mistura menta, lavanda e pêssego."}</li>
        </ul>
      </Section>
      <Section wide id="shades-heading" title={"Fundo verde-claro e outros tons de fundo verde"}>
        <Table
          caption={"Tons de verde no menu Tom"}
          head={["Tom", "Hex", "Aparência"]}
          rows={[
            ["Verde (padrão)", '#16A34A', "Verde-folha fresco"],
            ["Verde-claro", "#90EE90", "Fundo verde-claro suave"],
            ["Pistache", '#93C572', "Verde-pistache suave"],
            ["Verde-limão / Verde-grama", "#32CD32 / #4CBB17", "Vivo e alegre"],
            ["Esmeralda / Menta", "#50C878 / #3EB489", "Verde fresco, levemente azulado"],
            ["Verde-floresta / Verde-caçador / Verde-escuro", '#228B22 / #355E3B / #006400', "Profundo e calmo"],
            ["Oliva", '#808000', "Verde-amarelado terroso"],
          ]}
        />
        <p className={p}>
          {"Para um fundo verde-claro, escolha Verde-claro; para um fundo verde-pistache, escolha Pistache. Use texto escuro nos dois. Para um visual mais escuro, escolha Verde-escuro ou Verde-caçador com texto branco."}</p>
      </Section>
      <Section wide id="white-heading" title={"Fundo verde com branco: visuais verde e branco"}>
        <p className={p}>
          {"Esta página cria um único verde liso. Para um fundo verde e branco, baixe um PNG verde e adicione texto, uma moldura ou formas brancas no seu editor, ou toque em Copiar CSS e coloque texto branco na sua página web. Para um visual quase todo branco com um toque de verde, escolha Verde-claro, ou comece pelo"}{' '}
          <Link href="/backgrounds/white-background" className={link}>{"Fundo branco"}</Link> {"e adicione verde por cima."}</p>
      </Section>
    </div>
  )
}
