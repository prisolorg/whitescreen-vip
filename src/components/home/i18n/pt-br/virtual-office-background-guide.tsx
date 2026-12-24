import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Office Background for Zoom (pt-br), translated from the English VirtualOfficeBackgroundGuide: same sections, ids, tables and links.
 * Only text differs; link paths stay English and the Link shim localizes them.
 */
export function VirtualOfficeBackgroundGuidePtBr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title={"Fundo de escritório para Zoom: baixe e adicione"}>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>{"Escolha uma cor no menu Estilo, como Ardósia, Madeira quente ou Estúdio marinho."}</li>
          <li>{"Toque em Baixar PNG e escolha 1080p. Ele combina com o formato 16:9 da imagem de uma webcam."}</li>
          <li>{"No seu app de vídeo, abra as configurações de fundo, adicione uma imagem e selecione o PNG."}</li>
        </ol>
        <p className={p}>
          {"Este fundo de escritório para Zoom é um cenário de estúdio limpo, não a foto de um cômodo: um halo de luz suave atrás da sua cabeça que escurece nas bordas. Sem estantes, plantas ou janelas, o fundo virtual não tem nada para recortar em volta do cabelo e dos ombros, então fica limpo na chamada."}</p>
      </Section>
      <Section wide id="virtual-heading" title={"Fundo de escritório virtual para Zoom, Teams e Meet"}>
        <p className={p}>
          {"O mesmo PNG funciona como fundo de escritório virtual em qualquer app que deixe você enviar sua própria imagem, incluindo Teams e Google Meet. Para bordas mais limpas, sente-se diante de uma parede lisa com luz no rosto; um"}{' '}
          <Link href="/backgrounds/green-screen-background" className={link}>{"Fundo de tela verde"}</Link> {"atrás de você dá o recorte mais preciso."}</p>
      </Section>
      <Section wide id="professional-heading" title={"Fundo de escritório profissional para reuniões no Zoom"}>
        <Table
          caption={"Estilos no menu Estilo"}
          head={["Estilo", "Aparência", "Ideal para"]}
          rows={[
            ["Ardósia (padrão)", "Cinza-carvão, centro suave", "Reuniões formais, entrevistas"],
            ["Cinza suave", "Cinza-claro", "Chamadas claras e amigáveis"],
            ["Madeira quente", "Marrom quente, como uma sala revestida de madeira", "Chamadas com clientes, escritório aconchegante"],
            ["Estúdio marinho", "Azul profundo", "Reuniões corporativas e financeiras"],
            ["Verde-floresta", "Verde suave", "Chamadas de equipe tranquilas"],
            ["Ameixa", "Roxo suave", "Trabalho criativo"],
          ]}
        />
        <ul className={ul}>
          <li>{"Para uma entrevista de emprego ou fundo formal, Ardósia ou Estúdio marinho são os mais sérios."}</li>
          <li>{"Use uma roupa de cor diferente do fundo, para a borda em volta de você ficar nítida."}</li>
        </ul>
      </Section>
      <Section wide id="home-heading" title={"Fundo de home office para Zoom"}>
        <p className={p}>
          {"Trabalha em casa? Este fundo de escritório para Zoom esconde a roupa lavada, a cozinha e o corredor atrás de você. A luz faz a maior diferença no realismo: coloque uma luminária ou janela à sua frente, ou use a"}{' '}
          <Link href="/zoom-lighting" className={link}>{"Luz para Videochamadas"}</Link> {"numa segunda tela para iluminar o rosto."}</p>
      </Section>
      <Section wide id="free-heading" title={"Fundo de escritório HD grátis para Zoom"}>
        <p className={p}>
          {"Cada estilo baixa grátis como PNG sem perdas, sem cadastro nem marca d’água: 1080p HD, 2K, 4K ou um tamanho personalizado até 8192 × 8192. Toque em Copiar CSS para usar o mesmo cenário de escritório numa página web."}</p>
      </Section>
    </div>
  )
}
