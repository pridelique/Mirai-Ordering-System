function crc16(data: string): string {
  let crc = 0xffff;
  for (let i = 0; i < data.length; i++) {
    let x = ((crc >> 8) ^ data.charCodeAt(i)) & 0xff;
    x ^= x >> 4;
    crc = ((crc << 8) ^ (x << 12) ^ (x << 5) ^ (x)) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

export function generatePromptPayPayload(phoneNumberOrId: string, amount: number): string {
  const target = phoneNumberOrId.replace(/[- ]/g, '');
  const targetType = target.length === 13 ? '0213' : '0113'; 
  const formattedTarget = target.length === 13 ? target : '0066' + target.substring(1);
  const amountStr = amount.toFixed(2);

  let payload = '000201' + '010211';
  const merchantInfo = '003200140320004001' + targetType + formattedTarget;
  payload += '30' + merchantInfo.length.toString().padStart(2, '0') + merchantInfo;
  payload += '5303764'; 
  payload += '54' + amountStr.length.toString().padStart(2, '0') + amountStr; 
  payload += '5802TH'; 
  payload += '6304'; 

  return payload + crc16(payload);
}