import type { IMarketModelPoint } from "@entities/MarketModel";
import { useTranslation } from "react-i18next";
import { AgentPieChart } from "./components/AgentPieChart";
import { PriceLineChart } from "./components/PriceLineChart";

import styles from "./styles.module.css";

interface IProps {
  point: IMarketModelPoint;
}

export const DetailCharts = (props: IProps) => {
  const { point } = props;
  const { t } = useTranslation("chart");

  return (
    <div className={styles.root}>
      <PriceLineChart prices={point.prices} news={point.news} max={point.maxPrice} min={point.minPrice} />
      <div className={styles.pies}>
        <AgentPieChart title={t("pie.title.start")} data={point.agentsStatStart} />
        <AgentPieChart title={t("pie.title.end")} data={point.agentsStatEnd} />
      </div>
    </div>
  );
};
