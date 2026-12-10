
export class RequestBodyTooLargeError extends Error {
  constructor() {
    super('Request body is too large.')
    this.name = 'RequestBodyTooLargeError'
  }
}

export async function readJsonBody(
  request: Request,
  maxBytes = 16 * 1024,
): Promise<unknown> {
  if (!request.body) {
    throw new SyntaxError('Request body is missing.')
  }

  const reader = request.body.getReader()

  const chunks: Uint8Array[] = []

  let totalBytes = 0

  try {
    while (true) {
      const { done, value } = await reader.read()

      if (done) break

      totalBytes += value.byteLength

      if (totalBytes > maxBytes) {
        await reader.cancel()

        throw new RequestBodyTooLargeError()
      }

      chunks.push(value)
    }
  } finally {
    reader.releaseLock()
  }

  const body = Buffer.concat(chunks)

  return JSON.parse(body.toString('utf8'))
}
