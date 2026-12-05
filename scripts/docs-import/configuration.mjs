export const DEFAULT_REPOSITORY = 'CiroFeliu/Taxilane';
export const DEFAULT_REF = 'main';

export function sourceConfiguration(environment) {
  return {
    repository: nonEmpty(environment.DOCS_REPOSITORY) ?? DEFAULT_REPOSITORY,
    ref: nonEmpty(environment.DOCS_REF) ?? DEFAULT_REF,
    localPath: nonEmpty(environment.DOCS_LOCAL_PATH),
  };
}

function nonEmpty(value) {
  return value === undefined || value.trim() === '' ? undefined : value.trim();
}
