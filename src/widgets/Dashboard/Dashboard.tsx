import { startMarketModel } from "@entities/MarketModel/api";
import { Chart } from "@features/Chart";
import { Form, type IFormData } from "@features/Form";
import { Loader } from "@mantine/core";
import { Empty } from "@shared/ui/Empty";
import { withNotifications } from "@shared/utils/withNotifications";
import { useTranslation } from "react-i18next";
import useSWRMutation from "swr/mutation";
import styles from "./styles.module.css";
import { mapMarketModelRequest } from "./utils/mapMarketModelRequest";

export const Dashboard = () => {
  const { t } = useTranslation();
  const { trigger, data = [], isMutating: loading } = useSWRMutation("/start", startMarketModel);

  const handleSubmit = (values: IFormData) => {
    withNotifications({
      fn: trigger(mapMarketModelRequest(values)),
      loading: {
        title: t("startLoading.title"),
        message: t("startLoading.message"),
      },
      success: {
        title: t("success.dataLoaded.title"),
        message: t("success.dataLoaded.message"),
      },
      error: {
        title: t("error.requestFailed.title"),
        message: t("error.requestFailed.message"),
      },
    });
  };

  const renderData = () => {
    if (loading) {
      return <Loader size={50} />;
    }

    if (!data.length) {
      return <Empty title={t("empty.title")} description={t("empty.description")} />;
    }

    return <Chart data={data} />;
  };

  return (
    <div className={styles.root}>
      <div className={styles.wrapper}>
        <aside className={styles.sidebar}>
          <Form loading={loading} onSubmit={handleSubmit} />
        </aside>
        <main className={styles.content}>{renderData()}</main>
      </div>
    </div>
  );
};
