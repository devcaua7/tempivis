import { parseWeatherData } from "../weatherService";

const makeRawResponse = (temp) => ({
  name: "São Paulo",
  sys: { country: "BR" },
  main: {
    temp,
    feels_like: temp - 2,
    temp_min: temp - 3,
    temp_max: temp + 3,
    humidity: 70,
  },
  weather: [{ description: "céu limpo", icon: "01d" }],
  wind: { speed: 3.5 },
});

describe("parseWeatherData — temperatura exibida", () => {
  test("temp é um número", () => {
    const result = parseWeatherData(makeRawResponse(22.7));
    expect(typeof result.temp).toBe("number");
  });

  test("temp é inteiro (sem casas decimais)", () => {
    const result = parseWeatherData(makeRawResponse(22.7));
    expect(Number.isInteger(result.temp)).toBe(true);
  });

  test("temp é o arredondamento correto da resposta da API", () => {
    expect(parseWeatherData(makeRawResponse(22.4)).temp).toBe(22);
    expect(parseWeatherData(makeRawResponse(22.5)).temp).toBe(23);
    expect(parseWeatherData(makeRawResponse(22.9)).temp).toBe(23);
  });

  test("temp funciona com valores negativos", () => {
    const result = parseWeatherData(makeRawResponse(-5.6));
    expect(typeof result.temp).toBe("number");
    expect(result.temp).toBe(-6);
  });

  test("temp funciona com zero graus", () => {
    const result = parseWeatherData(makeRawResponse(0));
    expect(result.temp).toBe(0);
  });
});
