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


# GenAI Learning — Day 2

## 🎯 Day 2 Goal

Understand how AI applications communicate with Large Language Models (LLMs) through APIs and prepare a Node.js project to make AI requests.

---

## 📚 Topics Covered

### 1. What is an API?

An API (Application Programming Interface) allows two software applications to communicate with each other.
It provides a defined way for one application to send a request and receive a response from another application.

### 2. Why do AI applications use APIs?

AI applications use APIs to communicate with AI models running on remote servers.
The application sends a prompt through the API, and the AI service processes it and returns a response.

### 3. What is REST?

REST (Representational State Transfer) is an architectural style commonly used to build web APIs.
REST APIs typically use HTTP methods such as GET and POST to communicate with applications.

### 4. What are HTTP Methods?

HTTP methods define the type of operation an application wants to perform on a server.
Common methods include **GET** for retrieving data and **POST** for sending data to a server.

### 5. What is a Request?

A request is the information sent from a client application to a server asking it to perform an operation.
For example, an AI application can send a prompt to an AI API as part of a request.

### 6. What is a Response?

A response is the data returned by the server after processing a request.
For an AI application, the response generally contains the generated output from the AI model.

### 7. What is JSON?

JSON (JavaScript Object Notation) is a lightweight format commonly used to exchange data between applications.
It represents information using key-value pairs and is widely used in API requests and responses.

Example:

```json
{
  "message": "Explain React hooks"
}
```

### 8. What is an API Key?

An API key is a credential used to authenticate an application when accessing an API.
API keys should be kept secret and should never be exposed in frontend code or committed to GitHub.

### 9. What is an Authorization Header?

An authorization header is used to send authentication information with an API request.
A common format is `Authorization: Bearer <API_KEY>`.

### 10. What is a Model?

A model is the AI system that processes the input and generates the requested output.
An application sends the user's prompt to a selected model through an API.

### 11. What is a Prompt?

A prompt is the input or instruction provided to an AI model.
For example, `Explain React hooks in simple terms` is a prompt.

### 12. What are System, User, and Assistant Messages?

**System:** Provides instructions that define how the AI should behave.
**User:** Contains the user's question or request, while **Assistant** represents the AI-generated response.

### 13. What are Tokens?

Tokens are small pieces of text processed by an LLM, such as words, parts of words, or punctuation.
The model processes input as tokens and generates the response as tokens.

### 14. What is the Request/Response Flow?

An AI application sends a request containing the prompt to the AI API.
The AI model processes the request and returns a response to the application.

```text
Application
     ↓
API Request
     ↓
AI API
     ↓
AI Model
     ↓
AI Response
     ↓
Application
```

---

## 🔄 AI Application Flow

A typical AI application can follow this flow:

```text
React UI
   ↓
Node.js Backend
   ↓
AI API
   ↓
LLM
   ↓
AI Response
   ↓
Node.js Backend
   ↓
React UI
```

### Explanation

**React UI:** The user enters a question and submits it.
**Node.js Backend:** Receives the request and securely communicates with the AI API.

**AI API:** Receives the request and sends it to the selected AI model.
**LLM:** Processes the prompt and generates the response.

**Backend:** Receives the AI response and sends it back to the frontend.
**React UI:** Displays the generated response to the user.

---

## 💻 Hands-on Practice

Created the Node.js project:

```bash
mkdir openai-demo
cd openai-demo
npm init -y
```

Installed the OpenAI SDK:

```bash
npm install openai
```

Created the initial file:

```text
openai-demo/
├── index.js
├── package.json
├── package-lock.json
└── .gitignore
```

Added the following to `.gitignore`:

```text
node_modules/
.env
```

---

## 🎓 Day 2 Key Takeaways

* **API** → Allows applications to communicate with each other.
* **REST** → A common architectural style for building web APIs.
* **GET** → Generally used to retrieve data.
* **POST** → Generally used to send data.
* **Request** → Data sent from the client to the server.
* **Response** → Data returned from the server to the client.
* **JSON** → Common format for exchanging API data.
* **API Key** → Used to authenticate an application.
* **Prompt** → Input or instruction given to an AI model.
* **Model** → AI system that processes the request.
* **Tokens** → Small pieces of text processed by an LLM.
* **System Message** → Defines AI behavior or instructions.
* **User Message** → Contains the user's request.
* **Assistant Message** → Contains the AI-generated response.

