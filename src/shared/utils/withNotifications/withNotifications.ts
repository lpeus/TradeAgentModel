import type { INotification } from "./types";
import { showErrorMessage } from "./utils/showErrorMessage";
import { showLoadingMessage } from "./utils/showLoadingMessage";
import { showSuccessMessage } from "./utils/showSuccessMessage";

interface IParams<T> {
  fn: Promise<T>;
  loading: INotification;
  success: INotification;
  error: INotification;
}

export const withNotifications = async <T>(params: IParams<T>): Promise<T | undefined> => {
  const id = showLoadingMessage(params.loading);

  try {
    const data = await params.fn;
    showSuccessMessage({ id, ...params.success });

    return data;
  } catch {
    showErrorMessage({ id, ...params.error });
    return;
  }
};
