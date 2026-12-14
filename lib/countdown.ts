/**
 * Countdown calculation utility.
 * Guaranteed never to return negative values or invalid formats.
 */

export interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isOver: boolean;
  statusText: string;
}

export function calculateTimeRemaining(targetIsoString: string, currentTimestamp = Date.now()): TimeRemaining {
  const targetTime = new Date(targetIsoString).getTime();
  
  if (!targetIsoString || isNaN(targetTime)) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isOver: true,
      statusText: "Date to be announced",
    };
  }

  const diffMs = targetTime - currentTimestamp;

  if (diffMs <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isOver: true,
      statusText: "The event has begun. Thank you for coming.",
    };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / (3600 * 24));
  const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = Math.floor(totalSeconds % 60);

  return {
    days,
    hours,
    minutes,
    seconds,
    isOver: false,
    statusText: `${days}d ${hours}h ${minutes}m ${seconds}s until the descent`,
  };
}

/**
 * Format helper that ensures clean two-digit padding (no '000' or garbage numbers).
 */
export function formatCountdownUnit(val: number): string {
  const safeVal = Math.max(0, Math.floor(val));
  return safeVal < 10 ? `0${safeVal}` : `${safeVal}`;
}
