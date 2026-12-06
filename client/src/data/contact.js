// Company addresses and contact helpers shared by the header, footer, contact
// band and product pages. Texts live in the locale files under `info.*`.

export const OFFICES = [
  {
    kind: 'office',
    titleKey: 'info.office1Title',
    addressKey: 'info.office1Address',
    mapUrl: 'https://maps.app.goo.gl/JRX2r2tAQVmSMSjY7',
  },
  {
    kind: 'production',
    titleKey: 'info.office2Title',
    addressKey: 'info.office2Address',
    mapUrl: 'https://maps.app.goo.gl/RyFjZqjN9iscru2S6',
  },
];

// Production site in Dabadzveli, Tkibuli municipality (satellite view)
export const FARM_MAP = {
  lat: 42.317539,
  lng: 42.908786,
  zoom: 18,
  type: 'k',
};

export const telHref = (phone = '') => `tel:${phone.replace(/[^\d+]/g, '')}`;
