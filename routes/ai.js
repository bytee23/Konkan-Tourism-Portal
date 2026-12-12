
var express = require('express');
var router = express.Router();

router.post('/generate-plan', async function(req, res) {
    try {

        // Get details from the form
        const { destination, days, budget, preference } = req.body;

        // Check all fields
        if (!destination || !days || !budget || !preference) {
            return res.status(400).json({
                error: 'Please fill all trip details.'
            });
        }

        // Connect to Gemini
        const { GoogleGenAI } = await import('@google/genai');

        const ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY
        });

        // Create AI prompt
        const prompt = `
You are a Konkan travel planning assistant.

Create a ${days} trip plan for ${destination}, Maharashtra.

Budget: ${budget}
Travel preference: ${preference}

Include:
1. Day-wise itinerary.
2. Places to visit and activities.
3. Food recommendations.
4. Stay suggestions.
5. Approximate total expenses.
6. Travel tips.

Keep the plan practical and easy to understand.
Do not invent hotel availability or confirmed prices.
Mention that estimated costs may vary.
`;

        // Generate trip plan
        const response = await ai.models.generateContent({
            model: 'gemini-3.8-flash',
            contents: prompt
        });

        res.json({
            success: true,
            plan: response.text
        });

    } catch (error) {

        console.error('Gemini Error:', error);

        res.status(500).json({
            error: error.message || 'Unable to generate trip plan.'
        });
    }
});

module.exports = router;
