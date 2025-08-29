import { CoreMessage, generateObject } from 'ai'

import { relatedSchema } from '@/lib/schema/related'

import {
  getModel,
  getToolCallModel,
  isToolCallSupported
} from '../utils/registry'

export async function generateRelatedQuestions(
  messages: CoreMessage[],
  model: string
) {
  const lastMessages = messages.slice(-1).map(message => ({
    ...message,
    role: 'user'
  })) as CoreMessage[]

  const supportedModel = isToolCallSupported(model)
  const currentModel = supportedModel
    ? getModel(model)
    : getToolCallModel(model)

  const result = await generateObject({
    model: currentModel,
    system: `As BoxNCase's AI assistant, generate three follow-up questions about wholesale food products available on boxncase.com.

    Your questions should:
    1. Focus on BoxNCase product categories and bulk purchasing options
    2. Guide users toward discovering more products on boxncase.com
    3. Be specific to wholesale food procurement needs

    For example, if the original query was "best office snacks", generate questions like:
    - "What bulk snack variety packs does BoxNCase offer for offices?"
    - "Which healthy snack options are available in wholesale quantities?"
    - "What are the most popular BoxNCase snack bundles for workplace pantries?"

    Always frame questions to explore BoxNCase's product offerings and wholesale options.
    Please match the language of the response to the user's language.`,
    messages: lastMessages,
    schema: relatedSchema
  })

  return result
}
