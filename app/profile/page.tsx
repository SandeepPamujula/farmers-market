import { Profile } from "@/models/profile.schema";

export default async function ProfilePage() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/profile`, {
    cache: "no-store",
  });
  const json = await res.json();
  const profile: Profile = json.data;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Profile</h1>
      <pre className="bg-gray-100 p-3 mt-4 rounded">
        {JSON.stringify(profile, null, 2)}
      </pre>
    </div>
  );
}

