import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

// This is a Supabase Edge Function using Deno.
// To deploy: supabase functions deploy generate-path
// You must set the GROQ_API_KEY secret in Supabase:
// supabase secrets set GROQ_API_KEY=your_key

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { userData } = await req.json()
    const apiKey = Deno.env.get('GROQ_API_KEY')

    if (!apiKey) {
      throw new Error("GROQ_API_KEY is not set")
    }

    // System prompt focusing on Sri Lankan UGC/MOE context
    const systemPrompt = `
    You are an expert Sri Lankan educational counselor. 
    You have deep knowledge of the University Grants Commission (UGC) admission criteria, 
    Ministry of Education (MOE) paths, vocational training (VTA, NVQ), and private higher education in Sri Lanka.
    
    The user will provide their educational background and interests.
    Your task is to generate a JSON response representing a career and education mind map.
    
    The JSON structure MUST strictly be an object with two arrays: 'nodes' and 'edges'.
    
    Example format:
    {
      "nodes": [
        { "id": "root", "type": "root", "label": "A/L Bio", "desc": "Started here" },
        { "id": "course1", "type": "course", "label": "BSc Nursing", "desc": "UGC Govt University" },
        { "id": "career1", "type": "career", "label": "Registered Nurse", "desc": "High demand" },
        { "id": "schol1", "type": "scholarship", "label": "MOH Nursing Bursary", "desc": "Government funded" }
      ],
      "edges": [
        { "id": "e1", "source": "root", "target": "course1" },
        { "id": "e2", "source": "course1", "target": "career1" },
        { "id": "e3", "source": "course1", "target": "schol1" }
      ]
    }
    
    Ensure node types are strictly one of: 'root', 'course', 'career', 'scholarship'.
    Generate at least 3 distinct paths based on the user's data.
    `

    const userPrompt = `
    Based on the following student profile, generate the mindmap JSON:
    Country: ${userData.country}
    Qualification: ${userData.qualification}
    Stream/Focus: ${userData.stream || 'N/A'}
    Results/Grades: ${userData.results || 'N/A'}
    Certifications: ${userData.certifications || 'None'}
    Interests: ${userData.interests}
    `

    const groqResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama3-70b-8192', // Fast and accurate model
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        response_format: { type: "json_object" },
        temperature: 0.5
      })
    })

    if (!groqResponse.ok) {
      const errorText = await groqResponse.text()
      throw new Error(`Groq API error: ${errorText}`)
    }

    const data = await groqResponse.json()
    const mindmapData = JSON.parse(data.choices[0].message.content)

    return new Response(JSON.stringify(mindmapData), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    })

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 400,
    })
  }
})
