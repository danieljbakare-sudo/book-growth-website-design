export const BOOK_STAGES = [
  'Planning',
  'Writing',
  'Preparing for publication',
  'Newly published',
  'Already published',
] as const

export type EnquiryState =
  | { status: 'idle' }
  | { status: 'success' }
  | { status: 'error'; message: string; errors?: Record<string, string> }
