import { ChaosController } from '@/modules/chaos/presentation/chaos.controller';

describe('Chaos endpoint (e2e-lite)', () => {
  it('returns ok payload immediately', () => {
    jest.useFakeTimers();
    const exitSpy = jest
      .spyOn(process, 'exit')
      .mockImplementation((() => undefined) as never);

    const controller = new ChaosController();
    const result = controller.killInstance();

    expect(result).toEqual({ ok: true });

    jest.runAllTimers();
    expect(exitSpy).toHaveBeenCalledWith(1);

    exitSpy.mockRestore();
    jest.useRealTimers();
  });
});
