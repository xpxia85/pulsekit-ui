import { useEffect, useRef, useState } from "react";
import * as echarts from "echarts/core";
import { LineChart } from "echarts/charts";
import { GridComponent, TooltipComponent } from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";
import type { EChartsCoreOption } from "echarts/core";
import type { DashboardTrend } from "../types";
import { useChartColors, type ChartColors } from "../use-chart-colors";

// 按需注册，只打包折线图所需的模块，避免把整个 ECharts 打进产物
echarts.use([LineChart, GridComponent, TooltipComponent, CanvasRenderer]);

export interface TrendChartProps {
  trend: DashboardTrend;
  /** 无障碍描述，屏幕阅读器读这句话 */
  ariaLabel?: string;
}

/** 把 #rrggbb 转成带透明度的 rgba；非 hex 色值直接回落并使用 area 透明度 */
function withAlpha(color: string, alpha: number): string {
  const match = /^#([0-9a-f]{6})$/i.exec(color.trim());
  if (!match) return color;
  const hex = match[1];
  const red = Number.parseInt(hex.slice(0, 2), 16);
  const green = Number.parseInt(hex.slice(2, 4), 16);
  const blue = Number.parseInt(hex.slice(4, 6), 16);
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

/** 根据数据与语义色生成 ECharts 配置 */
function buildOption(trend: DashboardTrend, colors: ChartColors): EChartsCoreOption {
  const unit = trend.unit ?? "";

  return {
    animationDuration: 280,
    grid: { left: 4, right: 10, top: 24, bottom: 0, containLabel: true },
    tooltip: {
      trigger: "axis",
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderWidth: 1,
      padding: [8, 12],
      textStyle: { color: colors.foreground, fontSize: 12 },
      axisPointer: { lineStyle: { color: colors.border } },
      valueFormatter: (value: number | string) => `${value}${unit}`,
    },
    xAxis: {
      type: "category",
      data: trend.categories,
      boundaryGap: false,
      axisLine: { lineStyle: { color: colors.border } },
      axisTick: { show: false },
      axisLabel: { color: colors.mutedForeground, fontSize: 11, margin: 12 },
    },
    yAxis: {
      type: "value",
      splitLine: { lineStyle: { color: colors.border, type: "dashed" } },
      axisLabel: { color: colors.mutedForeground, fontSize: 11 },
    },
    series: trend.series.map((series, index) => {
      const isPrimary = index === 0;
      const color = isPrimary ? colors.primary : colors.mutedForeground;

      return {
        name: series.name,
        type: "line",
        smooth: 0.35,
        showSymbol: false,
        symbolSize: 6,
        data: series.points,
        lineStyle: {
          width: 2,
          color,
          type: series.dashed ? "dashed" : "solid",
          opacity: series.dashed ? 0.7 : 1,
        },
        itemStyle: { color },
        areaStyle: isPrimary
          ? {
              opacity: 1,
              color: {
                type: "linear",
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [
                  { offset: 0, color: withAlpha(colors.primary, 0.18) },
                  { offset: 1, color: withAlpha(colors.primary, 0) },
                ],
              },
            }
          : undefined,
      };
    }),
  };
}

/**
 * 趋势图：ECharts 按需引入，颜色全部来自设计令牌，主题切换自动重绘。
 * 容器高度由外部控制（默认 260px），宽度自适应。
 */
export function TrendChart({ trend, ariaLabel }: TrendChartProps) {
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  const instanceRef = useRef<ReturnType<typeof echarts.init> | null>(null);
  const colors = useChartColors(container);

  // 初始化实例并跟随容器尺寸变化
  useEffect(() => {
    if (!container) return;

    const instance = echarts.init(container, undefined, { renderer: "canvas" });
    instanceRef.current = instance;

    const resizeObserver = new ResizeObserver(() => instance.resize());
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      instance.dispose();
      instanceRef.current = null;
    };
  }, [container]);

  // 数据或主题色变化时整体重设配置
  useEffect(() => {
    instanceRef.current?.setOption(buildOption(trend, colors), true);
  }, [trend, colors]);

  return (
    <div
      ref={setContainer}
      role="img"
      aria-label={ariaLabel ?? `${trend.series.map((item) => item.name).join("、")}趋势图`}
      className="h-[260px] w-full"
    />
  );
}
