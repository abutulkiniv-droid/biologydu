export interface ActionState {
  status: "idle" | "error" | "success";
  message?: string;
  step?: "verify" | "done";
  email?: string;
  fieldErrors?: Record<string, string>;
}

export const initialActionState: ActionState = { status: "idle" };
