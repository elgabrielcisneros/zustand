export type Time = {
  time: Date;
  duration: number;
  startTime: Date;
  elapsedTime: number;
};

export type PomodoroStatus = {
  status: "not_started" | "running" | "paused" | "resting" | "finished";
};
