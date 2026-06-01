import React, { useState, useEffect } from 'react';
import { Activity, Database, Cpu, RefreshCw, Server } from 'lucide-react';

const TelemetryPanel = () => {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchMetrics = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/health');
      if (response.ok) {
        const data = await response.json();
        setMetrics(data);
      }
    } catch (err) {
      console.error("Failed to stream telemetry parameters:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMetrics();
    // Poll updates every 10 seconds like a real production datadog dashboard
    const interval = setInterval(fetchMetrics, 10000);
    return () => clearInterval(interval);
  }, []);

  if (loading && !metrics) {
    return <div style={{ color: '#94a3b8', fontSize: '14px' }}>Querying cluster telemetry engines...</div>;
  }

  return (
    <div className="glass-panel" style={{ 
      background: 'rgba(15, 23, 42, 0.4)', 
      border: '1px solid rgba(96, 165, 250, 0.2)', 
      padding: '20px', 
      borderRadius: '12px',
      marginTop: '30px'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <h4 style={{ color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem', fontWeight: '700' }}>
          <Activity size={18} style={{ color: '#60a5fa' }} /> DevOps & Core Telemetry Live Feed
        </h4>
        <span style={{ 
          background: 'rgba(16, 185, 129, 0.12)', 
          color: '#34d399', 
          padding: '2px 8px', 
          borderRadius: '12px', 
          fontSize: '11px', 
          fontWeight: '700',
          border: '1px solid rgba(52, 211, 153, 0.2)'
        }}>
          ● ENGINE: {metrics?.status}
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '15px' }}>
        
        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.03)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#94a3b8', fontSize: '11px', marginBottom: '4px' }}>
            <Database size={12} /> Gateway Link
          </div>
          <span style={{ color: '#fff', fontSize: '13px', fontWeight: '600' }}>{metrics?.database ? "Connected Atlas" : "Offline"}</span>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.03)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#94a3b8', fontSize: '11px', marginBottom: '4px' }}>
            <Cpu size={12} /> Heap Allocation
          </div>
          <span style={{ color: '#fff', fontSize: '13px', fontWeight: '600' }}>{metrics?.memoryUsage}</span>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.03)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#94a3b8', fontSize: '11px', marginBottom: '4px' }}>
            <Server size={12} /> Engine Uptime
          </div>
          <span style={{ color: '#60a5fa', fontSize: '13px', fontWeight: '600' }}>{metrics?.uptime}</span>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.03)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#94a3b8', fontSize: '11px', marginBottom: '4px' }}>
            <RefreshCw size={12} /> Cluster Catalog
          </div>
          <span style={{ color: '#fff', fontSize: '13px', fontWeight: '600' }}>{metrics?.catalogSize} Live Items</span>
        </div>

      </div>
    </div>
  );
};

export default TelemetryPanel;