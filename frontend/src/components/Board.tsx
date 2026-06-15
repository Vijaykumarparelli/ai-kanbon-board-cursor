"use client";

import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { useReducer, useState } from "react";
import type { Board as BoardType } from "@/types/kanban";
import { boardReducer, findColumnByCardId } from "@/lib/board-reducer";
import { Column } from "./Column";
import { KanbanCard } from "./KanbanCard";

type BoardProps = {
  initialBoard: BoardType;
};

export function Board({ initialBoard }: BoardProps) {
  const [board, dispatch] = useReducer(boardReducer, initialBoard);
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const activeCard = activeCardId ? board.cards[activeCardId] : null;

  const handleDragStart = (event: DragStartEvent) => {
    setActiveCardId(String(event.active.id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveCardId(null);

    if (!over) return;

    const cardId = String(active.id);
    const fromColumnId = findColumnByCardId(board, cardId);
    if (!fromColumnId) return;

    const overId = String(over.id);
    const toColumnId = board.columns.some((c) => c.id === overId)
      ? overId
      : findColumnByCardId(board, overId);

    if (!toColumnId) return;

    const toColumn = board.columns.find((c) => c.id === toColumnId);
    if (!toColumn) return;

    let toIndex: number;
    if (board.columns.some((c) => c.id === overId)) {
      toIndex = toColumn.cardIds.length;
    } else {
      toIndex = toColumn.cardIds.indexOf(overId);
      if (toIndex === -1) toIndex = toColumn.cardIds.length;
    }

    if (fromColumnId === toColumnId) {
      const fromIndex = toColumn.cardIds.indexOf(cardId);
      if (fromIndex === toIndex || fromIndex === toIndex - 1) return;
    }

    dispatch({
      type: "MOVE_CARD",
      cardId,
      fromColumnId,
      toColumnId,
      toIndex,
    });
  };

  const handleDragCancel = () => {
    setActiveCardId(null);
  };

  return (
    <div className="kanban-board" data-testid="kanban-board">
      <header className="kanban-header">
        <h1 className="kanban-title">Project Board</h1>
        <p className="kanban-subtitle">
          Drag cards between columns to track progress
        </p>
      </header>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        <div className="kanban-columns">
          {board.columns.map((column) => (
            <Column
              key={column.id}
              column={column}
              cards={column.cardIds.map((id) => board.cards[id])}
              onRename={(columnId, title) =>
                dispatch({ type: "RENAME_COLUMN", columnId, title })
              }
              onAddCard={(columnId, title, details) =>
                dispatch({
                  type: "ADD_CARD",
                  columnId,
                  card: {
                    id: crypto.randomUUID(),
                    title,
                    details,
                  },
                })
              }
              onEditCard={(cardId, title, details) =>
                dispatch({ type: "EDIT_CARD", cardId, title, details })
              }
              onDeleteCard={(cardId) =>
                dispatch({ type: "DELETE_CARD", cardId })
              }
            />
          ))}
        </div>

        <DragOverlay>
          {activeCard ? (
            <KanbanCard
              card={activeCard}
              onDelete={() => {}}
              onEdit={() => {}}
              isDragOverlay
            />
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}
