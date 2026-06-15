import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AddCardForm } from "./AddCardForm";

describe("AddCardForm", () => {
  it("does not submit with empty title", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<AddCardForm onAdd={onAdd} />);

    await user.click(screen.getByRole("button", { name: "Add Card" }));
    expect(onAdd).not.toHaveBeenCalled();
  });

  it("submits card with title and details", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<AddCardForm onAdd={onAdd} />);

    await user.type(screen.getByLabelText("Card title"), "New Task");
    await user.type(screen.getByLabelText("Card details"), "Some details");
    await user.click(screen.getByRole("button", { name: "Add Card" }));

    expect(onAdd).toHaveBeenCalledWith("New Task", "Some details");
  });

  it("clears form after submit", async () => {
    const user = userEvent.setup();
    render(<AddCardForm onAdd={vi.fn()} />);

    await user.type(screen.getByLabelText("Card title"), "New Task");
    await user.click(screen.getByRole("button", { name: "Add Card" }));

    expect(screen.getByLabelText("Card title")).toHaveValue("");
  });
});
