import type { PieChartCell } from "@mantine/charts";
import { Group, Text, ThemeIcon } from "@mantine/core";

interface IProps {
  data: PieChartCell[];
}

export const PieLegend = ({ data }: IProps) => {
  return (
    <Group gap="xs" wrap="wrap">
      {data.map((item) => (
        <Group key={item.key} gap="xs" wrap="nowrap">
          <ThemeIcon size={10} radius="xl" color={item.color} variant="filled" />
          <Text size="sm">{item.name}</Text>
        </Group>
      ))}
    </Group>
  );
};
