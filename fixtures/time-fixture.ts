import { test as base } from '@playwright/test';

type TimeFixtures = {
  /**
   * Перематывает "время" браузера на указанное число минут вперёд.
   * Полезно для проверки TTL токенов / remember-me.
   */
  timeTravel: (minutes: number) => Promise<void>;
};

export const test = base.extend<TimeFixtures>({
  timeTravel: async ({ context, page }, use) => {
    const fn = async (minutes: number) => {
      await context.addInitScript((mins) => {
        const offset = mins * 60 * 1000;
        const _Date = Date as any;

        class MockDate extends _Date {
          // Используем any[] чтобы избежать проблем TS с кортежами перегрузок конструктора Date
          constructor(...args: any[]) {
            if (args.length === 0) {
              super(_Date.now() + offset);
            } else {
              // TS не может вывести корректный кортеж перегрузок для Date — подавляем локально
              super(...args);
            }
          }

          static now() {
            return _Date.now() + offset;
          }

          static parse = _Date.parse;
          static UTC = _Date.UTC;
        }

        // Подмена глобального Date
        // @ts-ignore
        window.Date = MockDate;

        // Смещаем performance.now(), чтобы таймеры/анимации были согласованы
        const _now = performance.now.bind(performance);
        // @ts-ignore
        performance.now = () => _now() + offset;
      }, minutes);

      // Перезагрузка, чтобы SPA перечитала "новое" время
      await page.reload();
    };

    await use(fn);
  },
});

export { expect } from '@playwright/test';
