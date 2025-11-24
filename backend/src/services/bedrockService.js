import { BedrockRuntimeClient, InvokeModelCommand } from '@aws-sdk/client-bedrock-runtime';

const getClient = () => {
  const region = process.env.BEDROCK_REGION || 'us-east-1';
  const accessKeyId = process.env.BEDROCK_ACCESS_KEY;
  const secretAccessKey = process.env.BEDROCK_SECRET_KEY;
  if (!accessKeyId || !secretAccessKey) {
    throw new Error('Missing Bedrock credentials. Set BEDROCK_ACCESS_KEY and BEDROCK_SECRET_KEY.');
  }

  return new BedrockRuntimeClient({
    region,
    credentials: { accessKeyId, secretAccessKey },
  });
};

export const generateContent = async ({ prompt, modelId = 'anthropic.claude-3-sonnet-20240229-v1:0' }) => {
  const client = getClient();
  const body = JSON.stringify({ prompt, max_tokens: 400, temperature: 0.4 });
  const command = new InvokeModelCommand({
    modelId,
    contentType: 'application/json',
    accept: 'application/json',
    body,
  });

  const response = await client.send(command);
  const decoder = new TextDecoder();
  const parsed = JSON.parse(decoder.decode(response.body));
  return parsed?.outputs?.[0]?.text || parsed?.completion || JSON.stringify(parsed);
};
