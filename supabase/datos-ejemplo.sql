-- Clases de ejemplo (videos públicos de YouTube solo para la demostración).
-- Ejecutar después de esquema.sql. Reemplázalas por las clases del taller
-- desde la página "Administrar clases".
insert into public.clases (titulo, descripcion, nivel, youtube_id, duracion_min, orden, publicada, creado_por) values
  ('Cómo sostener la aguja y hacer la cadeneta',
   'Empezamos con ejercicios suaves para las manos. Luego aprendemos a sostener el hilo y la aguja, y a tejer una cadeneta pareja.',
   'inicial', 'UeNv6IlP7kc', 45, 1, true, null),
  ('Punto derecho',
   'Practicamos el punto derecho fila por fila. Ten a la mano tu muestra de la clase anterior.',
   'inicial', '7xnrMgbUEgo', 45, 2, true, null),
  ('Punto revés',
   'Aprendemos el punto revés y lo combinamos con el derecho para formar el punto elástico.',
   'inicial', 'UeNv6IlP7kc', 40, 3, true, null),
  ('Bufanda sencilla: cómo empezar',
   'Elegimos la lana, calculamos los puntos de inicio y tejemos los primeros centímetros.',
   'intermedio', '7xnrMgbUEgo', 45, 1, true, null);
