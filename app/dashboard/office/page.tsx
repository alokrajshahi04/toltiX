import Link from "next/link";
import { rooms } from "@/lib/rooms";

export default function OfficeDirectory() {
  return (
    <section>
      <h1 className="text-3xl font-bold font-outfit">Virtual Office</h1>
      <p className="my-4 text-space-300">Choose a sample space to explore the floor plan. No camera or microphone needed.</p>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {rooms.map(room => (
          <Link key={room.id} href={"/dashboard/office/" + room.id}
            className="block rounded-2xl border border-space-700 bg-space-800 p-5 hover:border-cosmic-teal focus-visible:border-cosmic-teal">
            <p className="text-xs uppercase tracking-widest text-cosmic-teal">{room.type}</p>
            <h2 className="my-2 text-xl font-semibold">{room.name}</h2>
            <p className="text-sm text-space-300">{room.users} / {room.maxUsers} demo seats</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
