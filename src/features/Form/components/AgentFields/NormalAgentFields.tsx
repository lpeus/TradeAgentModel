import { EAgentType } from "@entities/MarketModel";
import { Stack } from "@mantine/core";
import { Input } from "@shared/ui/Input";
import { useTranslation } from "react-i18next";
import { useFormContext } from "../../context";
import type { IAgentFieldsProps } from "./types";

export const NormalAgentFields = (props: IAgentFieldsProps) => {
  const { index } = props;
  const form = useFormContext();
  const { t } = useTranslation("form", {
    keyPrefix: `fields.${EAgentType.NORMAL}`,
  });

  return (
    <Stack>
      <Input
        key={form.key(`agents.${index}.count`)}
        label={t("agentsCount.label")}
        placeholder={t("agentsCount.placeholder")}
        {...form.getInputProps(`agents.${index}.count`)}
      />
      <Input
        key={form.key(`agents.${index}.lastTransactions`)}
        label={t("boldnessCoefficient.label")}
        placeholder={t("boldnessCoefficient.placeholder")}
        hint={t("boldnessCoefficient.hint")}
        {...form.getInputProps(`agents.${index}.lastTransactions`)}
      />
    </Stack>
  );
};
