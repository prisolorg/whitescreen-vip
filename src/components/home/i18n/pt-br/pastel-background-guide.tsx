import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Pastel Background (pt-br), translated from the English PastelBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function PastelBackgroundGuidePtBr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fundo pastel: mostre em tela cheia ou baixe"}>
        <Table
          caption={"Como usar esta página"}
          head={["Você quer", "Faça isto"]}
          rows={[
            ["Encher a tela de pastel", "Toque em Tela cheia, toque duas vezes na prévia ou aperte F (Esc para sair)"],
            ["Escolher um mix pastel", "Escolha um no menu Estilo, como Mix azul bebê ou Céu rosado"],
            ["Salvar como imagem", "Toque em Baixar PNG: 1080p, 2K, 4K, Celular (1080 × 2400) ou um tamanho personalizado"],
            ["Dar um fundo pastel a uma página web", "Toque em Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"Cada fundo pastel é uma mistura diagonal suave de três cores claras. A prévia, o download e o CSS seguem o estilo escolhido, e cada PNG é grátis, sem perdas e sem marca d’água. Texto cinza-escuro ou azul-marinho fica legível por cima, então um fundo pastel é fácil de usar em planners, convites, slides e papéis de parede."}</p>
      </Section>
      <Section wide id="colors-heading" title={"Cores e mixes de fundo pastel"}>
        <Table
          caption={"Estilos pastel no menu Estilo"}
          head={["Estilo", "Cores pastel", "Clima"]}
          rows={[
            ["Mix menta (padrão)", "Menta, lavanda, pêssego", "Fresco e equilibrado"],
            ["Mix azul bebê", "Azul bebê, lilás, rosa blush", "Calmo e leve"],
            ["Limão e menta", "Limão, menta, azul-claro", "Claro e ensolarado"],
            ["Pêssego e lilás", "Pêssego, lilás, verde-água", "Quente e delicado"],
            ["Céu rosado", "Rosa pastel, creme, azul empoeirado", "Suave e fofo"],
          ]}
        />
        <p className={p}>
          {"Cores pastel são tons misturados com muito branco: claros, mas pouco saturados. Cada fundo pastel abaixo mistura três delas num só fundo cor pastel. Para um fundo pastel colorido com mais rosa, experimente o estilo Algodão-doce ou Sonho de pêssego no"}{' '}
          <Link href="/backgrounds/aesthetic-background" className={link}>{"Fundo estético"}</Link>{"."}</p>
      </Section>
      <Section wide id="plain-heading" title={"Fundo pastel liso de uma cor só"}>
        <p className={p}>{"Quer um fundo pastel liso, sem mistura? Estes tons únicos ficam nas páginas de cores lisas:"}</p>
        <ul className={ul}>
          <li>
            {"Rosa pastel ou Rosa bebê no "}<Link href="/backgrounds/pink-background" className={link}>{"Fundo rosa"}</Link>
          </li>
          <li>
            {"Amarelo pastel ou Amarelo-claro no "}<Link href="/backgrounds/yellow-background" className={link}>{"Fundo amarelo"}</Link>
          </li>
          <li>
            {"Lavanda ou Lilás no "}<Link href="/backgrounds/purple-background" className={link}>{"Fundo roxo"}</Link>
          </li>
          <li>
            {"Azul bebê ou Azul-céu no "}<Link href="/backgrounds/blue-background" className={link}>{"Fundo azul"}</Link>
          </li>
        </ul>
      </Section>
    </div>
  )
}
