import { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const CategoryPieChart = ({ categoryTotals }) => {
  const chartRef = useRef(null);
  
  useEffect(() => {
    if (!chartRef.current || !categoryTotals) return;
    
    const expenseCategories = Object.entries(categoryTotals)
      .filter(([_, data]) => data.type === 'Expense')
      .map(([name, data]) => ({ name, value: data.total, color: data.color }));
    
    if (expenseCategories.length === 0) return;
    
    d3.select(chartRef.current).selectAll("*").remove();
    
    const width = chartRef.current.clientWidth;
    const height = 305;
    const radius = Math.min(width, height) / 2;
    
    const svg = d3.select(chartRef.current)
      .append("svg")
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${width / 2},${height / 2})`);
    
    const pie = d3.pie()
      .value(d => d.value)
      .sort(null);
    
    const arc = d3.arc()
      .innerRadius(radius * 0.4)
      .outerRadius(radius * 0.8);
    
    const arcs = svg.selectAll("arc")
      .data(pie(expenseCategories))
      .enter()
      .append("g");
    
    arcs.append("path")
      .attr("d", arc)
      .attr("fill", d => d.data.color);
    
    const labelArc = d3.arc()
      .innerRadius(radius * 0.9)
      .outerRadius(radius * 0.9);
    
    arcs.append("text")
      .attr("transform", d => `translate(${labelArc.centroid(d)})`)
      .attr("text-anchor", "middle")
      .attr("font-size", "12px")
      .text(d => d.data.name);
      
    const legend = svg.selectAll(".legend")
      .data(expenseCategories)
      .enter()
      .append("g")
      .attr("class", "legend")
      .attr("transform", (d, i) => `translate(-${width/2 - 10},${-height/2 + 20 + i * 20})`);
      
    legend.append("rect")
      .attr("width", 10)
      .attr("height", 10)
      .attr("fill", d => d.color);
      
    legend.append("text")
      .attr("x", 15)
      .attr("y", 10)
      .attr("font-size", "12px")
      .text(d => `${d.name}: ₹${d.value}`);
    
  }, [categoryTotals]);
  
  return <div ref={chartRef} className="w-full h-72"></div>;
};

export default CategoryPieChart;