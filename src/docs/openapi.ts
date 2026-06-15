/** OpenAPI 3 spec (ย่อ) — ใช้กับ swagger-ui-express ที่ /docs */
export const openapiSpec = {
  openapi: "3.0.0",
  info: {
    title: "Todo REST API",
    version: "1.0.0",
    description:
      "Todo list API (Express + TypeScript, MVC + Repository). เก็บ in-memory ไม่ต่อ DB จริง",
  },
  servers: [{ url: "/" }],
  components: {
    schemas: {
      Todo: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          title: { type: "string" },
          completed: { type: "boolean" },
          createdAt: { type: "string", format: "date-time" },
          updatedAt: { type: "string", format: "date-time" },
        },
      },
      NewTodo: {
        type: "object",
        required: ["title"],
        properties: {
          title: { type: "string", example: "buy milk" },
          completed: { type: "boolean", default: false },
        },
      },
      ReplaceTodo: {
        type: "object",
        required: ["title", "completed"],
        properties: {
          title: { type: "string", example: "buy milk" },
          completed: { type: "boolean", example: true },
        },
      },
      UpdateTodo: {
        type: "object",
        minProperties: 1,
        properties: {
          title: { type: "string", example: "buy milk" },
          completed: { type: "boolean", example: true },
        },
      },
      Error: {
        type: "object",
        properties: {
          error: {
            type: "object",
            properties: { message: { type: "string" } },
          },
        },
      },
    },
  },
  paths: {
    "/health": {
      get: {
        summary: "Health check",
        responses: { "200": { description: "OK" } },
      },
    },
    "/api/todos": {
      get: {
        summary: "List todos",
        parameters: [
          {
            name: "completed",
            in: "query",
            schema: { type: "boolean" },
            description: "filter ตามสถานะ",
          },
        ],
        responses: {
          "200": {
            description: "รายการ todo",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Todo" },
                },
              },
            },
          },
        },
      },
      post: {
        summary: "Create todo",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/NewTodo" },
            },
          },
        },
        responses: {
          "201": { description: "สร้างสำเร็จ" },
          "400": { description: "ข้อมูลไม่ถูกต้อง" },
        },
      },
    },
    "/api/todos/{id}": {
      parameters: [
        { name: "id", in: "path", required: true, schema: { type: "string" } },
      ],
      get: {
        summary: "Get todo by id",
        responses: { "200": { description: "OK" }, "404": { description: "ไม่พบ" } },
      },
      put: {
        summary: "Replace todo",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ReplaceTodo" },
            },
          },
        },
        responses: {
          "200": { description: "OK" },
          "400": { description: "ข้อมูลไม่ถูกต้อง" },
          "404": { description: "ไม่พบ" },
        },
      },
      patch: {
        summary: "Update todo (partial)",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/UpdateTodo" },
            },
          },
        },
        responses: {
          "200": { description: "OK" },
          "400": { description: "ข้อมูลไม่ถูกต้อง" },
          "404": { description: "ไม่พบ" },
        },
      },
      delete: {
        summary: "Delete todo",
        responses: { "204": { description: "ลบสำเร็จ" }, "404": { description: "ไม่พบ" } },
      },
    },
  },
} as const;
