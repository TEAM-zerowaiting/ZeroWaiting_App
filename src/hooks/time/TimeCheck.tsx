export const isAllTimeMidnight = (time: Date[][]) => {
  return time.every(([start, end]) =>
    start.getHours() === 0 &&
    start.getMinutes() === 0 &&
    end.getHours() === 0 &&
    end.getMinutes() === 0
  );
};
