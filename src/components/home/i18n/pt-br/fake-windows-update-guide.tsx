import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Atualização Falsa Windows 10 (português do Brasil). Traduzido do guia em inglês, com termos de busca brasileiros:
 * tela de atualização falsa do Windows → pegadinha → outros sistemas → atualização real travada.
 * Os botões têm os mesmos nomes da interface em português da ferramenta.
 */
export function FakeWindowsUpdateGuidePtBr() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title="Atualização Falsa Windows: cinco versões">
        <p className={p}>
          Escolha o visual em Versão do Windows, no cartão de ajustes. Cada um recria uma tela de atualização real da sua época, e nada é baixado nem instalado.
        </p>
        <ul className={ul}>
          <li>Windows 11: anel branco girando, &quot;Trabalhando nas atualizações&quot; e a porcentagem embaixo.</li>
          <li>Windows 10: seis pontinhos girando e &quot;Não desligue o PC. Isso vai demorar um pouco.&quot;</li>
          <li>Windows 7: fundo azul, &quot;Configurando atualizações do Windows&quot; e &quot;Não desligue o computador.&quot;</li>
          <li>XP: a tela azul de instalação com barra em blocos e mensagens de instalação.</li>
          <li>Inicialização XP: o logo no preto com três blocos azuis deslizando. Não tem porcentagem, então Pausar só para os blocos.</li>
        </ul>
      </Section>

      <Section wide id="prank-heading" title="Pegadinha com a Atualização Falsa Windows: como montar">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Escolha a versão do Windows igual à do computador da pessoa.</li>
          <li>Ajuste Duração da atualização e Começar em: por exemplo 60 min a partir de 10%, ou 10 min a partir de 80% para terminar rápido.</li>
          <li>Clique em Tela cheia ou aperte F. O cursor some quando o mouse fica parado.</li>
          <li>Saia de perto e deixe a porcentagem subir. Para uma reviravolta, toque em Ativar pegadinha de BSOD.</li>
          <li>Aperte Esc para encerrar. Nada é alterado no computador.</li>
        </ol>
        <Table
          caption="Ajustes da atualização falsa"
          head={['Ajuste', 'O que faz']}
          rows={[
            ['Versão do Windows', '11, 10, 7, instalação XP ou inicialização XP'],
            ['Duração da atualização', 'De 5 a 120 minutos de 0 a 100%; o padrão é 30'],
            ['Começar em', 'A primeira porcentagem, de 0 a 90%; o padrão é 10%'],
            ['Pausar / Continuar', 'Congela a porcentagem para parecer travada'],
            ['Reiniciar', 'Recomeça a partir do seu valor inicial'],
            ['Ativar pegadinha de BSOD', 'Troca a atualização por uma tela azul; Restaurar atualização traz de volta'],
          ]}
        />
        <p className={p}>Ao chegar a 100% a tela fica parada três segundos e recomeça, então a atualização nunca termina.</p>
        <p className={p}>
          Quer só o travamento? Use a <Link href="/fake-blue-screen-of-death" className={link}>tela azul da morte falsa</Link> ou trinque o
          vidro com o <Link href="/broken-screen" className={link}>efeito tela quebrada</Link>.
        </p>
      </Section>

      <Section wide id="systems-heading" title="Atualização Falsa Windows e outros sistemas">
        <Table
          caption="Telas de atualização falsa para cada sistema"
          head={['Sistema', 'Tela de atualização falsa']}
          rows={[
            ['Windows 11, 10, 7, XP', 'Esta página: seletor de versão do Windows'],
            ['Mac', <Link key="mac" href="/fake-mac-update" className={link}>Atualização falsa Mac</Link>],
            ['Chromebook', <Link key="cros" href="/fake-chrome-os-update" className={link}>Atualização falsa Chrome OS</Link>],
            ['Ubuntu / Linux', <Link key="ub" href="/fake-ubuntu-update" className={link}>Atualização falsa Ubuntu</Link>],
            ['Android', <Link key="and" href="/fake-android-update" className={link}>Atualização falsa Android</Link>],
          ]}
        />
      </Section>

      <Section wide id="real-heading" title="Atualização Falsa Windows ou uma real travada?">
        <p className={p}>
          Se uma tela real de atualização ou de carregamento do Windows parece travada, esta página não resolve, mas estes passos
          costumam ajudar:
        </p>
        <ul className={ul}>
          <li>Dê tempo. Atualizações grandes podem ficar muito tempo na mesma porcentagem.</li>
          <li>Observe a atividade do disco. Uma luz do disco piscando indica que ainda está trabalhando.</li>
          <li>Só em último caso, segure o botão de ligar para reiniciar. O Windows costuma desfazer sozinho uma atualização que falhou.</li>
        </ul>
      </Section>
    </div>
  )
}
