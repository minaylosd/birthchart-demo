export function convertTimeZoneFormat(timezoneOffset: string): string {
  return timezoneOffset.replace(/([+-]\d{2})(\d{2})/, "$1:$2");
}