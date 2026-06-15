import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DndContext } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { KanbanCard } from "./KanbanCard";

const card = {
  id: "card-1",
  title: "Test Task",
  details: "Test details",
};

function renderCard(onDelete = vi.fn(), onEdit = vi.fn()) {
  return render(
    <DndContext>
      <SortableContext items={["card-1"]} strategy={verticalListSortingStrategy}>
        <KanbanCard card={card} onDelete={onDelete} onEdit={onEdit} />
      </SortableContext>
    </DndContext>,
  );
}

describe("KanbanCard", () => {
  it("renders title and details", () => {
    renderCard();
    expect(screen.getByText("Test Task")).toBeInTheDocument();
    expect(screen.getByText("Test details")).toBeInTheDocument();
  });

  it("renders drag handle", () => {
    renderCard();
    expect(screen.getByLabelText("Drag card Test Task")).toBeInTheDocument();
  });

  it("calls onDelete when delete is clicked", async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();
    renderCard(onDelete);

    await user.click(screen.getByLabelText("Delete card Test Task"));
    expect(onDelete).toHaveBeenCalledWith("card-1");
  });

  it("enters edit mode and saves changes", async () => {
    const user = userEvent.setup();
    const onEdit = vi.fn();
    renderCard(vi.fn(), onEdit);

    await user.click(screen.getByLabelText("Edit card Test Task"));
    const titleInput = screen.getByLabelText("Edit card title");
    await user.clear(titleInput);
    await user.type(titleInput, "Updated Task");
    await user.click(screen.getByRole("button", { name: "Save" }));

    expect(onEdit).toHaveBeenCalledWith("card-1", "Updated Task", "Test details");
  });
});
