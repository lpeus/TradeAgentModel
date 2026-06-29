import { Button, Fieldset, Stack, Title } from "@mantine/core";
import { isInRange, isNotEmpty } from "@mantine/form";
import { useTranslation } from "react-i18next";
import { AGENT_FIELDS } from "./components/AgentFields";
import { BaseFields } from "./components/BaseFields";
import { DEFAULT_FORM_DATA, INITIAL_FORM_VALUES } from "./config";
import { FormProvider, useForm } from "./context";
import type { IFormData, IFormValues } from "./types";
import { isFormData } from "./utils/isFormData";

interface IProps {
  loading?: boolean;
  onSubmit?: (data: IFormData) => void;
}

export const Form = (props: IProps) => {
  const { loading, onSubmit } = props;
  const { t } = useTranslation("form");

  const form = useForm({
    mode: "uncontrolled",
    initialValues: INITIAL_FORM_VALUES,
    validate: {
      startPrice: isNotEmpty(),
      numberOfLaunches: isInRange({ min: 1, max: 1000 }),
      numberOfTransactions: isInRange({ min: 1, max: 10_000 }),
      agents: {
        count: isNotEmpty(),
      },
    },
  });

  const handleSubmit = (values: IFormValues) => {
    if (!isFormData(values)) {
      return;
    }

    onSubmit?.({ ...DEFAULT_FORM_DATA, ...values });
  };

  const renderAgentFields = () =>
    form.getValues().agents.map((agent, index) => {
      const AgentFields = AGENT_FIELDS[agent.type];

      return (
        <Fieldset key={agent.type} legend={t(`fields.${agent.type}.legend`)} variant="filled" disabled={loading}>
          <AgentFields index={index} />
        </Fieldset>
      );
    });

  return (
    <FormProvider form={form}>
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack align="stretch" justify="space-between">
          <Title order={2}>{t("title")}</Title>

          <Fieldset variant="filled" disabled={loading}>
            <BaseFields />
          </Fieldset>

          {renderAgentFields()}

          <div>
            <Button size="lg" type="submit" variant="filled" fullWidth loading={loading}>
              {t("submit")}
            </Button>
          </div>
        </Stack>
      </form>
    </FormProvider>
  );
};
