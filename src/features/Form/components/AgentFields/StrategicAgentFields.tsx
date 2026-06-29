import { EAgentType } from "@entities/MarketModel";
import { Stack } from "@mantine/core";
import { Input } from "@shared/ui/Input";
import { useTranslation } from "react-i18next";
import { useFormContext } from "../../context";
import type { IAgentFieldsProps } from "./types";

export const StrategicAgentFields = (props: IAgentFieldsProps) => {
  const { index } = props;
  const form = useFormContext();
  const { t } = useTranslation("form", {
    keyPrefix: `fields.${EAgentType.STRATEGIC}`,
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
        placeholder={t("boldnessCoefficient.label")}
        hint={t("boldnessCoefficient.hint")}
        {...form.getInputProps(`agents.${index}.lastTransactions`)}
      />
      <Input
        key={form.key(`agents.${index}.lastNews`)}
        label={t("newsCoefficient.label")}
        placeholder={t("newsCoefficient.label")}
        hint={t("newsCoefficient.hint")}
        {...form.getInputProps(`agents.${index}.lastNews`)}
      />
    </Stack>
  );
};
