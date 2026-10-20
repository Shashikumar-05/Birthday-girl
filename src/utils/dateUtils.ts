export interface CountdownResult {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isToday: boolean;
  isPassed: boolean;
  isValid: boolean;
  formattedTargetDate: string;
}

export function calculateBirthdayCountdown(birthdayDateString: string): CountdownResult {
  if (!birthdayDateString || birthdayDateString.includes("[HER BIRTHDAY]")) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isToday: false,
      isPassed: false,
      isValid: false,
      formattedTargetDate: "Set Birthday Date",
    };
  }

  try {
    const now = new Date();
    // Parse target date
    const target = new Date(birthdayDateString);
    if (isNaN(target.getTime())) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        isToday: false,
        isPassed: false,
        isValid: false,
        formattedTargetDate: "Invalid Date",
      };
    }

    // Check if today matches month and day
    const isSameDayAndMonth =
      now.getDate() === target.getDate() && now.getMonth() === target.getMonth();

    if (isSameDayAndMonth) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        isToday: true,
        isPassed: false,
        isValid: true,
        formattedTargetDate: target.toLocaleDateString(undefined, {
          month: "long",
          day: "numeric",
        }),
      };
    }

    // Next birthday occurrence
    let targetYear = now.getFullYear();
    let nextBirthday = new Date(
      targetYear,
      target.getMonth(),
      target.getDate(),
      0,
      0,
      0,
      0
    );

    // If nextBirthday has passed this year, look at next year
    if (nextBirthday.getTime() < now.getTime()) {
      targetYear += 1;
      nextBirthday = new Date(
        targetYear,
        target.getMonth(),
        target.getDate(),
        0,
        0,
        0,
        0
      );
    }

    const diffMs = nextBirthday.getTime() - now.getTime();

    if (diffMs <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        isToday: true,
        isPassed: false,
        isValid: true,
        formattedTargetDate: target.toLocaleDateString(undefined, {
          month: "long",
          day: "numeric",
        }),
      };
    }

    const seconds = Math.floor((diffMs / 1000) % 60);
    const minutes = Math.floor((diffMs / (1000 * 60)) % 60);
    const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    return {
      days,
      hours,
      minutes,
      seconds,
      isToday: false,
      isPassed: false,
      isValid: true,
      formattedTargetDate: target.toLocaleDateString(undefined, {
        month: "long",
        day: "numeric",
      }),
    };
  } catch {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isToday: false,
      isPassed: false,
      isValid: false,
      formattedTargetDate: "Date Not Configured",
    };
  }
}
