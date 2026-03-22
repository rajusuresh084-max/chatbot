const HF_API_URL = 'https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2';

const formatPrompt = (messages) => {
  let prompt = '';
  messages.forEach((msg, i) => {
    if (msg.role === 'user') {
      prompt += (i === 0 ? '<s>' : ' ') + `[INST] ${msg.content} [/INST]`;
    } else {
      prompt += ' ' + msg.content;
    }
  });
  return prompt.trim() + ' ';
};

const callHuggingFace = async (messages) => {
  const prompt = formatPrompt(messages);
  
  const response = await fetch(HF_API_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      inputs: prompt,
      parameters: {
        max_new_tokens: 512,
        temperature: 0.7,
        do_sample: true,
        return_full_text: false,
      },
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || `Hugging Face API error: ${response.status}`);
  }

  const result = await response.json();
  
  if (Array.isArray(result) && result[0]?.generated_text) {
    return result[0].generated_text.trim();
  }
  if (result.generated_text) {
    return result.generated_text.trim();
  }
  
  return 'I apologize, but I was unable to generate a response. Please try again.';
};

module.exports = { callHuggingFace };
