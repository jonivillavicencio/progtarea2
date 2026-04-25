import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 dark:bg-black">

      <main className="flex flex-col items-center justify-center text-center gap-6 p-10">

        <h1 className="text-4xl font-bold text-black dark:text-white">
          📒 App de Notas
        </h1>

        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-md">
          Bienvenido a tu aplicación de notas. Aquí podés crear, ver y gestionar todas tus notas de forma sencilla.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mt-6">

          <Link
            href="/notes"
            className="px-6 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          >
            Ver Notas
          </Link>

          <Link
            href="/notes/create"
            className="px-6 py-3 rounded-lg bg-green-600 text-white hover:bg-green-700"
          >
            Crear Nota
          </Link>

          <Link
            href="/contact"
            className="px-6 py-3 rounded-lg bg-gray-800 text-white hover:bg-gray-900"
          >
            Contacto
          </Link>

        </div>

      </main>

    </div>
  );
}