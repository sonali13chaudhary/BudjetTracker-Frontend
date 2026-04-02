import { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const BudgetChart = ({ budget, expenses }) => {
  const chartRef = useRef(null);
  
  useEffect(() => {
    if (!chartRef.current) return;
    
    d3.select(chartRef.current).selectAll("*").remove();
    
    const width = chartRef.current.clientWidth;
    const height = 280;
    const margin = { top: 20, right: 30, bottom: 30, left: 40 };
    
    const svg = d3.select(chartRef.current)
      .append("svg")
      .attr("width", width)
      .attr("height", height);
    
    const data = [
      { name: "Budget", value: budget },
      { name: "Expenses", value: expenses }
    ];
    
    const x = d3.scaleBand()
      .domain(data.map(d => d.name))
      .range([margin.left, width - margin.right])
      .padding(0.3);
    
    const y = d3.scaleLinear()
      .domain([0, Math.max(budget, expenses) * 1.2])
      .range([height - margin.bottom, margin.top]);
    
    svg.selectAll("rect")
      .data(data)
      .join("rect")
      .attr("x", d => x(d.name))
      .attr("y", d => y(d.value))
      .attr("width", x.bandwidth())
      .attr("height", d => height - margin.bottom - y(d.value))
      .attr("fill", (d, i) => i === 0 ? "#3B82F6" : "#EF4444");
    
    svg.selectAll(".value-label")
      .data(data)
      .join("text")
      .attr("class", "value-label")
      .attr("x", d => x(d.name) + x.bandwidth() / 2)
      .attr("y", d => y(d.value) - 5)
      .attr("text-anchor", "middle")
      .text(d => `₹${d.value}`);
    
    svg.append("g")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(x));
    
  }, [budget, expenses]);
  
  return <div ref={chartRef} className="w-full h-64"></div>;
};

export default BudgetChart;