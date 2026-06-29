import { Paper, Stack, Text, Title } from "@mantine/core";
import { ChartPieSliceIcon } from "@phosphor-icons/react";
import styles from "./styles.module.css";

interface IProps {
  title: string;
  description?: string;
}

export const Empty = (props: IProps) => {
  const { title, description } = props;
  return (
    <div className={styles.root}>
      <Paper maw={400} shadow="md" p="xl" withBorder>
        <Stack gap={16} justify="center" align="center">
          <ChartPieSliceIcon size={96} />
          <Title order={2} ta="center">
            {title}
          </Title>
          <Text ta="center">{description}</Text>
        </Stack>
      </Paper>
    </div>
  );
};
