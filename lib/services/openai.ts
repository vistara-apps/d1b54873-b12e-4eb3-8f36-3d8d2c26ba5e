import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const aiService = {
  async generateLearningPathSummary(resources: any[]): Promise<string> {
    try {
      const resourcesText = resources.map(r => `${r.title}: ${r.description}`).join('\n');
      
      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an educational AI assistant. Create a concise, engaging summary of a learning path based on the provided resources. Focus on what learners will achieve and the key skills they'll develop."
          },
          {
            role: "user",
            content: `Create a summary for a learning path with these resources:\n${resourcesText}`
          }
        ],
        max_tokens: 200,
        temperature: 0.7,
      });

      return completion.choices[0]?.message?.content || "A comprehensive learning path to develop new skills.";
    } catch (error) {
      console.error('Error generating learning path summary:', error);
      return "A comprehensive learning path to develop new skills.";
    }
  },

  async generateQuestionResponse(question: string, context?: string): Promise<string> {
    try {
      const systemPrompt = `You are a helpful educational AI tutor. Provide clear, accurate, and encouraging responses to learning-related questions. If you're not certain about something, acknowledge it and suggest where the user might find more information.`;
      
      const userPrompt = context 
        ? `Context: ${context}\n\nQuestion: ${question}`
        : question;

      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: systemPrompt
          },
          {
            role: "user",
            content: userPrompt
          }
        ],
        max_tokens: 500,
        temperature: 0.8,
      });

      return completion.choices[0]?.message?.content || "I'd be happy to help! Could you provide more details about your question?";
    } catch (error) {
      console.error('Error generating question response:', error);
      return "I'd be happy to help! Could you provide more details about your question?";
    }
  },

  async generateProjectFeedback(projectDescription: string, projectUrl: string): Promise<string> {
    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an experienced code reviewer and mentor. Provide constructive, encouraging feedback on student projects. Focus on what they did well and specific areas for improvement. Be supportive and educational."
          },
          {
            role: "user",
            content: `Please provide feedback on this project:\n\nDescription: ${projectDescription}\nURL: ${projectUrl}\n\nProvide specific, actionable feedback that will help the student improve.`
          }
        ],
        max_tokens: 400,
        temperature: 0.7,
      });

      return completion.choices[0]?.message?.content || "Great work on your project! Keep building and learning.";
    } catch (error) {
      console.error('Error generating project feedback:', error);
      return "Great work on your project! Keep building and learning.";
    }
  },

  async generateStudyGroupDescription(skill: string, schedule: string): Promise<string> {
    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are creating engaging descriptions for study groups. Make them welcoming, specific about what participants will learn, and encouraging for collaboration."
          },
          {
            role: "user",
            content: `Create a description for a study group focused on ${skill} with schedule: ${schedule}`
          }
        ],
        max_tokens: 150,
        temperature: 0.8,
      });

      return completion.choices[0]?.message?.content || `Join us to learn ${skill} together! We meet ${schedule} for collaborative learning and peer support.`;
    } catch (error) {
      console.error('Error generating study group description:', error);
      return `Join us to learn ${skill} together! We meet ${schedule} for collaborative learning and peer support.`;
    }
  },

  async moderateContent(content: string): Promise<{ flagged: boolean; reason?: string }> {
    try {
      const moderation = await openai.moderations.create({
        input: content,
      });

      const result = moderation.results[0];
      if (result.flagged) {
        const flaggedCategories = Object.entries(result.categories)
          .filter(([_, flagged]) => flagged)
          .map(([category]) => category);
        
        return {
          flagged: true,
          reason: `Content flagged for: ${flaggedCategories.join(', ')}`
        };
      }

      return { flagged: false };
    } catch (error) {
      console.error('Error moderating content:', error);
      // If moderation fails, allow content but log the error
      return { flagged: false };
    }
  },

  async generateTags(content: string): Promise<string[]> {
    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "Generate 3-5 relevant tags for educational content. Return only the tags as a comma-separated list, no other text."
          },
          {
            role: "user",
            content: `Generate tags for this content: ${content.substring(0, 500)}`
          }
        ],
        max_tokens: 50,
        temperature: 0.5,
      });

      const tagsText = completion.choices[0]?.message?.content || "";
      return tagsText.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
    } catch (error) {
      console.error('Error generating tags:', error);
      return [];
    }
  }
};
