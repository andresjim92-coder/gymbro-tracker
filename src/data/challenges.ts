export interface Challenge {
  day: number;
  title: string;
  description: string;
}

export const challenges: Challenge[] = Array.from({ length: 21 }, (_, i) => {
  const day = i + 1;
  let title = '';
  let description = '';

  if (day >= 1 && day <= 3) {
    title = 'Despertar temprano';
    description = 'Levántate antes que el sol. Domina tu mañana.';
  } else if (day >= 4 && day <= 6) {
    title = 'Ducha de agua fría';
    description = 'Fortalece tu mente soportando la incomodidad desde temprano.';
  } else if (day >= 7 && day <= 9) {
    title = 'Cero quejas';
    description = 'Ni una sola queja. Asume responsabilidad total de tu vida.';
  } else if (day >= 10 && day <= 12) {
    title = 'Cero redes sociales';
    description = 'Desconéctate de las distracciones. Conéctate con tu propósito.';
  } else if (day >= 13 && day <= 15) {
    title = 'Enfrenta lo que evitas';
    description = 'Haz esa tarea que llevas posponiendo. No más excusas.';
  } else if (day >= 16 && day <= 18) {
    title = 'Entrena duro';
    description = 'Lleva tu cuerpo al límite. El dolor de hoy es la fuerza de mañana.';
  } else if (day >= 19 && day <= 21) {
    title = 'Todo combinado';
    description = 'Es hora de la verdad. Aplica todo lo que has aprendido. Eres un guerrero.';
  }

  return { day, title, description };
});

export const quotes: string[] = [
  "La disciplina es el puente entre tus metas y tus logros.",
  "No te detengas cuando estés cansado, detente cuando hayas terminado.",
  "El dolor que sientes hoy será la fuerza que sentirás mañana.",
  "El éxito no es un accidente, es trabajo duro y disciplina.",
  "Hazlo. Con miedo, con dudas, con pereza. Pero hazlo.",
  "No negocies con tu mente. Solo actúa.",
  "Eres el único responsable de tu vida. Toma el control.",
  "La motivación te hace empezar. La disciplina te hace continuar.",
  "Cada día es una nueva oportunidad para ser más fuerte.",
  "Tu mayor enemigo es la excusa que te das a ti mismo.",
  "Si quieres resultados distintos, no hagas siempre lo mismo.",
  "Superar la resistencia es ganar la batalla interior.",
  "Forja tu carácter en el fuego de la disciplina.",
  "Eres más fuerte de lo que crees. Demuéstralo.",
  "El único límite es el que tú mismo te pones.",
  "Las grandes victorias nacen de las pequeñas disciplinas diarias.",
  "No busques motivación, construye disciplina.",
  "Levántate y pelea. Rendirse no es una opción.",
  "Mantén tu enfoque. La meta está cerca.",
  "Cada esfuerzo suma. Nunca te subestimes.",
  "El verdadero guerrero no es el que siempre gana, sino el que nunca se rinde.",
  "Domina tus emociones, domina tu vida."
];
