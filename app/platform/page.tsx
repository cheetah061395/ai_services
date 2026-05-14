import { PlatformAuditForm } from "@/components/PlatformAuditForm";

export default function PlatformPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-16 text-white" style={{ fontFamily: 'Roboto, Arial, sans-serif' }}>
      <section className="mx-auto flex max-w-5xl flex-col gap-12">
        <div>
          <p className="mb-3 text-xl font-medium text-white/70 sm:text-2xl">
            AI Search
          </p>
          <h1 className="max-w-4xl text-5xl font-medium leading-tight sm:text-7xl">
            Win Your Category
          </h1>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-md border border-white/15 p-6">
            <h2 className="text-3xl font-medium">AEO Infra Audit</h2>
            <PlatformAuditForm />
          </section>

          <section className="rounded-md border border-white/15 p-6">
            <h2 className="text-3xl font-medium">Prompt Dominance</h2>
          </section>
        </div>
      </section>
    </main>
  );
}
