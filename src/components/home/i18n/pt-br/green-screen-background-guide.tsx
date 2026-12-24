import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Green Screen Background (pt-br), translated from the English GreenScreenBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function GreenScreenBackgroundGuidePtBr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fundo de tela verde: mostre ou baixe"}>
        <Table
          caption={"Como usar esta página"}
          head={["Você quer", "Faça isto"]}
          rows={[
            ["Transformar uma tela em tela verde", "Toque em Tela cheia, toque duas vezes na prévia ou aperte F (Esc para sair)"],
            ["Escolher o verde", "Escolha Verde digital (#00FF00) ou Verde chroma (#00B140) no menu Tom"],
            ["Uma imagem verde para edição de vídeo", "Toque em Baixar PNG: 1080p, 2K, 4K, Celular (1080 × 2400) ou um tamanho personalizado"],
            ["Uma página web ou overlay verde", "Toque em Copiar CSS"],
          ]}
        />
        <p className={p}>
          {"Um fundo de tela verde, também chamado de fundo verde ou fundo chroma key, é um verde uniforme que programas de vídeo conseguem detectar e substituir. O Verde digital é o mais claro e funciona melhor na tela e na edição; o Verde chroma é o verde mais escuro dos tecidos e tintas de estúdio. O download é um PNG grátis e sem perdas do verde exato, sem marca d’água."}</p>
      </Section>
      <Section wide id="backgrounds-heading" title={"Fundos para colocar atrás de você com tela verde"}>
        <p className={p}>
          {"Depois de remover o fundo de tela verde, você precisa de uma imagem para mostrar no lugar. Cada imagem da"}{' '}
          <Link href="/backgrounds" className={link}>{"Biblioteca de fundos"}</Link> {"baixa grátis como PNG para colocar atrás de você:"}</p>
        <ul className={ul}>
          <li>
            {"Fundo de tela verde de escritório: o "}<Link href="/backgrounds/virtual-office" className={link}>{"Fundo de escritório para Zoom"}</Link>{", em ardósia, madeira quente ou azul-marinho."}</li>
          <li>
            {"Fundos de tela verde estilosos: o brilho do "}<Link href="/backgrounds/neon-background" className={link}>{"Fundo neon"}</Link> {"ou um degradê vivo."}</li>
          <li>{"Simples e limpo: qualquer cor lisa, como branco, bege ou cinza-escuro."}</li>
        </ul>
        <p className={p}>
          {"No seu app de vídeo ou streaming, ative a opção de tela verde ou chroma key, escolha o verde e depois a imagem."}{' '}
          <Link href="/glossary/chroma-key" className={link}>{"Chroma key"}</Link> {"explica como funciona a remoção do fundo."}</p>
      </Section>
      <Section wide id="backdrop-heading" title={"Usar uma TV ou monitor como fundo de tela verde"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Coloque uma TV, monitor ou tablet atrás de um produto pequeno ou atrás da sua cabeça e ombros."}</li>
          <li>{"Abra esta página nele e mostre o fundo de tela verde em tela cheia em Verde digital."}</li>
          <li>{"Ilumine o objeto pela frente e afaste-o um pouco da tela, para a luz verde não refletir nele."}</li>
          <li>{"Evite roupas e acessórios verdes; senão, use a "}<Link href="/blue-screen" className={link}>{"Tela Azul"}</Link> {"no lugar."}</li>
        </ol>
        <p className={p}>
          {"Uma tela verde do tamanho de um monitor serve para close-ups, fotos de produtos e enquadramento de webcam; para uma cena de corpo inteiro, você ainda precisa de um tecido grande ou de uma parede."}</p>
      </Section>
    </div>
  )
}
