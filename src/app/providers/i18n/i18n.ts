import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { floatFormatter } from "./formatters/floatFormatter";
import { getNewsFormatter } from "./formatters/getNewsFormatter";

type Messages = Record<string, unknown>;
type TranslationModule = { default: Messages };
type Resources = Record<string, Record<string, Messages>>;

const modules = import.meta.glob<TranslationModule>("./locales/**/*.json", {
  eager: true,
});

const resources = Object.entries(modules).reduce<Resources>((acc, [path, mod]) => {
  const match = path.match(/\.\/locales\/([^/]+)\/([^/]+)\.json$/);

  if (!match) {
    return acc;
  }

  const [, lang, namespace] = match;

  acc[lang] ??= {};
  acc[lang][namespace] = mod.default;

  return acc;
}, {});

const namespaces = Object.keys(resources.ru ?? {});

i18n.use(initReactI18next).init({
  lng: "ru",
  fallbackLng: "ru",
  defaultNS: "common",
  ns: namespaces,
  resources,
  interpolation: {
    escapeValue: false,
  },
  returnEmptyString: true,
  returnNull: false,
});

i18n.services.formatter?.add("formatNews", getNewsFormatter(i18n.t.bind(i18n)));
i18n.services.formatter?.add("formatfloat", floatFormatter);

export { i18n };
