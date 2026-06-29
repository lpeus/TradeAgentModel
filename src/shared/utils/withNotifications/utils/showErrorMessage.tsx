import { notifications } from "@mantine/notifications";
import { XIcon } from "@phosphor-icons/react";
import type { INotification } from "../types";

interface IParams extends INotification {
  id: string;
}

export const showErrorMessage = ({ id, title, message }: IParams) =>
  notifications.update({
    id,
    title,
    message,
    color: "red",
    loading: false,
    autoClose: 5000,
    icon: <XIcon size={18} />,
  });
