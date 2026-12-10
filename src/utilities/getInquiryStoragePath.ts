import path from 'node:path'

export function getInquiryStoragePath(): string {
  const databaseURL = process.env.DATABASE_URL

  if (
    databaseURL &&
    new URL(databaseURL).pathname === '/modukitchen_test'
  ) {
    return path.resolve(
      process.cwd(),
      'tests/.tmp/inquiry-attachments',
    )
  }

  return path.resolve(
    process.cwd(),
    'private/inquiry-attachments',
  )
}