import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Yellow Background (pt-br), translated from the English YellowBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function YellowBackgroundGuidePtBr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fundo amarelo: mostre em tela cheia ou baixe"}>
        <Table
          caption={"Como usar esta página"}
          head={["Você quer", "Faça isto"]}
          rows={[
            ["Encher a tela de amarelo", "Toque em Tela cheia, toque duas vezes na prévia ou aperte F"],
            ["Escolher um tom de amarelo", "Escolha um no menu Tom, como Limão, Dourado ou Amarelo-claro"],
            ["Salvar como imagem", "Toque em Baixar PNG e escolha um tamanho"],
            ["Dar um fundo amarelo a uma página web", "Toque em Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"A prévia, o download e o CSS usam o tom escolhido. Cada PNG é um fundo amarelo liso de uma cor só, sem marca d’água nem cadastro."}</p>
      </Section>
      <Section wide id="images-heading" title={"Imagens de fundo amarelo em HD: 1080p, 4K e tamanho de celular"}>
        <p className={p}>{"Salve fundos amarelos como PNG sem perdas, com cor nítida e uniforme:"}</p>
        <ul className={ul}>
          <li>{"1080p HD (1920 × 1080) e 2K (2560 × 1440) para slides, thumbnails e vídeos."}</li>
          <li>{"4K (3840 × 2160) para TVs e edição de vídeo."}</li>
          <li>{"Celular (1080 × 2400) para papel de parede da tela de bloqueio ou inicial."}</li>
          <li>{"Um tamanho personalizado até 8192 × 8192 para banners, posts ou um fundo de edição de fotos."}</li>
        </ul>
      </Section>
      <Section wide id="light-heading" title={"Fundo amarelo-claro: tons suaves e claros"}>
        <p className={p}>
          {"Para um fundo amarelo-claro, abra o menu Tom e escolha Amarelo-claro (#FFFFE0), o mais claro, ou Amarelo pastel (#FDFD96), um tom amanteigado suave. Os dois são suaves o bastante para colocar texto escuro por cima."}</p>
      </Section>
      <Section wide id="design-heading" title={"Design de fundo amarelo: dourado, vivo e misturado"}>
        <Table
          caption={"Tons de amarelo no menu Tom"}
          head={["Tom", "Hex", "Aparência"]}
          rows={[
            ["Amarelo (padrão)", "#FACC15", "Quente e ensolarado"],
            ["Amarelo puro", "#FFFF00", "O amarelo mais vivo que uma tela mostra"],
            ["Limão", "#FFF700", "Fresco e cítrico"],
            ["Dourado", "#FFD700", "Dourado e intenso"],
            ["Âmbar", "#FFBF00", "Mais profundo, quase laranja"],
          ]}
        />
        <p className={p}>
          {"Quer um fundo amarelo misturado com branco ou outras cores suaves? Escolha o estilo Limão e menta no"}{' '}
          <Link href="/backgrounds/pastel-background" className={link}>{"Fundo pastel"}</Link>{"."}</p>
      </Section>
    </div>
  )
}
