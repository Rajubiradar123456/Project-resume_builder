const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const Resume = require('../models/Resume');
const router = express.Router();

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

// Get all resumes
router.get('/', async (req, res) => {
  try {
    const resumes = await Resume.find().sort({ updatedAt: -1 });
    res.json(resumes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single resume
router.get('/:id', async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);
    if (!resume) return res.status(404).json({ error: 'Resume not found' });
    res.json(resume);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create resume
router.post('/', async (req, res) => {
  try {
    const resume = new Resume(req.body);
    await resume.save();
    res.status(201).json(resume);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update resume
router.put('/:id', async (req, res) => {
  try {
    const resume = await Resume.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!resume) return res.status(404).json({ error: 'Resume not found' });
    res.json(resume);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete resume
router.delete('/:id', async (req, res) => {
  try {
    const resume = await Resume.findByIdAndDelete(req.params.id);
    if (!resume) return res.status(404).json({ error: 'Resume not found' });
    res.json({ message: 'Resume deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// AI Suggestions endpoint
router.post('/:id/suggestions', async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);
    if (!resume) return res.status(404).json({ error: 'Resume not found' });

    const { section, content } = req.body;
    
    const prompt = `Analyze this ${section} section of a resume and provide 3 specific improvement suggestions:
    
    ${content}
    
    Focus on:
    - Action verbs and quantifiable achievements
    - Industry-relevant keywords
    - Clear and concise language
    - Professional formatting
    
    Respond with a JSON array of suggestions, each with 'type' and 'suggestion' fields.`;

    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const suggestions = JSON.parse(text);
      
      // Save suggestions to resume
      resume.aiSuggestions.push(...suggestions.map(s => ({
        section,
        suggestion: s.suggestion,
        applied: false
      })));
      
      await resume.save();
      res.json(suggestions);
    } catch (aiError) {
      // Fallback suggestions if Gemini fails
      const fallbackSuggestions = [
        { type: 'improvement', suggestion: 'Use more action verbs to start bullet points (e.g., "Developed", "Implemented", "Led")' },
        { type: 'improvement', suggestion: 'Add quantifiable metrics to demonstrate impact (e.g., percentages, numbers, timeframes)' },
        { type: 'improvement', suggestion: 'Include relevant keywords from the job description to pass ATS systems' }
      ];
      res.json(fallbackSuggestions);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;