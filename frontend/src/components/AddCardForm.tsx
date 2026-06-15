"use client";

import { FormEvent, useRef, useState } from "react";

type AddCardFormProps = {
  onAdd: (title: string, details: string) => void;
  onClose?: () => void;
};

export function AddCardForm({ onAdd, onClose }: AddCardFormProps) {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const titleRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    onAdd(trimmedTitle, details.trim());
    setTitle("");
    setDetails("");
    onClose?.();
  };

  return (
    <form className="add-card-form" onSubmit={handleSubmit}>
      <input
        ref={titleRef}
        type="text"
        placeholder="Card title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        aria-label="Card title"
        className="add-card-input"
      />
      <textarea
        placeholder="Details (optional)"
        value={details}
        onChange={(e) => setDetails(e.target.value)}
        aria-label="Card details"
        className="add-card-textarea"
        rows={2}
      />
      <div className="add-card-actions">
        <button type="submit" className="add-card-button">
          Add Card
        </button>
        {onClose && (
          <button
            type="button"
            className="add-card-cancel"
            onClick={onClose}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
