import timezone from "dayjs/plugin/timezone";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import utc from "dayjs/plugin/utc";        // optional: normalize timezones
dayjs.extend(relativeTime);

// ✅ Mock service to simulate fetch
export function formatDateTime(datetimeStr) {
  const now = dayjs();
  const created = dayjs(datetimeStr);
  const diffDays = now.diff(created, "day");
  if (diffDays >= 1) {
    return created.format("MMM D, YYYY");
  } else {
    return created.fromNow(); // "5 minutes ago", "an hour ago"
  }
}
