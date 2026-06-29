import type { IFormData, IFormValues } from "../types";

export function isFormData(obj: IFormValues): obj is IFormData {
  return (
    obj.startPrice != null && obj.numberOfLaunches != null && obj.numberOfTransactions != null && obj.agents != null
  );
}
