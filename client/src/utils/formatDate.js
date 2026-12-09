// "2 ნოემბერი, 2026", "November 2, 2026", "2 ноября 2026 г.", "2. November 2026".
// Not every browser carries Georgian date names (Chrome's headless builds, some
// Android WebViews fall back to English), so Georgian is spelt out by hand in
// the long form CLDR gives it ("d MMMM, y").
const KA_MONTHS = [
  'იანვარი',
  'თებერვალი',
  'მარტი',
  'აპრილი',
  'მაისი',
  'ივნისი',
  'ივლისი',
  'აგვისტო',
  'სექტემბერი',
  'ოქტომბერი',
  'ნოემბერი',
  'დეკემბერი',
];

const OPTIONS = { year: 'numeric', month: 'long', day: 'numeric' };

export default function formatDate(iso, lang) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';

  if (lang === 'ka' && !Intl.DateTimeFormat.supportedLocalesOf('ka').length) {
    return `${date.getDate()} ${KA_MONTHS[date.getMonth()]}, ${date.getFullYear()}`;
  }

  return date.toLocaleDateString(lang, OPTIONS);
}
