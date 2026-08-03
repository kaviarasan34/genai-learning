# GenAI Learning — Day 1

## 🎯 Day 1 Goal

Understand the fundamentals of Artificial Intelligence, Generative AI, Large Language Models, and how applications like ChatGPT work at a high level.

---

## 1. What is AI?

AI (Artificial Intelligence) is the technology that enables computers to perform tasks that normally require human intelligence.
Examples include understanding language, recognizing images, making predictions, and making decisions.

---

## 2. What is Generative AI?

Generative AI is a type of AI that can create new content such as text, code, images, audio, and video.
Examples include ChatGPT for text generation and AI tools that generate images or code.

---

## 3. What is an LLM?

LLM stands for Large Language Model, which is an AI model trained on a very large amount of text and code.
It learns patterns in language and can understand and generate human-like text based on the given context.

---

## 4. What is a Token?

A token is a small piece of text that an LLM processes, such as a word, part of a word, or punctuation.
The model converts text into tokens, processes them, and generates the response as tokens.

Example:

```text
"Hello, how are you?"
        ↓
Tokens
        ↓
LLM
        ↓
Generated response
```

---

## 5. What is a Transformer?

A Transformer is a neural network architecture used by modern LLMs to process and understand relationships between tokens.
It uses a mechanism called **attention** to determine which parts of the input are important when generating a response.

---

## 6. Training vs Inference

**Training** is the process where an AI model learns patterns from a large amount of data and adjusts its internal parameters.
**Inference** happens when the trained model receives a new prompt and generates a response.

```text
Training:
Data → Model Learning → Trained Model

Inference:
User Prompt → Trained Model → AI Response
```

---

## 7. How does ChatGPT work at a high level?

When a user enters a prompt, the application processes the conversation and sends the relevant context to an AI model.
The model processes the input and generates a response, which is then returned and displayed to the user.

```text
User
  ↓
ChatGPT Application
  ↓
Prompt + Context
  ↓
LLM
  ↓
Generated Response
  ↓
ChatGPT Application
  ↓
User
```

---

## 8. How does an AI Application communicate with an LLM?

An application communicates with an AI model through an API by sending a request containing the input and required parameters.
The AI service processes the request and returns the generated response to the application.

```text
Application
     ↓
   API Request
     ↓
  AI Service
     ↓
   AI Model
     ↓
  API Response
     ↓
Application
```

---

## 9. What is an API?

API stands for Application Programming Interface and allows different software applications to communicate with each other.
In GenAI applications, an API allows our application to send a prompt to an AI model and receive its response.

---

## 10. AI vs Generative AI

AI is the broader concept of building systems that can perform tasks requiring human-like intelligence.
Generative AI is a category of AI focused on creating new content such as text, images, code, audio, and video.

```text
Artificial Intelligence
        │
        ├── Prediction
        ├── Classification
        ├── Recommendation
        ├── Computer Vision
        │
        └── Generative AI
              ├── Text
              ├── Code
              ├── Images
              ├── Audio
              └── Video
```

---

## 11. LLM vs ChatGPT

An LLM is the underlying language model that understands and generates text.
ChatGPT is an application that uses AI models along with conversation context, instructions, and other supporting systems.

```text
LLM = AI Model / Engine

ChatGPT = Application + AI Model + Context + Supporting Systems
```

---

## 12. Environment Setup

The following development tools were verified:

```bash
node -v
npm -v
git --version
code --version
```

The initial project was created using:

```bash
mkdir AI-Learning
cd AI-Learning

mkdir week1
cd week1

npm init -y
```

---

## 13. Project Structure

```text
AI-Learning/
└── week1/
    ├── package.json
    └── README.md
```

---

## 14. GitHub

GitHub repository:

**genai-learning**

The Day 1 project was initialized with Git, committed, and pushed to GitHub successfully.

---

## 🎓 Day 1 Key Takeaways

* **AI** → Enables computers to perform tasks requiring human-like intelligence.
* **Generative AI** → Creates new content.
* **LLM** → A large AI model trained to understand and generate language.
* **Token** → A small unit of text processed by an LLM.
* **Transformer** → Architecture behind modern LLMs.
* **Training** → Teaching the model patterns from data.
* **Inference** → Using the trained model to generate a response.
* **API** → Allows applications to communicate with AI models.
* **ChatGPT** → An application built around AI models and supporting systems.

---


