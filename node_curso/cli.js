import { readdir, stat } from "node:fs/promises";
import { join } from "node:path";

//1. vamos a recuperar la  carpeta a listar

const dir = process.argv[2] ?? ".";

//2. Formateo simple de los tamaños

const formatBytes = (size) => {
  if (size < 1024) return `${size} B`;
  return `${(size / 1024).toFixed(2)} KB`;
};

//Por hacer:
// 1. Que aparezca primero las casrpetas
// 2. ordenar por nombre alfabeticamente
//3. Filter
//4. tener en cuenta flags como --files-only o --dirs-only

//3. leer los nombres, sin info
const files = await readdir(dir);
// console.log(files);

//4. pedir toda la info de la carpeta o archico que estoy listando
const entries = await Promise.all(
  files.map(async (name) => {
    const fullPath = join(dir, name);
    const info = await stat(fullPath);

    return {
      name,
      isDir: info.isDirectory(),
      size: formatBytes(info.size),
    };
  }),
);

for (const entry of entries) {
  // renderizar la info
  const icon = entry.isDir ? "📁" : "📄";
  const size = entry.isDir ? "-" : `${entry.size}`;
  console.log(`${icon}    ${entry.name.padEnd(20)} - ${size}`);
}


