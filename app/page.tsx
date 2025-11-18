import Link from "next/link";

export default function Home() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Farmers Marketplace</h1>
      <Link href="/profile" className="text-blue-600 underline">
        View Profile
      </Link>
    </div>
  );
}

