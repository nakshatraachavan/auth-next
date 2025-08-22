"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { useRouter } from "next/navigation";

type Document = { id: string; title: string; content: string };

export default function DocumentsPage() {
  const [docs, setDocs] = useState<Document[]>([]);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    apiFetch("/documents")
      .then(setDocs)
      .catch((e) => setError(e.message));
  }, []);

  async function handleDelete(id: string) {
    if (!confirm("Delete?")) return;
    try {
      await apiFetch(`/documents/${id}`, { method: "DELETE" });
      setDocs(docs.filter((d) => d.id !== id));
    } catch (e: any) {
      alert(e.message);
    }
  }

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Documents</h1>
      <button
        onClick={() => router.push("/documents/new")}
        className="bg-blue-500 text-white px-3 py-1 rounded"
      >
        New Document
      </button>
      {error && <p className="text-red-500">{error}</p>}
      <ul className="mt-4">
        {docs.map((doc) => (
          <li key={doc.id} className="border p-2 mb-2">
            <strong>{doc.title}</strong>
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => router.push(`/documents/${doc.id}`)}
                className="text-blue-500"
              >
                View
              </button>
              <button
                onClick={() => handleDelete(doc.id)}
                className="text-red-500"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
        {docs.length === 0 && <p>No documents yet.</p>}
      </ul>
    </div>
  );
}
