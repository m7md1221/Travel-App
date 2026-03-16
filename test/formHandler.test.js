import { handleSubmit } from '../src/client/js/formHandler';
import { getWeatherForecast } from '../src/client/js/getWeatherForecast';

// محاكاة `fetch`
beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve({ geonames: [{ name: "Paris", countryName: "France", lat: 48.8566, lng: 2.3522, countryCode: "FR" }] })
    })
  );
});

// محاكاة `getWeatherForecast`
jest.mock('../src/client/js/getWeatherForecast', () => ({
  getWeatherForecast: jest.fn(() => Promise.resolve({}))
}));

describe('handleSubmit function', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <input id="destination" value="Paris" />
      <input id="date" value="2025-06-15" />
      <input id="tripDays" value="5" />
      <textarea id="todoList">Task1\nTask2</textarea>
      <textarea id="packingList">Item1\nItem2</textarea>
      <div id="results1"></div>
      <div id="results"></div>
    `;
  });

  afterEach(() => {
    jest.clearAllMocks(); // إعادة ضبط كل المحاكيات بعد كل اختبار
  });

  it('should call getWeatherForecast when valid input is provided', async () => {
    const event = { preventDefault: jest.fn() };

    await handleSubmit(event);
    await new Promise(resolve => setTimeout(resolve, 0)); // انتظار جميع العمليات غير المتزامنة

    expect(fetch).toHaveBeenCalledWith("http://localhost:8082/geonames", expect.any(Object));
    expect(getWeatherForecast).toHaveBeenCalledWith(48.8566, 2.3522, expect.any(Object));
  });

  it('should show error message when input is empty', async () => {
    document.getElementById('destination').value = "";

    const event = { preventDefault: jest.fn() };
    await handleSubmit(event);
    await new Promise(resolve => setTimeout(resolve, 0));

    expect(document.getElementById('results1').innerHTML).toContain("Please enter some text for analysis");
  });
});
