import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import {
  BedrockRuntimeClient,
  ConverseCommand,
} from "@aws-sdk/client-bedrock-runtime";

const client = new BedrockRuntimeClient({
  region: process.env.AWS_REGION || "us-east-1",
});

export const invoke = async (
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {
  const body = JSON.parse(event.body || "{}");
  const userInput = body.input;

  if (!userInput) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "Missing 'input' query parameter." }),
    };
  }

  const command = new ConverseCommand({
    modelId: process.env.MODEL_ID!,
    messages: [
      {
        role: "user",
        content: [
          {
            text: userInput,
          },
        ],
      },
    ],
    guardrailConfig: {
      guardrailIdentifier: process.env.GUARDRAIL_ID!,
      guardrailVersion: process.env.GUARDRAIL_VERSION!,
    },
  });

  try {
    const response = await client.send(command);
    const outputText =
      response.output?.message?.content?.[0]?.text || "No response from model.";

    return {
      statusCode: 200,
      body: JSON.stringify({ message: outputText }),
    };
  } catch (error) {
    console.error("Error invoking Bedrock model:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Failed to invoke Bedrock model." }),
    };
  }
};
