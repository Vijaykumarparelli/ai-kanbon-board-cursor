import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { EditableColumnTitle } from "./EditableColumnTitle";

describe("EditableColumnTitle", () => {
  it("displays the column title", () => {
    render(<EditableColumnTitle title="Backlog" onRename={vi.fn()} />);
    expect(screen.getByText("Backlog")).toBeInTheDocument();
  });

  it("enters edit mode on click", async () => {
    const user = userEvent.setup();
    render(<EditableColumnTitle title="Backlog" onRename={vi.fn()} />);

    await user.click(screen.getByText("Backlog"));
    expect(screen.getByLabelText("Column title")).toBeInTheDocument();
  });

  it("calls onRename on blur with new title", async () => {
    const user = userEvent.setup();
    const onRename = vi.fn();
    render(<EditableColumnTitle title="Backlog" onRename={onRename} />);

    await user.click(screen.getByText("Backlog"));
    const input = screen.getByLabelText("Column title");
    await user.clear(input);
    await user.type(input, "Ideas");
    await user.tab();

    expect(onRename).toHaveBeenCalledWith("Ideas");
  });

  it("cancels edit on Escape", async () => {
    const user = userEvent.setup();
    const onRename = vi.fn();
    render(<EditableColumnTitle title="Backlog" onRename={onRename} />);

    await user.click(screen.getByText("Backlog"));
    const input = screen.getByLabelText("Column title");
    await user.clear(input);
    await user.type(input, "Ideas");
    await user.keyboard("{Escape}");

    expect(onRename).not.toHaveBeenCalled();
    expect(screen.getByText("Backlog")).toBeInTheDocument();
  });
});
