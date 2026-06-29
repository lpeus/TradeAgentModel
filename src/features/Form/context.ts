import { createFormContext } from "@mantine/form";
import type { IFormValues } from "./types";

export const [FormProvider, useFormContext, useForm] = createFormContext<IFormValues>();
