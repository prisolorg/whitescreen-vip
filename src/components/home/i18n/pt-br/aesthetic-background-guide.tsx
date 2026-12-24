import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Aesthetic Background (pt-br), translated from the English AestheticBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function AestheticBackgroundGuidePtBr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fundo estético: mostre em tela cheia ou baixe"}>
        <Table
          caption={"Como usar esta página"}
          head={["Você quer", "Faça isto"]}
          rows={[
            ["Encher a tela com ele", "Toque em Tela cheia, toque duas vezes na prévia ou aperte F (Esc para sair)"],
            ["Escolher um clima de cor", "Escolha um no menu Estilo, como Névoa lavanda ou Calma sálvia"],
            ["Salvar como imagem", "Toque em Baixar PNG: 1080p, 2K, 4K, Celular (1080 × 2400) ou um tamanho personalizado"],
            ["Usar numa página web", "Toque em Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"Um fundo estético (aesthetic) é uma imagem suave e calma, com cores delicadas e sem detalhes carregados, para que tudo o que você coloca por cima se destaque. Cada um aqui é uma mistura diagonal suave de três cores claras. A prévia, o download e o CSS seguem o estilo escolhido, e cada fundo estético é um PNG grátis e sem perdas, sem marca d’água."}</p>
      </Section>
      <Section wide id="design-heading" title={"Ideias de design de fundo estético"}>
        <Table
          caption={"Estilos no menu Estilo"}
          head={["Estilo", "Cores", "Ideal para"]}
          rows={[
            ["Sonho de pêssego (padrão)", "Pêssego, rosa, azul-pervinca", "Papéis de parede de celular, stories"],
            ["Névoa lavanda", "Lavanda, lilás, azul-céu", "Designs sonhadores e calmos"],
            ["Algodão-doce", "Rosa, rosa blush, azul bebê", "Posts fofos e divertidos"],
            ["Pôr do sol rosado", "Pêssego, orquídea clara, rosa", "Visuais quentes e românticos"],
            ["Calma sálvia", "Sálvia, verde suave, menta", "Designs minimalistas e naturais"],
            ["Rosa vintage", "Rosa antigo, rosa blush, taupe", "Moodboards retrô e suaves"],
          ]}
        />
        <ul className={ul}>
          <li>{"Use texto cinza-escuro, azul-marinho ou ameixa profundo num fundo estético. Texto branco é difícil de ler nessas cores claras."}</li>
          <li>{"Deixe espaço em volta das palavras; é o degradê uniforme que torna um design de fundo estético agradável de ver."}</li>
          <li>
            {"Para cores mais claras, experimente o "}<Link href="/backgrounds/pastel-background" className={link}>{"Fundo pastel"}</Link>{"; para cores mais vivas, o "}<Link href="/backgrounds/gradient-background" className={link}>{"Fundo em degradê"}</Link>{"."}</li>
        </ul>
      </Section>
      <Section wide id="uses-heading" title={"Fundo estético para celular, site ou portfólio"}>
        <p className={p}>
          {"Para a tela vertical de um celular, baixe o fundo estético no tamanho Celular. Para um site, o Copiar CSS dá o degradê como código. Para a capa de um portfólio ou um slide, baixe em 1080p ou 4K e coloque o PNG atrás do seu texto."}</p>
      </Section>
    </div>
  )
}
