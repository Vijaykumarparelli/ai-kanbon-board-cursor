import type { Board } from "@/types/kanban";

const cards = {
  "card-1": {
    id: "card-1",
    title: "Research competitors",
    details: "Review top 3 Kanban tools and note standout UX patterns.",
  },
  "card-2": {
    id: "card-2",
    title: "Define color palette",
    details: "Finalize accent yellow, blue primary, and purple secondary.",
  },
  "card-3": {
    id: "card-3",
    title: "Sketch board layout",
    details: "Wireframe five columns with card list and add form.",
  },
  "card-4": {
    id: "card-4",
    title: "Set up Next.js project",
    details: "Scaffold frontend with Tailwind and TypeScript.",
  },
  "card-5": {
    id: "card-5",
    title: "Implement drag and drop",
    details: "Integrate dnd-kit for cross-column card moves.",
  },
  "card-6": {
    id: "card-6",
    title: "Write unit tests",
    details: "Cover reducer logic and key interactive components.",
  },
  "card-7": {
    id: "card-7",
    title: "Add Playwright E2E",
    details: "Test load, rename, add, delete, and drag flows.",
  },
  "card-8": {
    id: "card-8",
    title: "Polish card hover states",
    details: "Refine shadows, transitions, and delete affordance.",
  },
  "card-9": {
    id: "card-9",
    title: "Responsive column scroll",
    details: "Ensure horizontal scroll works on smaller viewports.",
  },
  "card-10": {
    id: "card-10",
    title: "Launch MVP demo",
    details: "Start dev server and hand off to stakeholders.",
  },
};

export const dummyBoard: Board = {
  columns: [
    {
      id: "col-1",
      title: "Backlog",
      cardIds: ["card-1", "card-2", "card-3"],
    },
    {
      id: "col-2",
      title: "Ready",
      cardIds: ["card-4"],
    },
    {
      id: "col-3",
      title: "In Progress",
      cardIds: ["card-5", "card-6"],
    },
    {
      id: "col-4",
      title: "Review",
      cardIds: ["card-7", "card-8"],
    },
    {
      id: "col-5",
      title: "Done",
      cardIds: ["card-9", "card-10"],
    },
  ],
  cards,
};
