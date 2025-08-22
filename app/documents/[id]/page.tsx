"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { useParams } from "next/navigation";

export default function DocumentDetail() {
  const { id } = useParams<{ id: string }>();
  const [doc, setDoc] = useState<any>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch(`/documents/${id}`)
      .then(setDoc)
      .catch((e) => setError(e.message));
  }, [id]);

  if (error) return <p className="text-red-500">{error}</p>;
  if (!doc) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="text-xl font-bold">{doc.title}</h1>
      <p>{doc.content}</p>
    </div>
  );
}
