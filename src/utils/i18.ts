import { I18n } from 'i18n-js';
import zh from '../locale/zh.json';
import ar from '../locale/ar.json';
import bn from '../locale/bn.json';
import en from '../locale/en.json';
import es from '../locale/es.json';
import fr from '../locale/fr.json';
import hi from '../locale/hi.json';
import ja from '../locale/ja.json';
import ko from '../locale/ko.json';
import pt from '../locale/pt.json';
import ru from '../locale/ru.json';
import ur from '../locale/ur.json';
export const i18n = new I18n();
const initI18 = (lang: string) => {
  // const langCode = 'ar';
  const [langCode] = lang.split('-');
  console.log('I18n', lang, langCode)
  i18n.defaultLocale = langCode;
  i18n.locale = langCode;
  // I18n.Locales./ 自动回退到默认语言
  // I18n.translations = { en, zh }; // 设置支持的翻译语言
  // I18n.locale = fallback;
  // I18n.locale = lang;
  i18n.translations = {
    zh,
    en,
    ar,
    bn,
    es,
    fr,
    hi,
    ja,
    ko,
    pt,
    ru,
    ur,
  };
  console.log(i18n);
}

export default initI18