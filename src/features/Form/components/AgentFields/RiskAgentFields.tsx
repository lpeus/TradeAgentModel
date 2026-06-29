import { EAgentType } from "@entities/MarketModel";
import { Stack } from "@mantine/core";
import { Input } from "@shared/ui/Input";
import { useTranslation } from "react-i18next";
import { useFormContext } from "../../context";
import type { IAgentFieldsProps } from "./types";

export const RiskAgentFields = (props: IAgentFieldsProps) => {
  const { index } = props;
  const form = useFormContext();
  const { t } = useTranslation("form", {
    keyPrefix: `fields.${EAgentType.RISK}`,
  });

  return (
    <Stack>
      <Input
        key={form.key(`agents.${index}.count`)}
        label={t("agentsCount.label")}
        placeholder={t("agentsCount.placeholder")}
        {...form.getInputProps(`agents.${index}.count`)}
      />
    </Stack>
  );
};
