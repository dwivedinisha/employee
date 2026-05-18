const axios = require("axios");

const Employee = require(
  "../models/Employee"
);

const generateRecommendation =
  async (req, res) => {
    try {
      const employees =
        await Employee.find();

      if (employees.length === 0) {
        return res.status(400).json({
          message:
            "No employees found"
        });
      }

      const prompt = `
You are an HR analytics AI assistant.

Analyze employees and provide:

1. Promotion Recommendations
2. Employee Ranking
3. Training Suggestions
4. AI Feedback

Employees:
${JSON.stringify(employees)}

Rules:
- High performance employees should receive promotion recommendations
- Low score employees should receive improvement suggestions
- Employees missing technical skills should receive skill enhancement recommendations
- Rank employees from best to worst
`;

      const response =
        await axios.post(
          "https://openrouter.ai/api/v1/chat/completions",
          {
            model:
              "openai/gpt-3.5-turbo",

            messages: [
              {
                role: "user",
                content: prompt
              }
            ]
          },
          {
            headers: {
              Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
              "Content-Type":
                "application/json"
            }
          }
        );

      res.json({
        result:
          response.data.choices[0]
            .message.content
      });
    } catch (error) {
      console.log(
        error.response?.data ||
          error.message
      );

      res.status(500).json({
        message:
          "AI recommendation failed"
      });
    }
  };

module.exports = {
  generateRecommendation
};