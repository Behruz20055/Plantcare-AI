import { PlantScan } from '@/types/plant';

const GEMINI_API_KEY = 'AIzaSyCKjLxN7w6bvcIUMKvyItLwdN9n5MM1_34';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

export async function analyzePlantImage(imageUri: string): Promise<Partial<PlantScan>> {
  try {
    // Convert image to base64 for API request
    const response = await fetch(imageUri);
    const blob = await response.blob();
    const base64Data = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          // Extract base64 data without the prefix
          const base64 = reader.result.split(',')[1];
          resolve(base64);
        } else {
          reject(new Error('Failed to convert image to base64'));
        }
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });

    // Prepare the request for Gemini API
    const requestBody = {
      contents: [
        {
          parts: [
            {
              text: `You are a plant disease identification expert. Analyze this plant image and provide:
              1. Plant name/type
              2. Current condition (healthy, diseased, pest infestation, nutrient deficiency, etc.)
              3. Detailed care advice and treatment recommendations
              
              Please format your response as JSON with the following structure:
              {
                "plantName": "specific plant name",
                "condition": "current health status",
                "advice": "detailed care advice and treatment recommendations"
              }`
            },
            {
              inline_data: {
                mime_type: "image/jpeg",
                data: base64Data
              }
            }
          ]
        }
      ]
    };

    // Make request to Gemini API
    const geminiResponse = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!geminiResponse.ok) {
      const errorData = await geminiResponse.json();
      console.error('Gemini API error:', errorData);
      throw new Error(`Gemini API error: ${geminiResponse.status}`);
    }

    const data = await geminiResponse.json();
    
    if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
      throw new Error('Invalid response from Gemini API');
    }

    const completion = data.candidates[0].content.parts[0].text;

    // Try to parse JSON response first
    let plantName = 'Unknown Plant';
    let condition = 'Unknown Condition';
    let advice = 'No specific advice available.';

    try {
      // Try to extract JSON from the response
      const jsonMatch = completion.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsedResponse = JSON.parse(jsonMatch[0]);
        plantName = parsedResponse.plantName || plantName;
        condition = parsedResponse.condition || condition;
        advice = parsedResponse.advice || advice;
      } else {
        throw new Error('No JSON found in response');
      }
    } catch (parseError) {
      // Fallback to text parsing if JSON parsing fails
      console.log('JSON parsing failed, using text parsing fallback');
      
      // Extract plant name (usually mentioned early in the response)
      const plantNameMatch = completion.match(/(?:This appears to be|This is|I can identify this as|The plant is|Plant name|Plant type)[\s:]*([^,.!\n]+)/i);
      if (plantNameMatch && plantNameMatch[1]) {
        plantName = plantNameMatch[1].trim();
      }

      // Extract condition (look for disease, issue, problem, condition keywords)
      const conditionMatch = completion.match(/(?:condition|status|health|suffering from|affected by|shows signs of|has|displays symptoms of)[\s:]*([^,.!\n]+)/i);
      if (conditionMatch && conditionMatch[1]) {
        condition = conditionMatch[1].trim();
      } else if (completion.toLowerCase().includes('healthy')) {
        condition = 'Healthy';
      }

      // Extract advice (often follows phrases like "recommend", "suggest", "advice")
      const adviceMatch = completion.match(/(?:recommend|suggest|advice|care|treatment|to treat)[\s:]*([^.]+(?:\.[^.]+)*)/i);
      if (adviceMatch && adviceMatch[1]) {
        advice = adviceMatch[1].trim();  
      } else {
        // If no specific advice pattern is found, use the latter part of the response
        const sentences = completion.split('.');
        if (sentences.length > 2) {
          advice = sentences.slice(Math.max(sentences.length - 3, 0)).join('.').trim();
        } else {
          advice = completion;
        }
      }
    }

    return {
      plantName,
      condition,
      advice,
      isProcessing: false,
    };
  } catch (error) {
    console.error('Error analyzing plant:', error);
    return {
      isProcessing: false,
      error: 'Failed to analyze plant image. Please check your internet connection and try again.',
    };
  }
}