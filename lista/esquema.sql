-- Lista del newsletter de Megatrends Cards. Solo lo necesario para escribir y para darse de baja.
CREATE TABLE IF NOT EXISTS lista (
  correo TEXT PRIMARY KEY,                               -- en minúsculas
  idioma TEXT NOT NULL CHECK (idioma IN ('en','es')),
  fecha  TEXT NOT NULL,                                  -- día de Panamá, AAAA-MM-DD
  baja   TEXT NOT NULL UNIQUE                            -- clave del enlace de baja, una por persona
);
