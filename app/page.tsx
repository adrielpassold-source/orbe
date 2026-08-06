import BalanceCard from "@/components/dashboard/BalanceCard";
import RecentTransactions from "@/components/dashboard/RecentTransactions";
import SpendingInsights from "@/components/dashboard/SpendingInsights";
import SummaryCards from "@/components/dashboard/SummaryCards";

export default function Home() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-5 pb-12 pt-10 sm:px-8 sm:pt-14 lg:px-10">

      <header className="mb-8 flex items-end justify-between gap-5">

        <div>
          <p className="text-sm font-medium text-slate-500">
            Seu espaço financeiro
          </p>

          <h1 className="mt-1 text-3xl font-semibold tracking-[-0.04em] text-[#234E70] sm:text-4xl">
            Orbe
          </h1>
        </div>

        <p className="hidden max-w-52 text-right text-sm leading-5 text-slate-500 sm:block">
          Clareza para decidir melhor todos os dias.
        </p>

      </header>

      <div className="space-y-5 sm:space-y-6">

        <BalanceCard />

        <SummaryCards />

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(21rem,0.75fr)] lg:items-start">

          <RecentTransactions />

          <SpendingInsights />

        </div>

      </div>

    </main>
  );
}