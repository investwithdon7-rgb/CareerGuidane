import { createClient } from '@supabase/supabase-js';

// Setup your Supabase URL and Anon Key in a .env file:
// VITE_SUPABASE_URL=your_project_url
// VITE_SUPABASE_ANON_KEY=your_anon_key

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder_key';

export const supabase = createClient(supabaseUrl, supabaseKey);

export const generatePathData = async (userData) => {
  try {
    // If Supabase environment variables are missing, simulate a response
    // so the app still works visually during testing.
    if (supabaseUrl.includes('placeholder')) {
      console.warn("Using placeholder Supabase URL. Simulating API response.");
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            nodes: [
              { id: 'root', type: 'custom', position: { x: 400, y: 50 }, data: { label: `Profile: ${userData.qualification}`, desc: userData.stream || userData.interests, type: 'root' } },
              { id: 'course1', type: 'custom', position: { x: 200, y: 200 }, data: { label: 'BSc Software Engineering', desc: 'UCSC / SLIIT', type: 'course' } },
              { id: 'course2', type: 'custom', position: { x: 600, y: 200 }, data: { label: 'Diploma in IT', desc: 'NIBM', type: 'course' } },
              { id: 'career1', type: 'custom', position: { x: 300, y: 350 }, data: { label: 'Software Engineer', desc: 'High demand', type: 'career' } },
            ],
            edges: [
              { id: 'e1', source: 'root', target: 'course1', animated: true },
              { id: 'e2', source: 'root', target: 'course2', animated: true },
              { id: 'e3', source: 'course1', target: 'career1', animated: true },
            ]
          });
        }, 1500);
      });
    }

    // Call the Supabase Edge Function
    const { data, error } = await supabase.functions.invoke('generate-path', {
      body: { userData },
    });

    if (error) throw error;
    
    // Map the returned generic JSON nodes to React Flow custom nodes
    const formattedNodes = data.nodes.map((node, index) => {
      // Very basic auto-layout logic for dynamic nodes
      const yOffset = node.type === 'root' ? 50 : node.type === 'course' ? 200 : 350;
      const xOffset = 100 + (index * 150) % 800; // spread them out
      
      return {
        id: node.id,
        type: 'custom',
        position: { x: xOffset, y: yOffset },
        data: { label: node.label, desc: node.desc, type: node.type }
      };
    });

    const formattedEdges = data.edges.map(edge => ({
      ...edge,
      animated: true,
      style: { 
        stroke: edge.target.includes('schol') ? '#fbbf24' : 'var(--accent-primary)' 
      }
    }));

    return { nodes: formattedNodes, edges: formattedEdges };

  } catch (error) {
    console.error("Error generating path:", error);
    throw error;
  }
};
