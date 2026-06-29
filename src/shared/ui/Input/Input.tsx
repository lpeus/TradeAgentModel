import { NumberInput, type NumberInputProps, Popover, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { InfoIcon } from "@phosphor-icons/react";

interface IProps extends NumberInputProps {
  hint?: string;
}

export const Input = (props: IProps) => {
  const { hint, allowDecimal = false, ...rest } = props;

  const [opened, { close, open }] = useDisclosure(false);

  return (
    <Popover width="target" position="top-end" withArrow shadow="md" opened={opened}>
      <Popover.Target>
        <NumberInput
          thousandSeparator=" "
          allowNegative={false}
          allowDecimal={allowDecimal}
          hideControls
          rightSectionWidth={40}
          rightSection={hint && <InfoIcon size={32} onMouseEnter={open} onMouseLeave={close} />}
          {...rest}
        />
      </Popover.Target>

      {hint ? (
        <Popover.Dropdown>
          <Text size="sm">{hint}</Text>
        </Popover.Dropdown>
      ) : null}
    </Popover>
  );
};
