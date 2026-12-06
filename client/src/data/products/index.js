import aversiLogo from '../../assets/pharmacies/aversi.webp';
import pspLogo from '../../assets/pharmacies/psp.webp';
import gpcLogo from '../../assets/pharmacies/gpc.webp';
import pharmadepotLogo from '../../assets/pharmacies/pharmadepot.webp';
import fitosed from './fitosed';
import diabetol from './diabetol';
import { OFFICES } from '../contact';

export const SUPPORTED_LANGS = ['ka', 'en', 'ru', 'de'];

// i18n language code ('en-US', 'ka', …) -> one of the product data languages
export function resolveLang(lng) {
  if (!lng) return 'ka';
  const short = lng.split('-')[0];
  return SUPPORTED_LANGS.includes(short) ? short : 'ka';
}

// Products with their own static page, in the order they are presented.
export const STATIC_PRODUCTS = [fitosed, diabetol];

// Where Fitosed can be bought online.
export const PHARMACIES = [
  {
    id: 'aversi',
    name: 'Aversi',
    logo: aversiLogo,
    url: 'https://www.aversi.ge/ka/aversi/act/drugDet/?MatID=144463',
  },
  {
    id: 'psp',
    name: 'PSP',
    logo: pspLogo,
    url: 'https://psp.ge/მედიკამენტები/ნევროლოგია/დამამშვიდებელი-წამალი/ფიტოსედი-phytosed-25მლ.html',
  },
  {
    id: 'gpc',
    name: 'GPC',
    logo: gpcLogo,
    url: 'https://gpc.ge/ka/details/food-supplements/neurology-and-psych/fitosedi-wveTebi-oraluri-25ml-1?product=64275',
  },
  {
    id: 'pharmadepot',
    name: 'PharmaDepot',
    logo: pharmadepotLogo,
    url: 'https://pharmadepot.ge/ka/details/food-supplements/neurology-and-psych/fitosedi-wveTebi-oraluri-25ml-1?product=209675',
  },
];

// Rows of the characteristics table, in display order.
export const SPEC_ROWS = [
  {
    key: 'pharmacologicalGroup',
    label: {
      ka: 'ფარმაკოლოგიური ჯგუფი',
      en: 'Pharmacological group',
      ru: 'Фармакологическая группа',
      de: 'Pharmakologische Gruppe',
    },
  },
  {
    key: 'manufacturerCountry',
    label: {
      ka: 'მწარმოებელი ქვეყანა',
      en: 'Country of manufacture',
      ru: 'Страна производитель',
      de: 'Herstellungsland',
    },
  },
  {
    key: 'manufacturer',
    label: { ka: 'მწარმოებელი', en: 'Manufacturer', ru: 'Производитель', de: 'Hersteller' },
  },
  {
    key: 'dispensingForm',
    label: { ka: 'გაცემის ფორმა', en: 'Dispensing form', ru: 'Форма отпуска', de: 'Abgabeform' },
  },
  { key: 'status', label: { ka: 'სტატუსი', en: 'Status', ru: 'Статус', de: 'Status' } },
  {
    key: 'activeSubstance',
    label: {
      ka: 'აქტიური ნივთიერება',
      en: 'Active substance',
      ru: 'Активное вещество',
      de: 'Wirkstoff',
    },
  },
  { key: 'dosage', label: { ka: 'დოზირება', en: 'Dosage', ru: 'Дозировка', de: 'Dosierung' } },
];

// Where each product can be bought: online pharmacies, or our office.
// Products without pharmacy listings point buyers to the Tbilisi office.
const PURCHASE = {
  'fitosed-25ml': { type: 'pharmacies', pharmacies: PHARMACIES },
};

const OFFICE_PURCHASE = { type: 'office', office: OFFICES[0] };

export const getPurchase = (handle) => PURCHASE[handle] || OFFICE_PURCHASE;

// Text of a product field in the current language (arrays are joined).
export function localized(field, lang) {
  const value = field?.[lang] ?? field?.ka;
  return Array.isArray(value) ? value.join(', ') : value || '';
}

// The composition list of the package leaflet ("Composition: valerian
// tincture 10 ml, ..."), as printed on the label. Falls back to the active
// substances for products without a leaflet.
const COMPOSITION_TITLE = /შემადგენლობა|composition|состав|zusammensetzung/i;

export function getComposition(product, lang) {
  const sections = product?.fullAnnotation?.[lang]?.sections || [];
  const section = sections.find((s) => COMPOSITION_TITLE.test(s.title) && s.list?.length);
  if (section) {
    return section.list;
  }
  return product?.characteristics?.activeSubstance?.[lang] || [];
}
