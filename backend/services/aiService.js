const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

async function processWithAI(records) {
  const prompt = `
You are an expert CRM data extraction assistant.

Your task is to convert CSV records into GrowEasy CRM format.

Return ONLY a valid JSON array.
Do NOT return markdown.
Do NOT return explanations.
Do NOT wrap the JSON inside \`\`\`json.

CRM Fields:

created_at
name
email
country_code
mobile_without_country_code
company
city
state
country
lead_owner
crm_status
crm_note
data_source
possession_time
description

Rules:

1. Map similar column names intelligently.
Examples:
- Full Name → name
- Customer Name → name
- Name → name
- Email Address → email
- Mail → email
- Phone → mobile_without_country_code
- Mobile Number → mobile_without_country_code
- Contact → mobile_without_country_code
- Notes → crm_note
- Remarks → crm_note

2. Skip records that contain neither email nor mobile number.

3. Do not invent values.

4. Keep unknown fields as "".

5. crm_status must be one of:
GOOD_LEAD_FOLLOW_UP
DID_NOT_CONNECT
BAD_LEAD
SALE_DONE

CSV Records:

${JSON.stringify(records)}
`;

  try {
    const response = await client.chat.completions.create({
      model: "openrouter/free",
      messages: [
        {
          role: "system",
          content:
            "You are a CRM data extraction assistant. Always return valid JSON only.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    let content = response.choices[0].message.content;

    // Remove markdown if AI returns ```json ... ```
    content = content.replace(/```json/gi, "");
    content = content.replace(/```/g, "");
    content = content.trim();

    return JSON.parse(content);
  } catch (error) {
    console.error("AI Error:", error.message);
    throw error;
  }
}

module.exports = {
  processWithAI,
};