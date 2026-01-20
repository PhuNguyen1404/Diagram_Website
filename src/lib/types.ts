export const DIAGRAM_TYPES = [
    {
        code: "SEQUENCE",
        label: "Sequence",
        template: `@startuml
actor User
participant "Web App" as Web
participant "PlantUML Server" as Server

User -> Web: Types PlantUML code
Web -> Web: Encodes code
Web -> Server: Requests image
Server -> Web: Returns SVG
Web -> User: Displays diagram
@enduml`,
    },
    {
        code: "CLASS",
        label: "Class",
        template: `@startuml
class User {
  +id: UUID
  +name: String
}

class Workspace {
  +id: UUID
  +name: String
}

User "1" -- "many" Workspace
@enduml`,
    },
    {
        code: "COMPONENT",
        label: "Component",
        template: `@startuml
package "Frontend" {
  [UI]
  [Store]
  [Service]
}

[UI] --> [Store]
[Store] --> [Service]
@enduml`,
    },
    {
        code: "USECASE",
        label: "Use Case",
        template: `@startuml
left to right direction
actor User

rectangle "PlantUML Pro" {
  usecase "Create Workspace" as UC1
  usecase "Create Diagram" as UC2
  usecase "Edit Diagram" as UC3
}

User --> UC1
User --> UC2
User --> UC3
@enduml`,
    },
    {
        code: "ACTIVITY",
        label: "Activity",
        template: `@startuml
start
:Open app;
:Select workspace;
:Create diagram;
:Edit diagram;
stop
@enduml`,
    },
    {
        code: "FLOW",
        label: "Flow",
        template: `@startuml
start
:Input PlantUML;
:Encode diagram;
:Render SVG;
stop
@enduml`,
    },
 ] as const;

export type DiagramType = (typeof DIAGRAM_TYPES)[number]["code"];

export type Role = "ADMIN" | "EDITOR" | "VIEWER";

export interface Workspace {
  id: string;
  name: string;
  role: Role;
  createdAt: string;
}

export interface Diagram {
  id: string;
  workspaceId: string;
  title: string;
  type: DiagramType;
  content: string;
  version: number;
  updatedAt: string;
}

export const DEFAULT_DIAGRAM_TYPE: DiagramType = DIAGRAM_TYPES[0].code;

export const getDiagramType = (code: DiagramType | string) =>
  DIAGRAM_TYPES.find((type) => type.code === code);
