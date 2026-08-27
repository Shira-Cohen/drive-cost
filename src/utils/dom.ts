// עוזרי DOM קטנים שאין להם קשר לחישוב עסקי.

import type { WheelEvent } from 'react';

/**
 * דפדפנים מטפלים בגלגלת עכבר מעל input[type=number] ממוקד כ"שנה את הערך"
 * במקום "גלול את העמוד" - מה שגורם למספרים להשתנות בטעות בזמן גלילה רגילה.
 * מוציא פוקוס מהשדה ברגע שגלגלת נעה מעליו, כדי שהגלילה תמשיך כרגיל לעמוד.
 */
export function blurOnWheel(event: WheelEvent<HTMLInputElement>): void {
  event.currentTarget.blur();
}
