import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { MetricNode, D3Node } from '../types';

interface MindMapProps {
  data: MetricNode;
  onNodeSelect?: (node: MetricNode) => void;
}

const MindMap = ({ data, onNodeSelect }: MindMapProps) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  useEffect(() => {
    if (!svgRef.current || dimensions.width === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const width = dimensions.width;
    const height = dimensions.height;
    const margin = { top: 20, right: 120, bottom: 20, left: 120 };

    const g = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.1, 3])
      .on('zoom', (event) => {
        g.attr('transform', event.transform);
      });

    svg.call(zoom);

    const tree = d3.tree<MetricNode>()
      .size([height - margin.top - margin.bottom, width - margin.left - margin.right])
      .separation((a, b) => (a.parent === b.parent ? 1 : 1.2));

    const root = d3.hierarchy(data) as D3Node;
    root.x0 = height / 2;
    root.y0 = 0;

    // Expand all nodes on initial load - recursively expand everything
    function expandAll(d: D3Node) {
      if (d._children) {
        d.children = d._children;
        d._children = undefined;
      }
      if (d.children) {
        d.children.forEach(expandAll);
      }
    }
    expandAll(root);

    update(root);

    function update(source: D3Node) {
      const treeData = tree(root);
      const nodes = treeData.descendants();
      const links = treeData.links();

      // Normalize for fixed-depth and preserve custom positions
      nodes.forEach((d: any) => {
        if (!d.customX) d.customX = null;
        if (!d.customY) d.customY = null;
        
        // Use custom position if dragged, otherwise use tree layout
        d.x = d.customX !== null ? d.customX : d.x;
        d.y = d.customY !== null ? d.customY : d.depth * 250;
      });

      // Update nodes
      const node = g.selectAll<SVGGElement, D3Node>('g.node')
        .data(nodes, (d: any) => d.data.id);

      // Drag behavior
      const drag = d3.drag<SVGGElement, any>()
        .on('start', function(event) {
          d3.select(this).raise();
          event.sourceEvent.stopPropagation();
        })
        .on('drag', function(event, d: any) {
          d.customX = event.y;
          d.customY = event.x;
          d3.select(this).attr('transform', `translate(${d.customY},${d.customX})`);
        })
        .on('end', function() {
          update(source);
        });

      // Enter new nodes
      const nodeEnter = node.enter().append('g')
        .attr('class', 'node')
        .attr('transform', () => `translate(${source.y0},${source.x0})`)
        .style('cursor', 'move')
        .call(drag)
        .on('click', (event, d: any) => {
          // Only handle click if not dragging
          if (event.defaultPrevented) return;
          event.stopPropagation();
          if (d.children) {
            d._children = d.children;
            d.children = undefined;
          } else if (d._children) {
            d.children = d._children;
            d._children = undefined;
          }
          update(d);
          if (onNodeSelect) {
            onNodeSelect(d.data);
          }
        });

      // Add circles for nodes
      nodeEnter.append('circle')
        .attr('r', 8)
        .style('fill', (d: any) => {
          const importance = d.data.importance;
          if (importance === 'critical') return '#ef4444';
          if (importance === 'high') return '#f59e0b';
          if (importance === 'medium') return '#3b82f6';
          return '#6b7280';
        })
        .style('stroke', '#1f2937')
        .style('stroke-width', '2px');

      // Add labels
      nodeEnter.append('text')
        .attr('dy', '.35em')
        .attr('x', (d: any) => d.children || d._children ? -13 : 13)
        .attr('text-anchor', (d: any) => d.children || d._children ? 'end' : 'start')
        .text((d: any) => d.data.name)
        .style('fill', '#f9fafb')
        .style('font-size', '12px')
        .style('font-weight', '500');

      // Add indicator for collapsed nodes
      nodeEnter.append('circle')
        .attr('r', 4)
        .attr('cx', 0)
        .attr('cy', 0)
        .style('fill', '#60a5fa')
        .style('display', (d: any) => d._children ? 'block' : 'none');

      // Update existing nodes
      const nodeUpdate = nodeEnter.merge(node as any);

      // Apply drag behavior to all nodes (new and existing)
      nodeUpdate.call(drag);

      nodeUpdate.transition()
        .duration(500)
        .attr('transform', (d: any) => `translate(${d.y},${d.x})`);

      nodeUpdate.select('circle:first-child')
        .attr('r', 8)
        .style('fill', (d: any) => {
          const importance = d.data.importance;
          if (importance === 'critical') return '#ef4444';
          if (importance === 'high') return '#f59e0b';
          if (importance === 'medium') return '#3b82f6';
          return '#6b7280';
        });

      nodeUpdate.select('circle:last-child')
        .style('display', (d: any) => d._children ? 'block' : 'none');

      // Remove exiting nodes
      const nodeExit = node.exit().transition()
        .duration(500)
        .attr('transform', () => `translate(${source.y},${source.x})`)
        .remove();

      nodeExit.select('circle')
        .attr('r', 0);

      nodeExit.select('text')
        .style('fill-opacity', 0);

      // Update links
      const link = g.selectAll<SVGPathElement, any>('path.link')
        .data(links, (d: any) => d.target.data.id);

      // Enter new links
      const linkEnter = link.enter().insert('path', 'g')
        .attr('class', 'link')
        .attr('d', () => {
          const o = { x: source.x0!, y: source.y0! };
          return diagonal(o, o);
        })
        .style('fill', 'none')
        .style('stroke', '#4b5563')
        .style('stroke-width', '2px')
        .style('stroke-opacity', 0.6);

      // Update existing links
      const linkUpdate = linkEnter.merge(link);

      linkUpdate.transition()
        .duration(500)
        .attr('d', (d: any) => diagonal(d.source, d.target));

      // Remove exiting links
      link.exit().transition()
        .duration(500)
        .attr('d', () => {
          const o = { x: source.x!, y: source.y! };
          return diagonal(o, o);
        })
        .remove();

      // Store old positions for transition
      nodes.forEach((d: any) => {
        d.x0 = d.x;
        d.y0 = d.y;
      });
    }

    function diagonal(s: { x: number; y: number }, d: { x: number; y: number }) {
      return `M ${s.y} ${s.x}
              C ${(s.y + d.y) / 2} ${s.x},
                ${(s.y + d.y) / 2} ${d.x},
                ${d.y} ${d.x}`;
    }

  }, [data, dimensions, onNodeSelect]);

  return (
    <div ref={containerRef} className="w-full h-full bg-gray-900 relative">
      <svg ref={svgRef} width="100%" height="100%" />
      
      {/* Instructions overlay */}
      <div className="absolute bottom-4 left-4 bg-gray-800/90 border border-gray-700 rounded-lg p-3 text-xs text-gray-300 max-w-xs backdrop-blur-sm">
        <div className="font-semibold text-white mb-2">How to use:</div>
        <ul className="space-y-1">
          <li>• <strong>Drag</strong> nodes to reposition them</li>
          <li>• <strong>Click</strong> nodes to collapse/expand branches</li>
          <li>• <strong>Scroll</strong> to zoom in/out</li>
          <li>• <strong>Drag background</strong> to pan around</li>
        </ul>
      </div>
    </div>
  );
};

export default MindMap;
