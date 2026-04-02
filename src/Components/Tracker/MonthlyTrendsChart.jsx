import { useEffect, useRef } from "react";
import * as d3 from "d3";

const MonthlyTrendsChart = ({monthlyData}) => {
  const chartRef = useRef(null);

  useEffect(() => {
    if (!chartRef.current) return;

    d3.select(chartRef.current).selectAll("*").remove();

    const width = chartRef.current.clientWidth;
    const height = 350;
    const margin = { top: 20, right: 30, bottom: 30, left: 60 };

    const svg = d3
      .select(chartRef.current)
      .append("svg")
      .attr("width", width)
      .attr("height", height);

    const x = d3
      .scaleBand()
      .domain(monthlyData.map((d) => d.month))
      .range([margin.left, width - margin.right])
      .padding(0.3);

    const y = d3
      .scaleLinear()
      .domain([
        0,
        d3.max(monthlyData, (d) => Math.max(d.income, d.expenses)) * 1.2,
      ])
      .range([height - margin.bottom, margin.top]);

    const incomeLine = d3
      .line()
      .x((d) => x(d.month) + x.bandwidth() / 2)
      .y((d) => y(d.income));

    const expenseLine = d3
      .line()
      .x((d) => x(d.month) + x.bandwidth() / 2)
      .y((d) => y(d.expenses));

    svg
      .append("path")
      .datum(monthlyData)
      .attr("fill", "none")
      .attr("stroke", "#4CAF50")
      .attr("stroke-width", 2)
      .attr("d", incomeLine);

    svg
      .append("path")
      .datum(monthlyData)
      .attr("fill", "none")
      .attr("stroke", "#F44336")
      .attr("stroke-width", 2)
      .attr("d", expenseLine);

    svg
      .selectAll(".income-dot")
      .data(monthlyData)
      .join("circle")
      .attr("class", "income-dot")
      .attr("cx", (d) => x(d.month) + x.bandwidth() / 2)
      .attr("cy", (d) => y(d.income))
      .attr("r", 5)
      .attr("fill", "#4CAF50");

    svg
      .selectAll(".expense-dot")
      .data(monthlyData)
      .join("circle")
      .attr("class", "expense-dot")
      .attr("cx", (d) => x(d.month) + x.bandwidth() / 2)
      .attr("cy", (d) => y(d.expenses))
      .attr("r", 5)
      .attr("fill", "#F44336");

    svg
      .selectAll(".income-label")
      .data(monthlyData)
      .join("text")
      .attr("class", "income-label")
      .attr("x", (d) => x(d.month) + x.bandwidth() / 2)
      .attr("y", (d) => y(d.income) - 10)
      .attr("text-anchor", "middle")
      .attr("font-size", "10px")
      .text((d) => `₹${d.income}`);

    svg
      .selectAll(".expense-label")
      .data(monthlyData)
      .join("text")
      .attr("class", "expense-label")
      .attr("x", (d) => x(d.month) + x.bandwidth() / 2)
      .attr("y", (d) => y(d.expenses) + 15)
      .attr("text-anchor", "middle")
      .attr("font-size", "10px")
      .text((d) => `₹${d.expenses}`);

    svg
      .append("g")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(x));

    svg
      .append("g")
      .attr("transform", `translate(${margin.left},0)`)
      .call(
        d3
          .axisLeft(y)
          .ticks(5)
          .tickFormat((d) => `₹${d}`)
      );

    const legend = svg
      .append("g")
      .attr(
        "transform",
        `translate(${width - margin.right - 100},${margin.top})`
      );

    legend
      .append("circle")
      .attr("cx", 0)
      .attr("cy", 0)
      .attr("r", 5)
      .attr("fill", "#4CAF50");

    legend
      .append("text")
      .attr("x", 10)
      .attr("y", 5)
      .text("Income")
      .attr("font-size", "12px");

    legend
      .append("circle")
      .attr("cx", 0)
      .attr("cy", 20)
      .attr("r", 5)
      .attr("fill", "#F44336");

    legend
      .append("text")
      .attr("x", 10)
      .attr("y", 25)
      .text("Expenses")
      .attr("font-size", "12px");
  }, []);

  return <div ref={chartRef} className="w-full h-72"></div>;
};

export default MonthlyTrendsChart;
