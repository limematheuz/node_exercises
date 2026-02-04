import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join, basename, extname } from "node:path";

let content = "";

if (process.permission.has("fs.read", "archiv.txt")) {
  content = await readFile("./archivo.txt", "utf-8");
  console.log(content);
} else {
  console.log("No tienes permiso para leer el archivo");
}

if (process.permission.has("fs.write", 'output/files/documents')) {
  const outputDir = join("output", "files", "documents");
  await mkdir(outputDir, { recursive: true });

  const upperCaseContent = content.toUpperCase();
  const outputFilePath = join(outputDir, "archivo-uppercase.txt");

  console.log("la extenesion es: ", extname(outputFilePath));
  console.log("el nombre del archivo es: ", basename(outputFilePath));

  await writeFile(outputFilePath, upperCaseContent);
  console.log("Archivo modificado con contenido en mayusculas");
} else {
  console.log("No tienes permiso para escribir en el directorio de salida");
}
