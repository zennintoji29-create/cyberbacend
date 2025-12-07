import nodemailer from "nodemailer";

let transporter;

export const initMailer = () => {
  transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST || "smtp.gmail.com",
    port: process.env.MAIL_PORT || 587,
    secure: false, 
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS
    }
  });

  transporter.verify((error, success) => {
    if (error) console.log("❌ Email config error:", error);
    else console.log("📨 Mail server ready.");
  });
};

export const sendMail = async (to, subject, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"Cyber Bazaar" <${process.env.MAIL_FROM || process.env.MAIL_USER}>`,
      to,
      subject,
      html
    });

    console.log(`📩 Mail sent to ${to} → ${info.messageId}`);
    return true;
  } catch (err) {
    console.log("❌ Email send failed:", err);
    return false;
  }
};

// -------- EMAIL TEMPLATES --------

export const sendOrderPendingEmail = (adminEmail, orderData) => {
  return sendMail(
    adminEmail,
    `🕒 New Pending Order - ${orderData.orderId}`,
    `
    <h2>New Order Pending Verification</h2>
    <p><strong>User:</strong> ${orderData.userEmail}</p>
    <p><strong>Product:</strong> ${orderData.productName}</p>
    <p><strong>Amount:</strong> ₹${orderData.amount}</p>
    <p><strong>TXID:</strong> ${orderData.txid}</p>
    <br>
    <p>Login admin panel to Approve or Reject.</p>
    `
  );
};

export const sendOrderApprovedEmail = (userEmail, productName, download) => {
  return sendMail(
    userEmail,
    `✔️ Your Order is Approved`,
    `
    <h2>Order Approved</h2>
    <p>Your purchase of <strong>${productName}</strong> is approved.</p>
    <p><strong>Download Link:</strong> <a href="${download}">Click here</a></p>
    `
  );
};

export const sendOrderRejectedEmail = (userEmail, reason) => {
  return sendMail(
    userEmail,
    `❌ Order Rejected`,
    `
    <h2>Order Rejected</h2>
    <p>Your order was rejected for the following reason:</p>
    <p><strong>${reason}</strong></p>
    <p>If this is a mistake, contact support.</p>
    `
  );
};

export const sendCryptoConfirmationEmail = (userEmail, productName, txid) => {
  return sendMail(
    userEmail,
    `💰 Crypto Payment Confirmed`,
    `
    <h2>Crypto Payment Verified</h2>
    <p>Your payment transaction <strong>${txid}</strong> was confirmed.</p>
    <p>You will receive your product shortly.</p>
    <p><strong>Product:</strong> ${productName}</p>
    `
  );
};
