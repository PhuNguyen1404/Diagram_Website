"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function CreateWorkspace() {
  const router = useRouter();
  const [name, setName] = useState("");

  const createWorkspace = useStore((state) => state.createWorkspace);
  const isLoading = useStore((state) => state.isLoading);
  const error = useStore((state) => state.error);

  const handleCreate = async () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const workspace = await createWorkspace(trimmed);
    if (workspace) {
      setName("");
      router.push(`/workspaces/${workspace.id}`);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Workspace name"
          className="flex-1"
        />
        <Button onClick={handleCreate} disabled={isLoading || !name.trim()}>
          {isLoading ? "Creating..." : "Create Workspace"}
        </Button>
      </div>
      {error && <p className="text-sm text-red-500 mt-3">{error}</p>}
    </div>
  );
}
