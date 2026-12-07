import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";

export default function PrivacyPage() {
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
            <Shield className="w-4 h-4" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Política de Privacidade</h1>
          <p className="text-xs text-muted-light dark:text-muted-dark">
            Última atualização: Novembro de 2026
          </p>
        </div>

        <div className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-2xl p-6 sm:p-8 space-y-6 text-xs leading-relaxed text-muted-light dark:text-muted-dark">
          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-foreground-light dark:text-foreground-dark">
              1. Informações Coletadas
            </h2>
            <p>
              O B3 Stock Monitor coleta exclusivamente os dados necessários para o funcionamento dos alertas de cotação: seu endereço de e-mail (fornecido via autenticação do Google ou e-mail/senha) e os tickers de ativos e limites de preço cadastrados para monitoramento.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-foreground-light dark:text-foreground-dark">
              2. Uso das Informações
            </h2>
            <p>
              Seus dados são utilizados com o único propósito de verificar cotações e disparar notificações transacionais de e-mail quando as condições configuradas forem atingidas. Não comercializamos, compartilhamos ou repassamos seus dados a terceiros para fins de marketing ou publicidade.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-foreground-light dark:text-foreground-dark">
              3. Armazenamento e Segurança
            </h2>
            <p>
              Os dados são armazenados em infraestrutura segura com isolamento por usuário (Row Level Security no PostgreSQL via Supabase). Chaves de API pessoais de terceiros informadas opcionalmente são armazenadas em banco protegido e acessadas exclusivamente durante a execução dos disparos solicitados.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-foreground-light dark:text-foreground-dark">
              4. Exclusão de Dados
            </h2>
            <p>
              Você pode remover qualquer alerta de ativo a qualquer momento na interface do painel. Ao excluir um ativo ou encerrar sua conta, os dados correspondentes são excluídos imediatamente do banco de dados.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

