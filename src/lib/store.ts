import { create } from "zustand";
import { diagramService, workspaceService } from "@/lib/services/mock";
import type { Diagram, DiagramType, Workspace } from "@/lib/types";

interface AppState {
  workspaces: Workspace[];
  currentWorkspace: Workspace | null;
  diagrams: Diagram[];
  currentDiagram: Diagram | null;
  isLoading: boolean;
  error: string | null;
  loadWorkspaces: () => Promise<void>;
  selectWorkspace: (id: string) => void;
  createWorkspace: (name: string) => Promise<Workspace | null>;
  loadDiagrams: (workspaceId: string) => Promise<void>;
  selectDiagram: (id: string) => void;
  createDiagram: (
    workspaceId: string,
    title: string,
    type: DiagramType
  ) => Promise<Diagram | null>;
  saveDiagram: (id: string, content: string) => Promise<Diagram | null>;
}

const toErrorMessage = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message : fallback;

export const useStore = create<AppState>((set, get) => ({
  workspaces: [],
  currentWorkspace: null,
  diagrams: [],
  currentDiagram: null,
  isLoading: false,
  error: null,

  loadWorkspaces: async () => {
    set({ isLoading: true, error: null });
    try {
      const workspaces = await workspaceService.list();
      set({ workspaces, isLoading: false });
    } catch (error) {
      set({
        error: toErrorMessage(error, "Failed to load workspaces"),
        isLoading: false,
      });
    }
  },

  selectWorkspace: (id) => {
    const workspace = get().workspaces.find((item) => item.id === id) || null;
    set({ currentWorkspace: workspace, currentDiagram: null, diagrams: [] });
    if (workspace) {
      get().loadDiagrams(workspace.id);
    }
  },

  createWorkspace: async (name) => {
    set({ isLoading: true, error: null });
    try {
      const workspace = await workspaceService.create(name);
      set((state) => ({
        workspaces: [...state.workspaces, workspace],
        currentWorkspace: workspace,
        isLoading: false,
      }));
      return workspace;
    } catch (error) {
      set({
        error: toErrorMessage(error, "Failed to create workspace"),
        isLoading: false,
      });
      return null;
    }
  },

  loadDiagrams: async (workspaceId) => {
    set({ isLoading: true, error: null });
    try {
      const diagrams = await diagramService.list(workspaceId);
      set({ diagrams, isLoading: false });
    } catch (error) {
      set({
        error: toErrorMessage(error, "Failed to load diagrams"),
        isLoading: false,
      });
    }
  },

  selectDiagram: (id) => {
    const diagram = get().diagrams.find((item) => item.id === id) || null;
    set({ currentDiagram: diagram });
  },

  createDiagram: async (workspaceId, title, type) => {
    set({ isLoading: true, error: null });
    try {
      const diagram = await diagramService.create(workspaceId, title, type);
      set((state) => ({
        diagrams: [...state.diagrams, diagram],
        currentDiagram: diagram,
        isLoading: false,
      }));
      return diagram;
    } catch (error) {
      set({
        error: toErrorMessage(error, "Failed to create diagram"),
        isLoading: false,
      });
      return null;
    }
  },

  saveDiagram: async (id, content) => {
    set({ isLoading: true, error: null });
    try {
      const updated = await diagramService.update(id, content);
      if (!updated) {
        set({ isLoading: false, error: "Diagram not found" });
        return null;
      }
      set((state) => ({
        diagrams: state.diagrams.map((item) => (item.id === id ? updated : item)),
        currentDiagram: updated,
        isLoading: false,
      }));
      return updated;
    } catch (error) {
      set({
        error: toErrorMessage(error, "Failed to save diagram"),
        isLoading: false,
      });
      return null;
    }
  },
}));
