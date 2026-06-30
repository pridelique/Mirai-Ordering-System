import generatePayload from "promptpay-qr";
import QRCode from "qrcode";
const PROMPTPAY_ID = "0105553016125";

export function generatePromptPayPayload(amount: number): string {
  return generatePayload(PROMPTPAY_ID, {
    amount,
  });
}

const payload = generatePromptPayPayload(199);

const qr = await QRCode.toDataURL(payload);