---
# Day 3 — Building the First AI Chatbot

## 🎯 Day 3 Goal

Understand how a Node.js application communicates with an AI model through an API and build the first AI request.

## 📚 Topics Covered

### 1. What is an Environment Variable?

An environment variable is a value stored outside the application's source code. It is commonly used for configuration and sensitive information such as API keys.

Example:

```env
GROQ_API_KEY=your_api_key_here
```

The application can access the value without hardcoding the secret directly in the source code.

---

### 2. What is a `.env` File?

A `.env` file is commonly used to store environment variables locally.

Example:

```env
GROQ_API_KEY=your_api_key_here
```

The `.env` file helps keep sensitive configuration separate from application code.

---

### 3. What is `dotenv`?

`dotenv` is a Node.js package that loads variables from a `.env` file into `process.env`.

Example:

```javascript
require("dotenv").config();
```

After loading the `.env` file, the application can access the API key using:

```javascript
process.env.GROQ_API_KEY
```

---

### 4. What is `process.env`?

`process.env` is a Node.js object that provides access to environment variables.

For example:

```javascript
process.env.GROQ_API_KEY
```

retrieves the value stored in the `GROQ_API_KEY` environment variable.

---

### 5. Why Should API Keys Never Be Hardcoded?

API keys are sensitive credentials.

Avoid:

```javascript
const apiKey = "my-secret-api-key";
```

Instead:

```javascript
const apiKey = process.env.GROQ_API_KEY;
```

This prevents the secret from being directly stored in the source code.

---

### 6. Why Should API Keys Not Be Committed to GitHub?

If an API key is committed to a public or shared GitHub repository, someone could potentially use the key.

This could result in:

* Unauthorized API usage
* Unexpected usage charges
* Security problems
* Compromised applications

Therefore, `.env` should be added to `.gitignore`.

Our `.gitignore` contains:

```text
node_modules/
.env
```

The `.env` file stays on the local machine and is not pushed to GitHub.

---

## 🔑 API Key Flow

```text
.env
  ↓
dotenv
  ↓
process.env
  ↓
Node.js Application
  ↓
AI API
```

The API key is loaded securely at runtime.

---

## 7. What is an AI API?

An AI API allows an application to communicate with an AI model through a defined interface.

The application sends a request containing information such as a prompt, and the AI service returns a generated response.

Example:

```text
Node.js Application
        ↓
      API Request
        ↓
      AI Service
        ↓
      AI Model
        ↓
     API Response
        ↓
   Node.js Application
```

---

## 8. First AI Request

For Day 3, a Node.js application was created to send a prompt to an AI model.

The prompt used was:

```text
Explain React in simple words.
```

The application sends this prompt to the AI service and receives the generated response.

---

## 9. Using an AI SDK

Instead of manually creating HTTP requests, an SDK can be used to communicate with an AI service.

The SDK provides functions and methods that make it easier to:

* Authenticate
* Send prompts
* Select models
* Receive responses
* Handle errors

---

## 10. Async and Await

AI API requests take time because the application needs to communicate with a remote server.

JavaScript uses `async` and `await` to handle these operations.

Example:

```javascript
async function main() {
  const response = await someApiCall();
}
```

`async` allows a function to perform asynchronous operations.

`await` tells JavaScript to wait for the API response before continuing.

---

## 11. Error Handling

API calls can fail for many reasons:

* Invalid API key
* Network problems
* Invalid model
* Rate limits
* Quota limits
* Server errors

We can handle these errors using `try...catch`.

Example:

```javascript
try {
  // API request
} catch (error) {
  console.error("Error:", error.message);
}
```

---

## 12. API Quota and Rate Limits

While testing Gemini, the API returned a `429 RESOURCE_EXHAUSTED` error because the available free-tier quota was zero for the selected model.

This helped demonstrate an important real-world concept:

```text
API Request
     ↓
Authentication
     ↓
Quota Check
     ↓
Model Processing
     ↓
Response
```

An API can reject a request even when the code and API key are correct if the account or project has reached its quota.

---

## 13. Switching AI Providers

