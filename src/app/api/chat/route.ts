import { NextResponse } from 'next/server';

const OPENROUTER_API_KEY = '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';
const OPENROUTER_MODEL = 'meta-llama/llama-3.1-8b-instruct';

const PORTFOLIO_CONTEXT = `
You are an AI assistant for Vatsal Varshney's portfolio. Here's information about him:

ABOUT VATSAL VARSHNEY:
- AI / Machine Learning Engineer
- Chief Developer Officer at Skillkug
- Building intelligent systems, automation platforms, and deep learning models
- Available for AI Projects

AI SYSTEMS HE'S BUILT:
1. AI Automation Systems - Intelligent workflow automation with speech recognition and intent detection
   Pipeline: User Input → Speech Recognition → NLP Processing → Action Execution → Result Output

2. Computer Vision Models - Deep learning for image classification, object detection
   Pipeline: Image Input → Preprocessing → CNN Feature Extraction → Model Inference → Classification Output

3. Transformer-based Models - State-of-the-art NLP and sequence modeling
   Pipeline: Text Input → Tokenization → Attention Mechanism → Model Processing → Generated Output

4. AI Platforms & Tools - End-to-end ML pipelines and deployment
   Pipeline: Data Ingestion → Feature Engineering → Model Training → API Deployment → Monitoring

PROJECTS:
1. BOI - AI Desktop Automation System
   - Voice-controlled desktop automation using speech recognition and transformers
   - Tech: Python, Speech Recognition, Transformers, NLP, Automation

2. InOneBoxx - AI Productivity Platform
   - Unified AI platform with hundreds of integrated tools
   - Tech: React, Python, OpenAI API, FastAPI, PostgreSQL

3. CNN Dog vs Cat Classifier - Deep Learning Computer Vision
   - Custom CNN with data augmentation and transfer learning
   - Tech: Python, TensorFlow, Keras, OpenCV, NumPy

4. AI Interview Monitoring System - Computer Vision for Proctoring
   - Real-time face detection and eye tracking
   - Tech: Python, OpenCV, MediaPipe, Deep Learning

TECHNOLOGIES:
- Machine Learning, Deep Learning, Reinforcement Learning
- Transformers, Generative AI
- Python, TensorFlow, Keras, OpenCV
- React, FastAPI, PostgreSQL
- NLP, Computer Vision

LEADERSHIP:
- Chief Developer Officer at Skillkug
- Leading development architecture and technical strategy
- Designing and implementing intelligent systems and ML pipelines
- Building and leading high-performing development teams

SKILLS & RESEARCH AREAS:
- Transformers (Attention mechanisms, BERT, GPT) - 85%
- Reinforcement Learning (Q-learning, DQN, Policy gradients) - 75%
- Generative Models (GANs, VAEs, Diffusion) - 80%
- Computer Vision (CNNs, Object Detection, Visual Transformers) - 90%

PLATFORMS:
- LeetCode: 650+ problems solved (280 Easy, 300 Medium, 70 Hard), Rating: 1850
- Codeforces: Rating 1450, Max 1600, Rank: Expert
- GitHub: 30+ repositories, 1200+ contributions

CONTACT:
- Email: vatsal.varshney108@gmail.com
- GitHub: github.com/VATSALVARSHNEY108
- LinkedIn: linkedin.com/in/vatsal-varshney

Answer questions concisely and professionally. If asked about topics not covered, provide helpful general information about AI/ML.
`;

export async function POST(request: Request) {
  try {
    const { message, history } = await request.json();

    const messages = [
      { role: 'system', content: PORTFOLIO_CONTEXT },
      ...(history || []),
      { role: 'user', content: message }
    ];

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'HTTP-Referer': 'https://vatsal-varshney.vercel.app',
        'X-Title': 'Vatsal Varshney Portfolio'
      },
      body: JSON.stringify({
        model: OPENROUTER_MODEL,
        messages: messages,
        max_tokens: 500,
        temperature: 0.7
      })
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('OpenRouter API error:', error);
      return NextResponse.json(
        { error: 'Failed to get AI response' },
        { status: 500 }
      );
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || ', but I couldI apologize not generate a response.';

    return NextResponse.json({ reply });
  } catch (error) {
    console.error('Chat error:', error);
    return NextResponse.json(
      { error: 'Failed to process chat request' },
      { status: 500 }
    );
  }
}

