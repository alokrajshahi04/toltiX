import Link from "next/link";

export default function DemoEntry() {
  return (
    <main className="min-h-screen grid place-items-center p-5">
      <section className="max-w-md rounded-3xl border border-space-700 p-7 bg-space-800">
        <p className="text-sm text-cosmic-teal">Tolti Labs · workspace preview</p>
        <h1 className="mt-4 text-3xl font-bold">Try the office without an account</h1>
        <p className="my-5 text-space-300">Explore sample rooms or track time locally. No password, camera, microphone or live team connection.</p>
        <Link className="inline-block rounded-xl bg-cosmic-teal px-5 py-3 font-semibold text-space-900" href="/dashboard">Open demo workspace</Link>
        <Link className="block mt-5 text-sm underline" href="/">Back home</Link>
      </section>
    </main>
  );
}
