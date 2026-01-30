# AWS Bedrock Guardrails Demo

A serverless API demonstrating how to implement AWS Bedrock Guardrails for safe AI interactions.

## Overview

This project shows how to add content safety controls to generative AI applications using AWS Bedrock Guardrails. It provides a simple HTTP endpoint that processes user prompts through Amazon Bedrock foundation models while automatically filtering inputs and outputs based on configured guardrail policies.

## Prerequisites

- AWS Account with Bedrock access
- Node.js 20.x
- Serverless Framework
- A configured Bedrock Guardrail (create one in AWS Console)

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**

   Create a `.env` file:
   ```env
   MODEL_ID=anthropic.claude-3-5-sonnet-20241022-v2:0
   GUARDRAIL_ID=your-guardrail-id
   GUARDRAIL_VERSION=DRAFT
   AWS_REGION=us-east-1
   ```

3. **Deploy to AWS**
   ```bash
   serverless deploy
   ```

## Usage

Send a POST request to the deployed endpoint:

```bash
curl -X POST https://your-api-endpoint/invoke \
  -H "Content-Type: application/json" \
  -d '{"input": "Your prompt here"}'
```

**Response:**
```json
{
  "message": "Model response text"
}
```

If content violates guardrail policies, the request will be blocked.

## How It Works

1. User sends a prompt via HTTP POST
2. Lambda function invokes Bedrock's Converse API with guardrail configuration
3. Guardrails evaluate both input and output content
4. Safe responses are returned; unsafe content is blocked

## Project Structure

```
.
├── handler.ts          # Lambda function implementation
├── serverless.yml      # Serverless Framework configuration
├── package.json        # Dependencies
└── tsconfig.json       # TypeScript configuration
```

## IAM Permissions

The function requires permissions for:
- `bedrock:InvokeModel` - Call foundation models
- `bedrock:ApplyGuardrail` - Apply guardrail policies

## Local Development

```bash
npm install -g serverless
serverless offline
```

## License

ISC
