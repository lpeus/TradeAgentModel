import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { THEME } from "@shared/theme";
import { Dashboard } from "@widgets/Dashboard";
import { StrictMode } from "react";

export const App = () => {
  return (
    <StrictMode>
      <MantineProvider theme={THEME}>
        <Dashboard />
        <Notifications limit={5} />
      </MantineProvider>
    </StrictMode>
  );
};
