import { notifications } from "@mantine/notifications";
import type { INotification } from "../types";

interface IParams extends INotification {}

export const showLoadingMessage = ({ title, message }: IParams) =>
  notifications.show({
    title,
    message,
    loading: true,
    position: "top-right",
    autoClose: false,
    withCloseButton: false,
  });
