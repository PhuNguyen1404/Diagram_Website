"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2, Save } from "lucide-react";
import { PlantUMLEditor } from "@/components/diagram/PlantUMLEditor";
import { LoadingState } from "@/components/shared/LoadingState";
import { useStore } from "@/lib/store";
import { getDiagramType } from "@/lib/types";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function DiagramEditorPage() {
  const params = useParams();
  const router = useRouter();
  const workspaceId = params.id as string;
  const diagramId = params.diagramId as string;

  const selectDiagram = useStore((state) => state.selectDiagram);
  const currentDiagram = useStore((state) => state.currentDiagram);
  const saveDiagram = useStore((state) => state.saveDiagram);
  const isLoading = useStore((state) => state.isLoading);
  const diagrams = useStore((state) => state.diagrams);
  const loadDiagrams = useStore((state) => state.loadDiagrams);

  const [code, setCode] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  useEffect(() => {
    if (workspaceId && diagrams.length === 0) {
      loadDiagrams(workspaceId);
    }
  }, [workspaceId, diagrams.length, loadDiagrams]);

  useEffect(() => {
    if (diagramId) {
      selectDiagram(diagramId);
    }
  }, [diagramId, selectDiagram]);

  useEffect(() => {
    if (currentDiagram) {
      setCode(currentDiagram.content);
    }
  }, [currentDiagram]);

  const handleCodeChange = (newCode: string) => {
    setCode(newCode);
    setHasUnsavedChanges(true);
  };

  const handleSave = async () => {
    if (!currentDiagram) return;
    setIsSaving(true);
    await saveDiagram(currentDiagram.id, code);
    setIsSaving(false);
    setHasUnsavedChanges(false);
  };

  if (!currentDiagram) {
    return (
      <div className="flex items-center justify-center min-h-screen px-4">
        <LoadingState
          title="Loading..."
          subtitle="Your workspace is about to begin"
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-950">
      <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-4 py-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between shrink-0">
        <div className="flex items-start gap-3 sm:items-center sm:gap-4">
          <Link
            href={`/workspaces/${workspaceId}`}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          >
            <ArrowLeft className="h-5 w-5 text-gray-500" />
          </Link>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-base sm:text-lg font-bold text-gray-900 dark:text-gray-100">
                {currentDiagram.title}
              </h1>
              <span className="text-xs px-2 py-0.5 bg-gray-100 dark:bg-gray-800 rounded-full text-gray-600 dark:text-gray-400">
                {getDiagramType(currentDiagram.type)?.label || currentDiagram.type}
              </span>
            </div>
            <p className="text-xs text-gray-500">
              v{currentDiagram.version} •{" "}
              {hasUnsavedChanges ? "Unsaved changes" : "Saved"}
            </p>
          </div>
        </div>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
          <Select
            value={currentDiagram.id}
            onValueChange={(newId) => {
              if (hasUnsavedChanges) {
                if (!confirm("You have unsaved changes. Are you sure you want to switch diagrams?")) {
                  return;
                }
              }
              router.push(`/workspaces/${workspaceId}/editor/${newId}`);
            }}
          >
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder="Select diagram" />
            </SelectTrigger>
            <SelectContent>
              {diagrams.map((diagram) => (
                <SelectItem key={diagram.id} value={diagram.id}>
                  {diagram.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            onClick={handleSave}
            disabled={!hasUnsavedChanges || isSaving}
            className="bg-blue-600 hover:bg-blue-700 text-white w-full sm:w-auto"
          >
            {isSaving ? (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : (
              <Save className="h-4 w-4 mr-2" />
            )}
            Save
          </Button>
        </div>
      </header>

      <div className="flex-1 overflow-hidden">
        <PlantUMLEditor initialCode={code} onCodeChange={handleCodeChange} />
      </div>
    </div>
  );
}
