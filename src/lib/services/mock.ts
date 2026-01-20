import {
  DEFAULT_DIAGRAM_TYPE,
  DIAGRAM_TYPES,
  Diagram,
  DiagramType,
  Workspace,
} from "@/lib/types";

const STORAGE_KEYS = {
    workspaces: "plantuml.workspaces",
    diagrams: "plantuml.diagrams",
};

const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

const readJson = <T>(key: string, fallback: T): T => {
    if (typeof window === "undefined") return fallback;
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    try {
    return JSON.parse(raw) as T;
    } catch {
        return fallback;
    }
};

const writeJson = (key: string, value: unknown) => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(key, JSON.stringify(value));
};

const createId = () => {
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
        return crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

const getDiagramTemplate = (type: DiagramType) => {
    const diagramType = DIAGRAM_TYPES.find((item) => item.code === type);
    return diagramType?.template || DIAGRAM_TYPES[0].template;
};

export const workspaceService = {
    async list() {
        await delay();
    return readJson<Workspace[]>(STORAGE_KEYS.workspaces, []);
    },
  async create(name: string) {
        await delay();
    const workspaces = readJson<Workspace[]>(STORAGE_KEYS.workspaces, []);
        const now = new Date().toISOString();
    const workspace: Workspace = {
            id: createId(),
            name,
            role: "ADMIN",
            createdAt: now,
        };
        const next = [...workspaces, workspace];
        writeJson(STORAGE_KEYS.workspaces, next);
        return workspace;
    },
  async get(id: string) {
        await delay();
    const workspaces = readJson<Workspace[]>(STORAGE_KEYS.workspaces, []);
        return workspaces.find((workspace) => workspace.id === id) || null;
    },
};

export const diagramService = {
  async list(workspaceId: string) {
        await delay();
    const diagrams = readJson<Diagram[]>(STORAGE_KEYS.diagrams, []);
        return diagrams.filter((diagram) => diagram.workspaceId === workspaceId);
    },
  async create(
    workspaceId: string,
    title: string,
    type: DiagramType = DEFAULT_DIAGRAM_TYPE
  ) {
        await delay();
    const diagrams = readJson<Diagram[]>(STORAGE_KEYS.diagrams, []);
        const now = new Date().toISOString();
    const diagram: Diagram = {
            id: createId(),
            workspaceId,
            title,
            type,
            content: getDiagramTemplate(type),
            version: 1,
            updatedAt: now,
        };
        const next = [...diagrams, diagram];
        writeJson(STORAGE_KEYS.diagrams, next);
        return diagram;
    },
  async update(id: string, content: string) {
        await delay();
    const diagrams = readJson<Diagram[]>(STORAGE_KEYS.diagrams, []);
        const index = diagrams.findIndex((diagram) => diagram.id === id);
        if (index === -1) return null;
    const updated: Diagram = {
            ...diagrams[index],
            content,
            version: diagrams[index].version + 1,
            updatedAt: new Date().toISOString(),
        };
        const next = [...diagrams];
        next[index] = updated;
        writeJson(STORAGE_KEYS.diagrams, next);
        return updated;
    },
  async get(id: string) {
        await delay();
    const diagrams = readJson<Diagram[]>(STORAGE_KEYS.diagrams, []);
        return diagrams.find((diagram) => diagram.id === id) || null;
    },
};
