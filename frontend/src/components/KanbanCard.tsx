"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { FormEvent, useEffect, useRef, useState } from "react";
import type { Card } from "@/types/kanban";

type KanbanCardProps = {
  card: Card;
  onDelete: (cardId: string) => void;
  onEdit: (cardId: string, title: string, details: string) => void;
  isDragOverlay?: boolean;
};

function DragHandleIcon() {
  return (
    <svg
      width="10"
      height="16"
      viewBox="0 0 10 16"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="2.5" cy="2.5" r="1.5" />
      <circle cx="7.5" cy="2.5" r="1.5" />
      <circle cx="2.5" cy="8" r="1.5" />
      <circle cx="7.5" cy="8" r="1.5" />
      <circle cx="2.5" cy="13.5" r="1.5" />
      <circle cx="7.5" cy="13.5" r="1.5" />
    </svg>
  );
}

export function KanbanCard({
  card,
  onDelete,
  onEdit,
  isDragOverlay = false,
}: KanbanCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(card.title);
  const [draftDetails, setDraftDetails] = useState(card.details);
  const titleRef = useRef<HTMLInputElement>(null);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: card.id,
    disabled: isDragOverlay || isEditing,
  });

  useEffect(() => {
    if (isEditing) {
      titleRef.current?.focus();
      titleRef.current?.select();
    }
  }, [isEditing]);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const className = [
    "kanban-card",
    isDragging && !isDragOverlay ? "kanban-card--dragging" : "",
    isDragOverlay ? "kanban-card--overlay" : "",
    isEditing ? "kanban-card--editing" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const startEditing = () => {
    setDraftTitle(card.title);
    setDraftDetails(card.details);
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setDraftTitle(card.title);
    setDraftDetails(card.details);
    setIsEditing(false);
  };

  const saveEditing = (e?: FormEvent) => {
    e?.preventDefault();
    const trimmedTitle = draftTitle.trim();
    if (!trimmedTitle) return;

    onEdit(card.id, trimmedTitle, draftDetails.trim());
    setIsEditing(false);
  };

  return (
    <div
      ref={isDragOverlay ? undefined : setNodeRef}
      style={isDragOverlay ? undefined : style}
      className={className}
      data-testid={`card-${card.id}`}
    >
      {isEditing ? (
        <form className="kanban-card-edit-form" onSubmit={saveEditing}>
          <input
            ref={titleRef}
            type="text"
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            aria-label="Edit card title"
            className="kanban-card-edit-input"
          />
          <textarea
            value={draftDetails}
            onChange={(e) => setDraftDetails(e.target.value)}
            aria-label="Edit card details"
            className="kanban-card-edit-textarea"
            rows={3}
          />
          <div className="kanban-card-edit-actions">
            <button type="submit" className="kanban-card-save">
              Save
            </button>
            <button
              type="button"
              className="kanban-card-cancel"
              onClick={cancelEditing}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="kanban-card-header">
            {isDragOverlay ? (
              <span className="kanban-card-drag-handle kanban-card-drag-handle--overlay">
                <DragHandleIcon />
              </span>
            ) : (
              <button
                type="button"
                className="kanban-card-drag-handle"
                aria-label={`Drag card ${card.title}`}
                data-testid={`drag-${card.id}`}
                {...attributes}
                {...listeners}
              >
                <DragHandleIcon />
              </button>
            )}
            <h3 className="kanban-card-title">{card.title}</h3>
            {!isDragOverlay && (
              <div className="kanban-card-actions">
                <button
                  type="button"
                  className="kanban-card-edit"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={startEditing}
                  aria-label={`Edit card ${card.title}`}
                  data-testid={`edit-${card.id}`}
                >
                  ✎
                </button>
                <button
                  type="button"
                  className="kanban-card-delete"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => onDelete(card.id)}
                  aria-label={`Delete card ${card.title}`}
                  data-testid={`delete-${card.id}`}
                >
                  ×
                </button>
              </div>
            )}
          </div>
          {card.details && (
            <p className="kanban-card-details">{card.details}</p>
          )}
        </>
      )}
    </div>
  );
}
