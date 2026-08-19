export const generateWhatsappMessage = (
  user,
  items,
  total,
  orderRef
) => {
  const products = items
    .map(
      (item) => `
🍰 ${item.name}

🔢 Quantity : ${item.qty}

💵 Price : ${item.price} EGP

-------------------------
`
    )
    .join("");

  return `
🛒 *New Order*

🧾 Order Ref : ${orderRef}

👤 Customer : ${user.username}

👤 phone : ${user.phone}

📧 Email : ${user.email}

=========================

${products}

=========================

💰 Total : ${total} EGP

✍️ إذا كان لديك أي ملاحظات (العنوان - الدور - أقرب علامة مميزة - وقت التوصيل...) يرجى كتابتها أسفل هذه الرسالة قبل الإرسال.
`;
};

export const openWhatsapp = (message) => {
  const phone = "201018783470"; 

  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
};