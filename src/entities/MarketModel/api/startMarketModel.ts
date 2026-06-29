import type { IMarketModelPoint } from "../types";
import { mockData } from "./mocks";
import type { IStartMarketModelRequest, IStartMarketModelResponse } from "./types";
import { mapMarketModelPointFromResponse } from "./utils/mapMarketModelPointFromResponse";

type TStartMarketModelArgs = {
  arg: IStartMarketModelRequest;
};

const API_URL = import.meta.env.VITE_API_URL;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const startMarketModelApi = async (url: string, { arg }: TStartMarketModelArgs): Promise<IMarketModelPoint[]> => {
  const res = await fetch(`${API_URL}/${url}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(arg),
  });

  if (!res.ok) {
    throw new Error(`Failed to start market model: ${res.status}`);
  }

  const response = (await res.json()) as IStartMarketModelResponse;

  return response.data.map(mapMarketModelPointFromResponse);
};

const startMarketModelMockSuccess = async (): Promise<IMarketModelPoint[]> => {
  if (Math.random() < 0.3) {
    await delay(5000);
    throw new Error("Failed to start market model");
  }

  await delay(3000);
  return mockData.map(mapMarketModelPointFromResponse);
};

export const startMarketModel = async (url: string, args: TStartMarketModelArgs): Promise<IMarketModelPoint[]> => {
  if (API_URL) {
    return startMarketModelApi(url, args);
  }

  return startMarketModelMockSuccess();
};
