import { MetricNode } from '../types';

export const metricsData: MetricNode = {
  id: 'root',
  name: 'PROFIT',
  description: 'The ultimate metric that determines business success',
  formula: 'REVENUE - COST',
  importance: 'critical',
  children: [
    {
      id: 'revenue',
      name: 'REVENUE',
      description: 'Total income generated from the business',
      importance: 'critical',
      children: [
        {
          id: 'user-count',
          name: '1. USER COUNT',
          description: 'Number of users engaging with the product',
          importance: 'critical',
          children: [
            {
              id: 'acquisition',
              name: '1.1 Acquisition (New Users)',
              importance: 'high',
              children: [
                { id: 'installs', name: 'Installs', importance: 'high' },
                { id: 'unique-installers', name: 'Unique Installers', importance: 'high' },
                { id: 'dnu', name: 'Daily New Users (DNU)', importance: 'high' },
                { id: 'conv-rate', name: 'Conversion Rate (Impression → Install)', importance: 'medium' },
                { id: 'app-store-conv', name: 'App Store Conversion Rate', importance: 'medium' },
                { id: 'organic-installs', name: 'Organic Installs', importance: 'high' },
                { id: 'paid-installs', name: 'Paid Installs (UA)', importance: 'high' },
                { id: 'k-factor', name: 'K-Factor (Virality)', importance: 'medium' },
                { id: 'prereg', name: 'Pre-registration Signups', importance: 'low' }
              ]
            },
            {
              id: 'active-users',
              name: '1.2 Active Users',
              importance: 'critical',
              children: [
                { id: 'dau', name: 'DAU', description: 'Daily Active Users', importance: 'critical' },
                { id: 'wau', name: 'WAU', description: 'Weekly Active Users', importance: 'high' },
                { id: 'mau', name: 'MAU', description: 'Monthly Active Users', importance: 'critical' },
                { id: 'ccu', name: 'CCU / PCCU', description: 'Concurrent Users / Peak Concurrent Users', importance: 'high' },
                { id: 'session-freq', name: 'Session Frequency', importance: 'medium' }
              ]
            },
            {
              id: 'retention',
              name: '1.3 Retention & Returning Users',
              importance: 'critical',
              children: [
                { id: 'day1-retention', name: 'Day1 Retention', importance: 'critical' },
                { id: 'day7-retention', name: 'Day7 Retention', importance: 'critical' },
                { id: 'day30-retention', name: 'Day30 Retention', importance: 'critical' },
                { id: 'sticky-ratio', name: 'Sticky Ratio (DAU / MAU)', importance: 'high' },
                { id: 'churn-rate', name: 'Churn Rate', importance: 'high' },
                { id: 'resurrection-rate', name: 'Resurrection Rate', importance: 'medium' }
              ]
            },
            {
              id: 'high-value-segments',
              name: '1.4 High-Value User Segments',
              importance: 'high',
              children: [
                { id: 'pu', name: 'PU (Paying Users)', importance: 'critical' },
                { id: 'mpu', name: 'MPU (Monthly Paying Users)', importance: 'critical' },
                { id: 'whales', name: 'Whales', importance: 'high' },
                { id: 'dolphins', name: 'Dolphins', importance: 'medium' },
                { id: 'minnows', name: 'Minnows', importance: 'medium' }
              ]
            }
          ]
        },
        {
          id: 'spend-per-user',
          name: '2. SPEND PER USER',
          description: 'Revenue generated per user',
          importance: 'critical',
          children: [
            {
              id: 'iap-revenue',
              name: '2.1 In-App Purchase Revenue',
              importance: 'critical',
              children: [
                { id: 'arpu', name: 'ARPU', description: 'Average Revenue Per User', importance: 'critical' },
                { id: 'arppu', name: 'ARPPU', description: 'Average Revenue Per Paying User', importance: 'critical' },
                { id: 'arpdau', name: 'ARPDAU', description: 'Average Revenue Per DAU', importance: 'high' },
                { id: 'purchase-conv', name: 'Purchase Conversion Rate', importance: 'high' },
                { id: 'atv', name: 'Avg Transaction Value (ATV)', importance: 'high' },
                { id: 'purchase-freq', name: 'Purchase Frequency', importance: 'medium' },
                { id: 'ltv', name: 'Lifetime Value (LTV)', importance: 'critical' }
              ]
            },
            {
              id: 'ad-monetization',
              name: '2.2 Ad Monetization',
              importance: 'high',
              children: [
                { id: 'ecpm', name: 'eCPM', importance: 'high' },
                { id: 'fill-rate', name: 'Fill Rate', importance: 'medium' },
                { id: 'impression-volume', name: 'Impression Volume', importance: 'high' },
                { id: 'ads-per-user', name: 'Ads Watched per User', importance: 'medium' },
                { id: 'ctr', name: 'CTR', importance: 'medium' },
                { id: 'ad-engagement', name: 'Ad Engagement Rate', importance: 'medium' },
                { id: 'rpm', name: 'RPM (Revenue Per Mille)', importance: 'high' }
              ]
            }
          ]
        },
        {
          id: 'regional-revenue',
          name: '3. REGIONAL REVENUE BREAKDOWN',
          importance: 'medium',
          children: [
            { id: 'revenue-country', name: 'Revenue by Country', importance: 'medium' },
            { id: 'revenue-platform', name: 'Revenue by Platform (iOS/Android/PC)', importance: 'medium' },
            { id: 'revenue-channel', name: 'Revenue by Channel (Organic/Paid)', importance: 'medium' },
            { id: 'localization-roi', name: 'Localization Revenue ROI', importance: 'low' }
          ]
        }
      ]
    },
    {
      id: 'cost',
      name: 'COST',
      description: 'Total expenses to run the business',
      importance: 'critical',
      children: [
        {
          id: 'ua-cost',
          name: '1. USER ACQUISITION COST (UA)',
          importance: 'critical',
          children: [
            { id: 'cpi', name: 'CPI', description: 'Cost Per Install', importance: 'critical' },
            { id: 'cpa', name: 'CPA', description: 'Cost Per Acquisition', importance: 'high' },
            { id: 'cac', name: 'CAC', description: 'Customer Acquisition Cost', importance: 'critical' },
            { id: 'creative-cost', name: 'Creative Cost', importance: 'medium' },
            { id: 'ua-team-cost', name: 'UA Team Cost', importance: 'medium' },
            { id: 'fraud-loss', name: 'Fraud Loss (fake installs)', importance: 'medium' },
            { id: 'cpm', name: 'CPM (ad buying)', importance: 'high' }
          ]
        },
        {
          id: 'operating-cost',
          name: '2. OPERATING COST',
          importance: 'high',
          children: [
            { id: 'support-cost', name: 'Customer Support Cost', importance: 'medium' },
            { id: 'tickets-per-user', name: 'Tickets per User', importance: 'low' },
            { id: 'refund-rate', name: 'Refund Rate', importance: 'medium' },
            { id: 'app-store-fees', name: 'App Store Fees', importance: 'high' },
            {
              id: 'localization-cost',
              name: 'Localization Cost',
              importance: 'low',
              children: [
                { id: 'cost-per-word', name: 'Cost Per Word', importance: 'low' },
                { id: 'translation-quality', name: 'Translation Quality Score', importance: 'low' },
                { id: 'turnaround-time', name: 'Turnaround Time', importance: 'low' },
                { id: 'regional-conv-lift', name: 'Regional Conversion Lift', importance: 'low' }
              ]
            }
          ]
        },
        {
          id: 'liveops-cost',
          name: '3. LIVEOPS COST',
          importance: 'medium',
          children: [
            { id: 'event-cost', name: 'Event Production Cost', importance: 'medium' },
            { id: 'content-cost', name: 'Content Creation Cost', importance: 'medium' },
            { id: 'ab-test-cost', name: 'A/B Test Cost', importance: 'low' },
            { id: 'crm-cost', name: 'CRM / in-game Marketing Cost', importance: 'medium' }
          ]
        },
        {
          id: 'infrastructure-cost',
          name: '4. INFRASTRUCTURE & PLATFORM COST',
          importance: 'high',
          children: [
            {
              id: 'server-cost',
              name: 'Server Cost',
              importance: 'high',
              children: [
                { id: 'cost-per-ccu', name: 'Cost Per CCU', importance: 'high' },
                { id: 'scaled-cost', name: 'Scaled Cost Per Region', importance: 'medium' },
                { id: 'bandwidth-cost', name: 'Bandwidth Cost', importance: 'medium' },
                { id: 'cloud-fees', name: 'Cloud Provider Fees', importance: 'high' }
              ]
            },
            {
              id: 'server-performance',
              name: 'Server Performance Metrics',
              importance: 'medium',
              children: [
                { id: 'latency', name: 'Latency', importance: 'high' },
                { id: 'packet-loss', name: 'Packet Loss', importance: 'medium' },
                { id: 'throughput', name: 'Throughput', importance: 'medium' },
                { id: 'cpu-usage', name: 'CPU Usage', importance: 'medium' },
                { id: 'ram-usage', name: 'RAM Usage', importance: 'medium' },
                { id: 'crash-rate', name: 'Crash Rate', importance: 'high' },
                { id: 'error-rate', name: 'Error Rate', importance: 'high' }
              ]
            },
            { id: 'build-pipeline-cost', name: 'Build Pipeline / Deployment Cost', importance: 'low' }
          ]
        },
        {
          id: 'team-overhead',
          name: '5. TEAM & OVERHEAD COST',
          importance: 'high',
          children: [
            { id: 'dev-team-cost', name: 'Dev Team Cost', importance: 'high' },
            { id: 'qa-cost', name: 'QA Cost', importance: 'medium' },
            { id: 'pm-cost', name: 'Product/PM Cost', importance: 'medium' },
            { id: 'data-team-cost', name: 'Data Team Cost', importance: 'medium' },
            { id: 'art-cost', name: 'Art & Creative Cost', importance: 'medium' },
            { id: 'software-licenses', name: 'Software Licenses (Unity, Jira, etc.)', importance: 'low' },
            { id: 'office-overhead', name: 'Office / General Overhead', importance: 'low' }
          ]
        }
      ]
    }
  ]
};
