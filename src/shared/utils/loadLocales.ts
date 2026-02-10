import fs from 'fs/promises';
import path from 'path';

export async function loadLocales(
  directory: string,
  locale: string
): Promise<Record<string, any>> {
  async function readDirectory(dir: string): Promise<Record<string, any>> {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    const result: Record<string, any> = {};

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        result[entry.name] = await readDirectory(fullPath);
      } else if (entry.isFile() && entry.name === `${locale}.json`) {
        const fileContent = await fs.readFile(fullPath, 'utf-8');
        const parsedContent = JSON.parse(fileContent);
        Object.assign(result, parsedContent);
      }
    }

    return result;
  }

  return readDirectory(directory);
}
