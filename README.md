# KPI Metrics Mindmap - Interactive Business Metrics Visualization

An interactive mindmap application for visualizing and brainstorming business metrics, inspired by the article ["Only 100 Metrics Matter" by Chandra Narayanan](https://opinionatedintelligence.substack.com/p/only-100-metrics-matter).

## Overview

This tool helps business stakeholders visualize metric hierarchies using the decomposition principle - breaking down top-level business goals (like Profit) into their core drivers and sub-metrics. It enables teams to identify which metrics truly matter for their KPIs and answer the critical question: **Do what we try to optimize and measure actually matter?**

## Key Concepts

### The "Only 100 Metrics Matter" Principle

- **~100 canonical metrics** explain about 90% of what's happening in your business
- **Decomposition** breaks complex metrics into actionable levers
- **Hierarchy** organizes metrics in a tree structure showing relationships
- **Importance levels** help prioritize what to focus on

### Metric Decomposition Example

```
Profit = Revenue - Cost
  Revenue = Users × Spend per User
    Users = Acquisition + Active + Retained
    Spend per User = ARPU + Ad Revenue
  Cost = UA Cost + Operating Cost + Infrastructure Cost
```

## Features

- **Interactive Mindmap**: Click to expand/collapse nodes and explore the metric hierarchy
- **Zoom & Pan**: Navigate large metric trees with mouse wheel and drag
- **Importance Levels**: Color-coded nodes (Red=Critical, Amber=High, Blue=Medium, Gray=Low)
- **Detailed View**: Sidebar shows formulas, descriptions, and relationships
- **Pre-loaded Metrics**: Comprehensive profit/revenue/cost metrics for mobile apps and games

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open your browser to the URL shown in the terminal (typically http://localhost:5173)

### Build for Production

```bash
npm run build
```

## How to Use

1. **Explore the Tree**: Click on metric nodes to expand/collapse their sub-metrics
2. **Check Importance**: Node colors indicate metric importance (see legend in sidebar)
3. **View Details**: Click any node to see its description, formula, and related metrics
4. **Brainstorm**: Use this to align your team on which metrics drive your business
5. **Ask the Question**: Do the metrics you're optimizing actually matter?

## Metric Structure

The application includes a comprehensive metric tree covering:

- **Profit** (Root)
  - **Revenue**
    - User Count (Acquisition, Active Users, Retention, High-Value Segments)
    - Spend per User (IAP Revenue, Ad Monetization)
    - Regional Revenue Breakdown
  - **Cost**
    - User Acquisition Cost
    - Operating Cost
    - LiveOps Cost
    - Infrastructure & Platform Cost
    - Team & Overhead Cost

## Tech Stack

- **React** - UI framework
- **TypeScript** - Type safety
- **D3.js** - Interactive visualization
- **TailwindCSS** - Styling
- **Vite** - Build tool
- **Lucide React** - Icons

## Customization

You can customize the metric tree by editing `src/data/metricsData.ts`. Each metric node can have:

- `id`: Unique identifier
- `name`: Display name
- `description`: Explanation of the metric
- `formula`: How it's calculated
- `importance`: 'critical' | 'high' | 'medium' | 'low'
- `owner`: Team or person responsible
- `children`: Array of sub-metrics

## Inspiration

This tool is based on principles from:
- [Only 100 Metrics Matter](https://opinionatedintelligence.substack.com/p/only-100-metrics-matter) by Chandra Narayanan
- Metric decomposition practices from companies like Meta
- The concept of canonical metrics and metric trees

## License

MIT

---

**Remember**: Focus beats volume. Truth replaces noise. Only ~100 metrics matter.
