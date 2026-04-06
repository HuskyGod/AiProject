import { I18n } from 'i18n-js';
import zh from '../locale/zh.json';
export const i18n = new I18n();
const initI18 = (lang: string) => {
  console.log('I18n', I18n)
  i18n.defaultLocale = 'zh';
  i18n.locale = 'zh';
  // I18n.Locales./ 自动回退到默认语言
  // I18n.translations = { en, zh }; // 设置支持的翻译语言
  // I18n.locale = fallback;
  // I18n.locale = lang;
  i18n.translations = {
    zh,
  };
  console.log(i18n);
}

export default initI18