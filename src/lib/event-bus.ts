// lib/event-bus.ts
import { AuthEvent } from '@/@types/events';
import mitt from 'mitt';

/** Карту payload'ів будуємо від імен подій (тут усі void) */
type Events = { [K in AuthEvent]: void };

// type Events = {
//   [AuthEvent.REFRESHED]: void;
//   [AuthEvent.LOGOUT]: void;
//   [AuthEvent.EXPIRING]: { secondsLeft: number };
// };

export const bus = mitt<Events>();
