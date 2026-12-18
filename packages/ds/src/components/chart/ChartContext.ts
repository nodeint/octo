'use client';

import * as React from 'react';

import type { ChartConfig } from '../../lib/chart';

const ChartContext = React.createContext<ChartConfig | null>(null);

function useChartConfig(part: string): ChartConfig {
  const config = React.useContext(ChartContext);
  if (config === null) {
    throw new Error(`[Chart] ${part} must be rendered inside Chart.Root`);
  }
  return config;
}

export { ChartContext, useChartConfig };
