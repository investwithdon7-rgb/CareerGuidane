import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ReactFlow, 
  Controls, 
  Background, 
  useNodesState, 
  useEdgesState,
  addEdge,
  Handle,
  Position
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { GraduationCap, Briefcase, Award, ChevronLeft, Loader } from 'lucide-react';
import { generatePathData } from '../services/aiService';
import './MindMap.css';

const CustomNode = ({ data }) => {
  const Icon = data.type === 'career' ? Briefcase : 
               data.type === 'scholarship' ? Award : GraduationCap;
  
  return (
    <div className={`custom-node ${data.type}`}>
      <Handle type="target" position={Position.Top} />
      <div className="node-icon">
        <Icon size={20} />
      </div>
      <div className="node-content">
        <div className="node-title">{data.label}</div>
        {data.desc && <div className="node-desc">{data.desc}</div>}
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

const nodeTypes = { custom: CustomNode };

const MindMap = ({ userData }) => {
  const navigate = useNavigate();
  
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPath = async () => {
      try {
        setLoading(true);
        const { nodes: aiNodes, edges: aiEdges } = await generatePathData(userData);
        setNodes(aiNodes);
        setEdges(aiEdges);
      } catch (err) {
        setError('Failed to generate path. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPath();
  }, [userData, setNodes, setEdges]);

  const onConnect = useCallback((params) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  if (loading) {
    return (
      <div className="page-container align-center justify-center">
        <div className="flex flex-col items-center">
          <Loader size={48} className="animate-spin text-gradient mb-4" />
          <h2>Generating Your Personal Map...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="mindmap-container animate-fade-in">
      <div className="mindmap-header glass-panel">
        <button onClick={() => navigate('/profile')} className="back-btn-mm">
          <ChevronLeft size={20} /> Back
        </button>
        <div>
          <h2 className="mm-title">Your Generated Path</h2>
          <p className="mm-subtitle">Click nodes to expand options or view details.</p>
        </div>
        <div className="mm-legend">
          <span className="legend-item"><div className="dot course"></div> Course</span>
          <span className="legend-item"><div className="dot career"></div> Career</span>
          <span className="legend-item"><div className="dot scholarship"></div> Scholarship</span>
        </div>
      </div>
      
      {error && <div className="absolute top-24 left-1/2 transform -translate-x-1/2 text-red-500 bg-red-100 p-4 rounded z-50">{error}</div>}

      <div className="react-flow-wrapper">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
        >
          <Background color="rgba(255, 255, 255, 0.1)" gap={16} />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
};

export default MindMap;
