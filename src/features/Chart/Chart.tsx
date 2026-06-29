import type { IMarketModelPoint } from "@entities/MarketModel";
import { useEffect, useState } from "react";
import { CandleStickChart } from "./components/CandleStickChart";
import { DetailCharts } from "./components/DetailCharts";

import styles from "./styles.module.css";

interface IProps {
  data: IMarketModelPoint[];
}

export const Chart = (props: IProps) => {
  const { data } = props;
  const [currentPoint, setCurrentPoint] = useState<IMarketModelPoint>();

  useEffect(() => {
    setCurrentPoint(data[0]);
  }, [data]);

  return (
    <div className={styles.root}>
      <div className={styles.candlestick}>
        <CandleStickChart data={data} selected={currentPoint} onSelect={setCurrentPoint} />
      </div>
      <div className={styles.details}>{currentPoint && <DetailCharts point={currentPoint} />}</div>
    </div>
  );
};
