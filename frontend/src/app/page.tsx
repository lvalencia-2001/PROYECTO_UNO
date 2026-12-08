
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 p-8 text-slate-900">
      <div className="mx-auto max-w-6xl">

        {/* Encabezado principal */}
        <header className="rounded-xl bg-slate-900 p-8 text-white">
          <p className="text-sm text-slate-300">
            Plataforma de operaciones técnicas
          </p>

          <h1 className="mt-2 text-4xl font-bold">
            LOMAX - UNO
          </h1>

          <p className="mt-3 text-slate-300">
            RF-01 | Planificación y reporte de rutas
          </p>
        </header>

        {/* Estado del sistema */}
        <section className="mt-6 rounded-xl border border-green-200 bg-green-50 p-5">
          <h2 className="font-semibold text-green-800">
            Frontend funcionando correctamente
          </h2>

          <p className="mt-1 text-sm text-green-700">
            Next.js, React y Tailwind CSS están configurados.
          </p>
        </section>

        {/* Módulos del sistema */}
        <section className="mt-8">
          <h2 className="mb-4 text-2xl font-bold">
            Planificación de rutas
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            <article className="rounded-xl bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">
                Técnicos
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Administración de técnicos de campo.
              </p>
            </article>

            <article className="rounded-xl bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">
                Estaciones
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Registro de estaciones y coordenadas.
              </p>
            </article>

            <article className="rounded-xl bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">
                Itinerarios
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Planificación diaria de recorridos.
              </p>
            </article>

            <article className="rounded-xl bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">
                Reportes
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Consulta consolidada de rutas.
              </p>
            </article>

          </div>
        </section>

        {/* Pie de página */}
        <footer className="mt-10 text-center text-sm text-slate-500">
          LOMAX - UNO | Sistema en desarrollo
        </footer>

      </div>
    </main>
  );
}
