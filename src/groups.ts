export const groupIds = ['functional', 'dotnet', 'agents', 'ideas'] as const;

/** The project sections of the home page, in order. */
export const groups: { id: (typeof groupIds)[number]; title: string; signature: string }[] = [
  { id: 'functional', title: 'Functional building blocks', signature: 'Unsafe<T> → Either<Error, T>' },
  { id: 'dotnet', title: '.NET libraries', signature: 'string → TypedResult' },
  { id: 'agents', title: 'Tools for AI agents', signature: 'Skill → Ready | NotReady' },
  { id: 'ideas', title: 'Ideas & experiments', signature: 'FreeTime → Repo' },
];
