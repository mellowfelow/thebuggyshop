import { NextResponse } from 'next/server';
import { getSiteBaseUrl } from '@/lib/siteUrl';
import { getOrder, markReceiptSubmitted } from '@/lib/orderStore';
import { rateLimit, clientIp } from '@/lib/rateLimit';
import { sendMail } from '@/lib/mailer';
import { paymentConfirmationNotificationEmail } from '@/utils/emailTemplates';
import { CONTACT, FORMS, SITE } from '@/src/config/site';

function getRequestBaseUrl() {
  return getSiteBaseUrl();
}

// The checkout page shrinks photos before upload, so a real receipt is far below this.
const MAX_RECEIPT_CHARS = 900_000;
const RECEIPT_RE = /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/]+={0,2})$/;

export async function POST(request) {
  try {
    const { allowed } = rateLimit(`receipt:${clientIp(request)}`, { limit: 6, windowMs: 10 * 60 * 1000 });
    if (!allowed) {
      return NextResponse.json({ error: 'Too many uploads. Please wait a few minutes or WhatsApp us your receipt.' }, { status: 429 });
    }

    const body = await request.json().catch(() => null);
    const orderId = String(body?.orderId ?? '').trim().toUpperCase().slice(0, 40);
    const note = String(body?.note ?? '').trim().slice(0, 1500);
    const screenshotUrl = String(body?.screenshotUrl ?? '');
    const baseUrl = getRequestBaseUrl(request);

    if (!orderId) {
      return NextResponse.json(
        { error: 'Order ID is required' },
        { status: 400 }
      );
    }

    // Only an inline JPG / PNG / WebP photo is accepted: never a link or any other markup.
    const receipt = screenshotUrl ? RECEIPT_RE.exec(screenshotUrl) : null;
    if (screenshotUrl && (!receipt || screenshotUrl.length > MAX_RECEIPT_CHARS)) {
      return NextResponse.json({ error: 'Please attach a JPG, PNG or WebP photo of your receipt, or WhatsApp it to us.' }, { status: 400 });
    }
    if (!note && !receipt) {
      return NextResponse.json({ error: 'Attach your receipt photo or type the payment reference.' }, { status: 400 });
    }

    const order = await getOrder(orderId);
    if (!order) {
      return NextResponse.json(
        { error: 'Order not found' },
        { status: 404 }
      );
    }

    // 1. Record the customer's claim (the shop still has to check the money arrived)
    const updated = await markReceiptSubmitted(order.id || orderId, note, screenshotUrl);

    // 2. Send notification to shop admin
    const adminDest = process.env.ORDER_EMAIL || FORMS.destinations?.order || CONTACT.email;
    const attachments = receipt
      ? [{ filename: `receipt-${orderId}.${receipt[1] === 'jpeg' ? 'jpg' : receipt[1]}`, content: Buffer.from(receipt[2], 'base64'), cid: 'receipt' }]
      : undefined;
    const mail = await sendMail({
      to: adminDest,
      subject: `${SITE.name}: [Receipt Submitted - verify] Order ${order.orderNumber || order.id} - ${order.customer?.name || 'Customer'}`,
      html: paymentConfirmationNotificationEmail(order, note, receipt ? 'cid:receipt' : '', baseUrl),
      replyTo: order.customer?.email,
      attachments,
    });

    if (!updated?.persisted && !mail.sent) {
      return NextResponse.json({ error: 'We could not record your receipt. Please WhatsApp it to us instead.' }, { status: 502 });
    }

    // Deliberately no order data in the reply: knowing an order number must not reveal the customer's details.
    return NextResponse.json({
      success: true,
      message: 'Payment receipt received. Our dispatch team will verify settlement.',
    });
  } catch (err) {
    console.error('[api/order/confirm-payment] Error:', err);
    return NextResponse.json(
      { error: 'Failed to record payment confirmation' },
      { status: 500 }
    );
  }
}