To continue learning without being blocked by Gemini's quota, the project was configured to use Groq's API.

The architecture remains the same:

```text
Node.js
   ↓
Groq API
   ↓
Llama Model
   ↓
AI Response
   ↓
Node.js
```

The important concept is that the application architecture remains similar even when the AI provider changes.

---

## 14. Backend vs Frontend AI Calls

For production applications, the AI API call should generally happen in the backend.

### ❌ Avoid

```text
React Frontend
      ↓
AI API
```

The API key could potentially be exposed to the browser.

### ✅ Recommended

```text
React Frontend
      ↓
Node.js Backend
      ↓
AI API
      ↓
LLM
      ↓
Node.js Backend
      ↓
React Frontend
```

The backend keeps the API key private.

---

## 🔄 Complete AI Application Flow

```text
User
 ↓
React UI
 ↓
Node.js Backend
 ↓
AI API
 ↓
LLM
 ↓
AI-generated Response
 ↓
Node.js Backend
 ↓
React UI
 ↓
User
```

### Step-by-Step

**1. User**

The user enters a question or instruction.

**2. React UI**

The frontend captures the user's input and sends it to the backend.

**3. Node.js Backend**

The backend receives the request and securely accesses the API key.

**4. AI API**

The backend sends the prompt to the AI provider.

**5. LLM**

The language model processes the prompt and generates a response.

**6. Backend**

The backend receives the generated response.

**7. React UI**

The frontend displays the response to the user.

---

# 💻 Day 3 Hands-on Project

Created the following project:

```text
ai-chatbot/
├── .env
├── .gitignore
├── index.js
├── node_modules/
├── package-lock.json
└── package.json
```

Installed the required packages:

```bash
npm install dotenv
npm install groq-sdk
```

The `.env` file contains the API key locally.

The `.gitignore` file prevents `.env` and `node_modules` from being committed.

---

# 🧠 Key Learnings

By the end of Day 3, I understand:

* What environment variables are
* What `.env` files are
* What `dotenv` does
* How `process.env` works
* Why API keys must be protected
* Why API keys should not be committed to GitHub
* How an AI SDK communicates with an AI API
* How to send a prompt to an LLM
* How to receive an AI response
* How `async/await` works with API calls
* How `try...catch` handles API errors
* What API quotas and rate limits are
* Why AI calls should happen in the backend
* The basic architecture of an AI chatbot

---

# 📝 Day 3 Assignment

### Completed

* [x] Created `ai-chatbot` project
* [x] Initialized Node.js project
* [x] Installed AI SDK
* [x] Installed `dotenv`
* [x] Created `.env`
* [x] Created `.gitignore`
* [x] Protected API key
* [x] Created `index.js`
* [x] Sent the first AI request
* [x] Received an AI response
* [x] Learned API error handling
* [x] Learned API quota concepts
* [x] Understood frontend vs backend AI calls
* [x] Understood the complete AI request/response flow

## ✅ Day 3 Status

**Day 3 — Completed 🎉**

---

# 📁 Week 1 Repository Structure

```text
genai-learning/
│
├── week1/
│   ├── package.json
│   └── README.md
│
├── openai-demo/
│   ├── index.js
│   ├── package.json
│   ├── package-lock.json
│   └── .gitignore
│
└── ai-chatbot/
    ├── index.js
    ├── package.json
    ├── package-lock.json
    └── .gitignore
```

> Note: `.env` is intentionally not shown because it contains the API key and should never be pushed to GitHub.


## Day 4 — React AI Chat UI

### Topics Covered

* Learned React ↔ Backend communication using `fetch()`.
* Learned POST requests, JSON, `async/await`, and Promises.
* Used React `useState` for managing chat messages and loading state.
* Built a reusable chat UI with `ChatWindow`, `ChatInput`, and `Message` components.
* Created `POST /api/chat` for frontend-backend communication.
* Added loading and error handling.
* Used **Grok** as the AI/backend service for the chatbot.
* Implemented Enter-to-send and disabled the Send button while processing.

### Request Flow

```text
User
 ↓
React Chat UI
 ↓
Node.js Backend
 ↓
Grok AI
 ↓
AI Response
 ↓
React UI
```

### Day 4 Status

✅ React AI Chat UI completed.
