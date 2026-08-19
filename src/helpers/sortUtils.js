// // src/utils/sortUtils.js  👈 ملف واحد

// /**
//  * تحويل قيمة الترتيب إلى صيغة Strapi
//  */
// export const getStrapiSortParam = (sortBy) => {
//   const sortMapping = {
//     'price-low-high': 'price:asc',
//     'price-high-low': 'price:desc',
//     'flavor-asc': 'flavor:asc',
//     'flavor-desc': 'flavor:desc',
//     'size-asc': 'size:asc',
//     'size-desc': 'size:desc',
//   };
//   return sortMapping[sortBy] || null;
// };

// /**
//  * خيارات الترتيب للعرض في الـ UI
//  */
// export const sortOptions = [
//   {
//     label: 'الترتيب الافتراضي',
//     value: '',
//   },
//   {
//     label: 'السعر',
//     options: [
//       { label: 'من الأقل للأعلى', value: 'price-low-high' },
//       { label: 'من الأعلى للأقل', value: 'price-high-low' },
//     ],
//   },
//   {
//     label: 'الطعم',
//     options: [
//       { label: 'أبجدياً (أ-ي)', value: 'flavor-asc' },
//       { label: 'أبجدياً (ي-أ)', value: 'flavor-desc' },
//     ],
//   },
//   {
//     label: 'المقاس',
//     options: [
//       { label: 'من الأصغر للأكبر', value: 'size-asc' },
//       { label: 'من الأكبر للأصغر', value: 'size-desc' },
//     ],
//   },
// ];