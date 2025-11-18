"use client";

import { Profile } from "@/models/profile.schema";

export default function ProfileCard({ profile }: { profile: Profile }) {
  return (
    <div style={{ padding: 16, border: "1px solid #ddd", borderRadius: 8 }}>
      <h3>{profile.name}</h3>
      <p>{profile.role}</p>
      <ul>
        {profile.products.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </div>
  );
}

