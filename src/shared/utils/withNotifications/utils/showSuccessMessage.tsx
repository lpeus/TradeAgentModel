import { CheckIcon } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import type { INotification } from "../types";

interface IParams extends INotification {
  id: string;
}

export const showSuccessMessage = ({ id, title, message }: IParams) =>
  notifications.update({
    id,
    title,
    message,
    color: "teal",
    loading: false,
    autoClose: 2000,
    withCloseButton: true,
    icon: <CheckIcon size={18} />,
  });
