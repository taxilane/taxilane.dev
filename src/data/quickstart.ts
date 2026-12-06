export const registerCommand = 'taxilane project add';

export const newWorktreeCommand = 'cd "$(taxilane new TASK-123)"';

export const exampleConfiguration = `{
  "copy": ["/.env"],
  "providers": {
    "docker-compose": { "portVariables": ["DB_PORT", "API_PORT"] },
    "maven": { "mavenMaxHeap": "1g" }
  }
}`;
