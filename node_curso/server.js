import { createServer } from "node:http";
import { json } from "node:stream/consumers";
import { randomUUID } from "node:crypto";

process.loadEnvFile();

const port = process.env.PORT ?? 3000;

const users = [
  {
    id: 1,
    name: "Matheus",
    age: 28,
  },
  {
    id: 2,
    name: "Ana",
    age: 25,
  },
  {
    id: 3,
    name: "John",
    age: 30,
  },
  {
    id: "c04063da-b1a4-4c5d-81c5-b53830fcf3b6",
    name: "Lucia",
    age: 59,
  },
  {
    id: "cc421f67-2412-4adb-bd2b-70d80b04faf5",
    name: "Marcos",
    age: 78,
  },
  {
    id: "5d7cc77a-d896-42ca-a681-576378aa9abb",
    name: "Bella",
    age: 28,
  },
];

function sendJson(res, data, statusCode) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(data));
}

const server = createServer(async (req, res) => {
  const { method, url } = req;

  const [pathname, queryString] = url.split("?");

  const searchParams = new URLSearchParams(queryString);
//   console.log(searchParams.get("limit"));

  if (method === "GET") {
    if (pathname === "/users") {
      const limit = Number(searchParams.get("limit")) || users.length;
      const offset = Number(searchParams.get("offset")) || 0;

      const paginatedUsers = users.slice(offset, offset + limit);

      return sendJson(res, { users: paginatedUsers }, 200);
    }

    if (pathname === "/health") {
      return sendJson(res, { status: "ok", uptime: process.uptime() }, 200);
    }
  }

  if (method === "POST") {
    if (pathname === "/users") {
      const body = await json(req);

      if (!body.name || !body) {
        return sendJson(res, { error: "Name is required" }, 400);
      }

      const newUser = {
        id: randomUUID(),
        name: body.name,
        age: body.age,
      };

      users.push(newUser);

      return sendJson(res, { message: "Usuario creado" }, 201);
    }
  }

  return sendJson(res, { error: "Not Found Nigga!" }, 404);
});

server.listen(port, () => {
  const address = server.address();
  console.log(`Servidor escuchando en http://localhost:${address.port}`);
});
