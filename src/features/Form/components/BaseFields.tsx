import { Stack } from "@mantine/core";
import { Input } from "@shared/ui/Input";
import { useTranslation } from "react-i18next";
import { useFormContext } from "../context";

export const BaseFields = () => {
  const form = useFormContext();
  const { t } = useTranslation("form", {
    keyPrefix: "fields.base",
  });

  return (
    <Stack>
      <Input
        label={t("initialPrice.label")}
        placeholder={t("initialPrice.placeholder")}
        prefix="$"
        allowDecimal
        {...form.getInputProps("startPrice")}
      />
      <Input
        label={t("launchesCount.label")}
        placeholder={t("launchesCount.placeholder")}
        {...form.getInputProps("numberOfLaunches")}
      />
      <Input
        label={t("transactionsCount.label")}
        placeholder={t("transactionsCount.placeholder")}
        {...form.getInputProps("numberOfTransactions")}
      />
    </Stack>
  );
};
