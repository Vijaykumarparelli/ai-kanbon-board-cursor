"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useState } from "react";
import type { Card, Column as ColumnType } from "@/types/kanban";
import { AddCardForm } from "./AddCardForm";
import { EditableColumnTitle } from "./EditableColumnTitle";
import { KanbanCard } from "./KanbanCard";

type ColumnProps = {
  column: ColumnType;
  cards: Card[];
  onRename: (columnId: string, title: string) => void;
  onAddCard: (columnId: string, title: string, details: string) => void;
  onEditCard: (cardId: string, title: string, details: string) => void;
  onDeleteCard: (cardId: string) => void;
};

export function Column({
  column,
  cards,
  onRename,
  onAddCard,
  onEditCard,
  onDeleteCard,
}: ColumnProps) {
  const [addFormOpen, setAddFormOpen] = useState(false);
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  const columnClassName = [
    "kanban-column",
    isOver ? "kanban-column--over" : "",
    addFormOpen ? "kanban-column--add-open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      className={columnClassName}
      data-testid={`column-${column.id}`}
    >
      <EditableColumnTitle
        title={column.title}
        onRename={(title) => onRename(column.id, title)}
      />
      <div
        ref={setNodeRef}
        className="kanban-column-cards"
        data-testid={`column-cards-${column.id}`}
      >
        <SortableContext
          items={column.cardIds}
          strategy={verticalListSortingStrategy}
        >
          {cards.length === 0 ? (
            <p className="kanban-column-empty">No cards yet</p>
          ) : (
            cards.map((card) => (
              <KanbanCard
                key={card.id}
                card={card}
                onEdit={onEditCard}
                onDelete={onDeleteCard}
              />
            ))
          )}
        </SortableContext>
      </div>
      <div className="kanban-column-add">
        <button
          type="button"
          className="add-card-trigger"
          onClick={() => setAddFormOpen(true)}
          data-testid={`add-trigger-${column.id}`}
        >
          + Add card
        </button>
        <AddCardForm
          onAdd={(title, details) => {
            onAddCard(column.id, title, details);
            setAddFormOpen(false);
          }}
          onClose={() => setAddFormOpen(false)}
        />
      </div>
    </section>
  );
}
