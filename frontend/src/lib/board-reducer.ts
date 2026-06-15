import type { Board, BoardAction } from "@/types/kanban";

export function boardReducer(state: Board, action: BoardAction): Board {
  switch (action.type) {
    case "RENAME_COLUMN":
      return {
        ...state,
        columns: state.columns.map((column) =>
          column.id === action.columnId
            ? { ...column, title: action.title }
            : column,
        ),
      };

    case "ADD_CARD":
      return {
        ...state,
        cards: { ...state.cards, [action.card.id]: action.card },
        columns: state.columns.map((column) =>
          column.id === action.columnId
            ? { ...column, cardIds: [...column.cardIds, action.card.id] }
            : column,
        ),
      };

    case "DELETE_CARD": {
      const remainingCards = { ...state.cards };
      delete remainingCards[action.cardId];
      return {
        ...state,
        cards: remainingCards,
        columns: state.columns.map((column) => ({
          ...column,
          cardIds: column.cardIds.filter((id) => id !== action.cardId),
        })),
      };
    }

    case "EDIT_CARD":
      return {
        ...state,
        cards: {
          ...state.cards,
          [action.cardId]: {
            ...state.cards[action.cardId],
            title: action.title,
            details: action.details,
          },
        },
      };

    case "MOVE_CARD": {
      const { cardId, fromColumnId, toColumnId, toIndex } = action;

      if (fromColumnId === toColumnId) {
        return {
          ...state,
          columns: state.columns.map((column) => {
            if (column.id !== fromColumnId) return column;

            const cardIds = [...column.cardIds];
            const fromIndex = cardIds.indexOf(cardId);
            if (fromIndex === -1) return column;

            cardIds.splice(fromIndex, 1);
            const adjustedIndex =
              fromIndex < toIndex ? toIndex - 1 : toIndex;
            cardIds.splice(adjustedIndex, 0, cardId);

            return { ...column, cardIds };
          }),
        };
      }

      return {
        ...state,
        columns: state.columns.map((column) => {
          if (column.id === fromColumnId) {
            return {
              ...column,
              cardIds: column.cardIds.filter((id) => id !== cardId),
            };
          }
          if (column.id === toColumnId) {
            const cardIds = [...column.cardIds];
            cardIds.splice(toIndex, 0, cardId);
            return { ...column, cardIds };
          }
          return column;
        }),
      };
    }

    default:
      return state;
  }
}

export function findColumnByCardId(
  board: Board,
  cardId: string,
): string | undefined {
  return board.columns.find((column) => column.cardIds.includes(cardId))?.id;
}
