// rol.js
function rolDe(pin) {
  if (!pin) return null;
  if (process.env.BASE_PIN && pin === process.env.BASE_PIN) return "admin";
  if (process.env.EDIT_PIN && pin === process.env.EDIT_PIN) return "supervisor";
  if (process.env.CLIENT_PIN && pin === process.env.CLIENT_PIN) return "cliente";
  return null;
}

// acceso.js
var acceso_default = async (req) => {
  const headers = { "Cache-Control": "no-store" };
  if (req.method !== "POST") return new Response("M\xE9todo no permitido", { status: 405, headers });
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Solicitud inv\xE1lida" }, { status: 400, headers });
  }
  const rol = rolDe(String(body.pin || "").trim());
  if (!rol) return Response.json({ error: "Clave incorrecta" }, { status: 401, headers });
  return Response.json({ rol }, { headers });
};
var config = { path: "/api/acceso" };
export {
  config,
  acceso_default as default
};
