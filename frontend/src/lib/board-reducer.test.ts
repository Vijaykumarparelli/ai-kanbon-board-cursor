import { describe, it, expect } from "vitest";
import { boardReducer } from "./board-reducer";
import type { Board } from "@/types/kanban";

const initialBoard: Board = {
  columns: [
    { id: "col-1", title: "Backlog", cardIds: ["card-1", "card-2"] },
    { id: "col-2", title: "Done", cardIds: ["card-3"] },
  ],
  cards: {
    "card-1": { id: "card-1", title: "Task A", details: "Details A" },
    "card-2": { id: "card-2", title: "Task B", details: "Details B" },
    "card-3": { id: "card-3", title: "Task C", details: "Details C" },
  },
};

describe("boardReducer", () => {
  it("renames a column", () => {
    const result = boardReducer(initialBoard, {
      type: "RENAME_COLUMN",
      columnId: "col-1",
      title: "Ideas",
    });

    expect(result.columns[0].title).toBe("Ideas");
    expect(result.columns[1].title).toBe("Done");
  });

  it("adds a card to a column", () => {
    const newCard = { id: "card-4", title: "New Task", details: "New details" };
    const result = boardReducer(initialBoard, {
      type: "ADD_CARD",
      columnId: "col-1",
      card: newCard,
    });

    expect(result.cards["card-4"]).toEqual(newCard);
    expect(result.columns[0].cardIds).toContain("card-4");
  });

  it("edits a card title and details", () => {
    const result = boardReducer(initialBoard, {
      type: "EDIT_CARD",
      cardId: "card-1",
      title: "Updated Task",
      details: "Updated details",
    });

    expect(result.cards["card-1"]).toEqual({
      id: "card-1",
      title: "Updated Task",
      details: "Updated details",
    });
  });

  it("deletes a card from board and columns", () => {
    const result = boardReducer(initialBoard, {
      type: "DELETE_CARD",
      cardId: "card-2",
    });

    expect(result.cards["card-2"]).toBeUndefined();
    expect(result.columns[0].cardIds).toEqual(["card-1"]);
  });

  it("moves a card within the same column", () => {
    const result = boardReducer(initialBoard, {
      type: "MOVE_CARD",
      cardId: "card-1",
      fromColumnId: "col-1",
      toColumnId: "col-1",
      toIndex: 2,
    });

    expect(result.columns[0].cardIds).toEqual(["card-2", "card-1"]);
  });

  it("moves a card to another column", () => {
    const result = boardReducer(initialBoard, {
      type: "MOVE_CARD",
      cardId: "card-1",
      fromColumnId: "col-1",
      toColumnId: "col-2",
      toIndex: 0,
    });

    expect(result.columns[0].cardIds).toEqual(["card-2"]);
    expect(result.columns[1].cardIds).toEqual(["card-1", "card-3"]);
  });

  it("moves a card to the end of another column", () => {
    const result = boardReducer(initialBoard, {
      type: "MOVE_CARD",
      cardId: "card-2",
      fromColumnId: "col-1",
      toColumnId: "col-2",
      toIndex: 2,
    });

    expect(result.columns[0].cardIds).toEqual(["card-1"]);
    expect(result.columns[1].cardIds).toEqual(["card-3", "card-2"]);
  });
});
