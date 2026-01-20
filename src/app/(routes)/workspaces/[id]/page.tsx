"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, FileCode, Plus } from "lucide-react";
import { useStore } from "@/lib/store";
import { DIAGRAM_TYPES, type DiagramType } from "@/lib/types";
import { LoadingState } from "@/components/shared/LoadingState";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function WorkspaceDashboard() {
  const params = useParams();
  const workspaceId = params.id as string;

  const workspaces = useStore((state) => state.workspaces);
  const currentWorkspace = useStore((state) => state.currentWorkspace);
  const selectWorkspace = useStore((state) => state.selectWorkspace);
  const loadWorkspaces = useStore((state) => state.loadWorkspaces);
  const diagrams = useStore((state) => state.diagrams);
  const createDiagram = useStore((state) => state.createDiagram);
  const isLoading = useStore((state) => state.isLoading);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newDiagramName, setNewDiagramName] = useState("");
  const [newDiagramType, setNewDiagramType] = useState<DiagramType>("SEQUENCE");

  useEffect(() => {
    if (workspaces.length === 0) {
      loadWorkspaces();
    }
  }, [workspaces.length, loadWorkspaces]);

  useEffect(() => {
    if (workspaceId && workspaces.length > 0) {
      selectWorkspace(workspaceId);
    }
  }, [workspaceId, workspaces.length, selectWorkspace]);

  const handleCreateDiagram = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newDiagramName.trim()) return;

    const diagram = await createDiagram(
      workspaceId,
      newDiagramName,
      newDiagramType
    );
    if (diagram) {
      setIsModalOpen(false);
      setNewDiagramName("");
    }
  };

  if (!currentWorkspace && isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen px-4">
        <LoadingState />
      </div>
    );
  }

  if (!currentWorkspace && !isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <h1 className="text-2xl font-bold">Workspace not found</h1>
        <Link href="/workspaces" className="text-blue-500 hover:underline">
          Back to Workspaces
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-4 sm:px-6 lg:px-8 py-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            href="/workspaces"
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          >
            <ArrowLeft className="h-5 w-5 text-gray-500" />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              {currentWorkspace?.name}
            </h1>
            <p className="text-sm text-gray-500">Workspace Dashboard</p>
          </div>
        </div>
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white w-full sm:w-auto">
              <Plus className="h-4 w-4 mr-2" />
              New Diagram
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Diagram</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreateDiagram} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="name">Diagram Name</Label>
                <Input
                  id="name"
                  value={newDiagramName}
                  onChange={(event) => setNewDiagramName(event.target.value)}
                  placeholder="e.g., Login Flow"
                  autoFocus
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Type</Label>
                <Select
                  value={newDiagramType}
                  onValueChange={(value) => setNewDiagramType(value as DiagramType)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a diagram type" />
                  </SelectTrigger>
                  <SelectContent>
                    {DIAGRAM_TYPES.map((type) => (
                      <SelectItem key={type.code} value={type.code}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={!newDiagramName.trim() || isLoading}
                >
                  {isLoading ? "Creating..." : "Create Diagram"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </header>

      <main className="px-4 py-6 sm:px-6 lg:px-8 sm:py-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {diagrams.map((diagram) => (
            <Link
              key={diagram.id}
              href={`/workspaces/${workspaceId}/editor/${diagram.id}`}
            >
              <Card className="hover:border-blue-500 transition-colors cursor-pointer group h-full">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <div className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-md flex items-center justify-center group-hover:bg-blue-50 dark:group-hover:bg-blue-900/10 transition-colors w-full mb-2">
                    <FileCode className="h-8 w-8 text-gray-400 group-hover:text-blue-500" />
                  </div>
                </CardHeader>
                <div className="px-6 pb-4">
                  <CardTitle className="text-base font-semibold truncate mb-1">
                    {diagram.title}
                  </CardTitle>
                  <CardDescription className="flex items-center justify-between">
                    <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-gray-600 dark:text-gray-400">
                      {DIAGRAM_TYPES.find((type) => type.code === diagram.type)
                        ?.label || diagram.type}
                    </span>
                    <span className="text-xs text-gray-400">
                      v{diagram.version}
                    </span>
                  </CardDescription>
                </div>
              </Card>
            </Link>
          ))}

          {diagrams.length === 0 && (
            <div className="col-span-full py-20 text-center text-gray-500 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-lg">
              <p>No diagrams yet.</p>
              <button
                onClick={() => setIsModalOpen(true)}
                className="text-blue-500 hover:underline mt-2"
              >
                Create your first diagram
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
