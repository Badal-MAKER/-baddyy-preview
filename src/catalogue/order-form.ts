// Lead contract v1 (docs/LEAD-CONTRACT.md): the shared "Send order" form of shop templates.
// No online payment: the visitor sends the basket, the owner confirms availability, delivery and payment by e-mail.
import type { Form, Tx } from '../core';

export const ORDER_FORM_ID = 'order-request';

export interface OrderFormOptions {
  /** Delivery address and postal code (physical goods). */
  address?: boolean;
  /** Optional phone number. */
  phone?: boolean;
}

export function orderForm(L: Tx, opts: OrderFormOptions = {}): Form {
  return {
    id: ORDER_FORM_ID,
    fields: [
      { name: 'name', type: 'text', label: L('Contact name', 'Контактное лицо'), required: true, maxLength: 140 },
      { name: 'email', type: 'email', label: L('Email', 'Эл. почта'), required: true, maxLength: 160 },
      ...(opts.phone ? [{ name: 'phone', type: 'tel' as const, label: L('Phone', 'Телефон'), required: false, maxLength: 40 }] : []),
      ...(opts.address ? [
        { name: 'address', type: 'text' as const, label: L('Delivery address', 'Адрес доставки'), required: true, maxLength: 240 },
        { name: 'postcode', type: 'text' as const, label: L('Postal code', 'Почтовый индекс'), required: false, maxLength: 40 },
      ] : []),
      { name: 'order', type: 'textarea', label: L('Order', 'Заказ'), required: true, maxLength: 4000 },
      { name: 'total', type: 'text', label: L('Total to confirm', 'Сумма к подтверждению'), required: false, maxLength: 60 },
      { name: 'notes', type: 'textarea', label: L('Comment', 'Комментарий'), required: false, maxLength: 600 },
    ],
    submitLabel: L('Send order', 'Отправить заказ'),
    successMessage: L('Order sent. We will confirm availability, delivery and payment by email.', 'Заказ отправлен. Наличие, доставку и оплату подтвердим по электронной почте.'),
    endpoint: '',
    notifyEmail: '',
  };
}
