// الملف ده فيه بيانات ثابتة (constants) بنستخدمها في التطبيق كله.
// هنا مثلاً، عندنا لستة بالدول العربية ومعلومات عنها (اسم الدولة، الكود بتاعها، العملة، والعلم).
// دي بيانات ثابتة، فمفيش داعي إنها تيجي من الباك إند، إلا لو احتجنا نغيرها بشكل ديناميكي.
export const arabCountries = [
  { nameKey: 'country_egypt', code: 'EG', currency: 'EGP', flag: '🇪🇬' },
  { nameKey: 'country_saudi_arabia', code: 'SA', currency: 'SAR', flag: '🇸🇦' },
  { nameKey: 'country_united_arab_emirates', code: 'AE', currency: 'AED', flag: '🇦🇪' },
  { nameKey: 'country_qatar', code: 'QA', currency: 'QAR', flag: '🇶🇦' },
  { nameKey: 'country_kuwait', code: 'KW', currency: 'KWD', flag: '🇰🇼' },
  { nameKey: 'country_bahrain', code: 'BH', currency: 'BHD', flag: '🇧🇭' },
  { nameKey: 'country_oman', code: 'OM', currency: 'OMR', flag: '🇴🇲' },
  { nameKey: 'country_jordan', code: 'JO', currency: 'JOD', flag: '🇯🇴' },
  { nameKey: 'country_lebanon', code: 'LB', currency: 'LBP', flag: '🇱🇧' },
  { nameKey: 'country_syria', code: 'SY', currency: 'SYP', flag: '🇸🇾' },
  { nameKey: 'country_iraq', code: 'IQ', currency: 'IQD', flag: '🇮🇶' },
  { nameKey: 'country_yemen', code: 'YE', currency: 'YER', flag: '🇾🇪' },
  { nameKey: 'country_palestine', code: 'PS', currency: 'ILS', flag: '🇵🇸' },
  { nameKey: 'country_tunisia', code: 'TN', currency: 'TND', flag: '🇹🇳' },
  { nameKey: 'country_algeria', code: 'DZ', currency: 'DZD', flag: '🇩🇿' },
  { nameKey: 'country_morocco', code: 'MA', currency: 'MAD', flag: '🇲🇦' },
  { nameKey: 'country_libya', code: 'LY', currency: 'LYD', flag: '🇱🇾' },
  { nameKey: 'country_sudan', code: 'SD', currency: 'SDG', flag: '🇸🇩' },
  { nameKey: 'country_somalia', code: 'SO', currency: 'SOS', flag: '🇸🇴' },
  { nameKey: 'country_djibouti', code: 'DJ', currency: 'DJF', flag: '🇩🇯' },
  { nameKey: 'country_mauritania', code: 'MR', currency: 'MRU', flag: '🇲🇷' },
  { nameKey: 'country_comoros', code: 'KM', currency: 'KMF', flag: '🇰🇲' },
];