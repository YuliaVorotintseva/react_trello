import type { ControllerRenderProps } from "react-hook-form";

import type { SelectedCardFormValues } from "../components/Card/SelectedCard/SelectedCard";

export type EditorType = {
  field: ControllerRenderProps<
    SelectedCardFormValues,
    "title" | "description" | `comments.${number}.text`
  >;
};
