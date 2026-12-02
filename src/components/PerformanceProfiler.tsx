import { Profiler } from "react";

import type {
  ReactNode,
  ProfilerOnRenderCallback,
} from "react";

interface PerformanceProfilerProps {
  id: string;
  children: ReactNode;
}

const handleRender: ProfilerOnRenderCallback = (
  id,
  phase,
  actualDuration,
  baseDuration,
  startTime,
  commitTime
) => {

  console.table({
    component: id,
    phase,
    actualDuration:
      actualDuration.toFixed(2) + " ms",
    baseDuration:
      baseDuration.toFixed(2) + " ms",
    startTime:
      startTime.toFixed(2) + " ms",
    commitTime:
      commitTime.toFixed(2) + " ms",
  });
};

export default function PerformanceProfiler({
  id,
  children,
}: PerformanceProfilerProps) {

  return (
    <Profiler
      id={id}
      onRender={handleRender}
    >
      {children}
    </Profiler>
  );
}