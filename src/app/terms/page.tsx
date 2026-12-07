import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#09090B] text-foreground-light dark:text-foreground-dark py-12 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-muted-light dark:text-muted-dark hover:text-foreground-light dark:hover:text-foreground-dark transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Voltar ao início</span>
        </Link>

        <div className="space-y-2">
          <div className="w-9 h-9 rounded-xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark flex items-center justify-center text-foreground-light dark:text-foreground-dark mb-4">
            <FileText className="w-4 h-4" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Termos de Uso</h1>
          <p className="text-xs text-muted-light dark:text-muted-dark">
            Última atualização: Novembro de 2026
          </p>
        </div>

        <div className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-2xl p-6 sm:p-8 space-y-6 text-xs leading-relaxed text-muted-light dark:text-muted-dark">
          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-foreground-light dark:text-foreground-dark">
              1. Finalidade do Serviço
            </h2>
            <p>
              O B3 Stock Monitor é uma ferramenta pessoal e privada desenvolvida para automação de alertas e monitoramento de cotações públicas de mercado da B3 (Brasil, Bolsa, Balcão).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-foreground-light dark:text-foreground-dark">
              2. Natureza Informativa (Não é Recomendação de Investimento)
            </h2>
            <p>
              As notificações emitidas pelo sistema têm caráter estritamente informativo e pessoal. Nenhuma informação transmitida por este aplicativo constitui consultoria, assessoria financeira, recomendação de compra ou venda de quaisquer valores mobiliários ou ativos financeiros.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-foreground-light dark:text-foreground-dark">
              3. Dados de Mercado e Latência
            </h2>
            <p>
              As cotações são fornecidas por APIs de terceiros e estão sujeitas a eventuais latências típicas de fontes públicas de cotações em dias de pregão. O sistema não se responsabiliza por atrasos, falhas em provedores de telecomunicações ou decisões de investimento tomadas com base nas informações recebidas.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-foreground-light dark:text-foreground-dark">
              4. Uso Responsável
            </h2>
            <p>
              O usuário concorda em utilizar a ferramenta em conformidade com as leis vigentes e sem sobrecarregar propositalmente as interfaces públicas ou serviços compartilhados.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

