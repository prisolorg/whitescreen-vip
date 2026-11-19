import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Pink Background (pt-br), translated from the English PinkBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function PinkBackgroundGuidePtBr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fundo rosa: mostre em tela cheia ou baixe"}>
        <Table
          caption={"Como usar esta página"}
          head={["Você quer", "Faça isto"]}
          rows={[
            ["Encher a tela de rosa", "Toque em Tela cheia, toque duas vezes na prévia ou aperte F"],
            ["Escolher um tom de rosa", "Escolha um no menu Tom, como Rosa-choque, Rosa bebê ou Rosa pastel"],
            ["Salvar como imagem", "Toque em Baixar PNG e escolha um tamanho"],
            ["Dar um fundo rosa a uma página web", "Toque em Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"A prévia, o download e o CSS usam o tom escolhido. Cada PNG é um fundo rosa liso de uma cor só, sem marca d’água nem cadastro."}</p>
      </Section>
      <Section wide id="wallpaper-heading" title={"Fundo rosa como papel de parede de celular e computador"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Escolha seu tom no menu Tom."}</li>
          <li>{"Toque em Baixar PNG e escolha Celular (1080 × 2400), ou 1080p ou 4K para um computador."}</li>
          <li>{"Defina como papel de parede rosa nas configurações de tela ou de papel de parede do aparelho."}</li>
        </ol>
      </Section>
      <Section wide id="shades-heading" title={"Tons de fundo rosa: choque, bebê e claro"}>
        <Table
          caption={"Tons de rosa no menu Tom"}
          head={["Tom", "Hex", "Aparência"]}
          rows={[
            ["Rosa (padrão)", '#F472B6', "Vivo e quente"],
            ["Rosa-choque", "#FF69B4", "Ousado e divertido"],
            ["Rosa intenso", "#FF1493", "Brilhante, quase magenta"],
            ["Rosa bebê", '#F4C2C2', "Suave e delicado"],
            ["Rosa pastel", "#FFD1DC", "Claro e relaxante"],
          ]}
        />
        <p className={p}>
          {"Para uma página ainda mais clara, o "}<Link href="/backgrounds/light-pink-background" className={link}>{"fundo rosa-claro"}</Link>{' '}
          {"tem seu próprio conjunto de tons suaves."}</p>
      </Section>
      <Section wide id="aesthetic-heading" title={"Fundo rosa aesthetic: visuais fofos e suaves"}>
        <ul className={ul}>
          <li>{"Para um fundo rosa aesthetic e fofo de uma cor só, escolha Rosa bebê, Rosa pastel ou Rosa blush."}</li>
          <li>
            {"Para um rosa que se mistura com pêssego ou lavanda, escolha o estilo Algodão-doce ou Sonho de pêssego no"}{' '}
            <Link href="/backgrounds/aesthetic-background" className={link}>{"Fundo estético"}</Link>{"."}</li>
        </ul>
      </Section>
      <Section wide id="images-heading" title={"Imagens e designs de fundo rosa em HD"}>
        <p className={p}>
          {"Todos os fundos rosa baixam como PNG sem perdas, nítidos em qualquer tamanho: 1080p HD, 2K, 4K, Celular ou um tamanho personalizado até 8192 × 8192 para stories, banners e slides. Adicione seu próprio texto ou formas em qualquer app de design."}</p>
      </Section>
    </div>
  )
}
