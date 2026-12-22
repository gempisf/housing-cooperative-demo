const descriptions: Record<string, string> = {
  facade: 'شرفات مبنى سكني من الحجر الفاتح',
  living: 'غرفة معيشة تطلّ على شرفة',
  villa: 'منزل حجري من طابقين',
  court: 'باحة مشتركة بين المباني',
  street: 'شارع سكني تحفّه الأشجار',
  tower: 'شرفات متدرجة على واجهة مبنى',
  dining: 'مساحة لتناول الطعام',
  homes: 'صف من المنازل المتجاورة',
};
export function illustration(src: string) {
  const name = src.match(/^\/images\/(\w+)\.webp$/)?.[1];
  if (name && descriptions[name])
    return {
      alt: 'تصوّر توضيحي: ' + descriptions[name],
      srcSet: `/images/${name}-400.webp 400w, ${src} 750w`,
    };
}

/** The demo only serves local catalog illustrations, including for API records. */
export function isLocalImage(src: string) {
  return typeof src === 'string' && /^\/images\/[a-z0-9_-]+\.(?:webp|avif|jpe?g|png)$/i.test(src);
}
