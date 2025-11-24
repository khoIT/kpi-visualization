export interface MetricNode {
  id: string;
  name: string;
  description?: string;
  children?: MetricNode[];
  formula?: string;
  importance?: 'critical' | 'high' | 'medium' | 'low';
  owner?: string;
  collapsed?: boolean;
}

export interface D3Node extends d3.HierarchyNode<MetricNode> {
  x: number;
  y: number;
  x0?: number;
  y0?: number;
  _children?: D3Node[];
}
