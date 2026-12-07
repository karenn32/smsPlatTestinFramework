export function randomPhone(): string {
  // +38096 followed by 7 digits
  const digits = Array.from({ length: 7 }, () => Math.floor(Math.random() * 10)).join('');
  return `+38096${digits}`;
}

export function randomIp(): string {
  const octet = () => Math.floor(Math.random() * 254) + 1;
  return `${octet()}.${octet()}.${octet()}.${octet()}`;
}
