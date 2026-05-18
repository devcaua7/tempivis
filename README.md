# Tempivis

App de previsão do tempo construído com Expo e React Native. Projeto educacional com foco em separação de responsabilidades, persistência local e boas práticas de componentes.

---

## O que o app faz

Permite pesquisar o tempo de qualquer cidade do mundo. O campo de busca sugere cidades em tempo real enquanto o usuário digita. Ao selecionar uma cidade, o app exibe temperatura atual, sensação térmica, umidade e velocidade do vento. A última cidade visitada fica salva no aparelho e é exibida em um card separado. Ao reabrir o app, a cidade atual é recarregada automaticamente sem necessidade de nova pesquisa.

---

## Estrutura de pastas

```
src/
  constants/
    colors.js        cores do app centralizadas
    typography.js    escala tipográfica e helper de letterSpacing
  services/
    weatherService.js  chamadas à API da OpenWeatherMap e parsers
  hooks/
    useWeather.js      estado e lógica de busca de tempo
    useGeoSearch.js    busca de sugestões de cidades com debounce
    useDebounce.js     hook genérico de debounce
    useLastCity.js     persistência da última cidade via AsyncStorage
    useCurrentCity.js  persistência da cidade atual via AsyncStorage
  components/
    WeatherCard.js    card principal com dados do tempo
    LastCityCard.js   card da última cidade pesquisada
    SearchInput.js    campo de busca com autocomplete
    ErrorBanner.js    área de erro com dismiss
  screens/
    HomeScreen.js     tela principal que compõe todos os componentes
```

---

## Features implementadas

**Busca com autocomplete**
O campo de busca usa a API de geocodificação da OpenWeatherMap para sugerir cidades enquanto o usuário digita. A busca só dispara após 350ms sem digitação (debounce) para evitar requisições desnecessárias. Suporta formatos: nome da cidade, nome e país, nome e estado e país (estados disponíveis apenas para EUA).

**Separação de inputValue e geoQuery**
O valor exibido no input é independente da query enviada à API. Ao selecionar uma sugestão, o input exibe o nome formatado, mas a busca geo é zerada imediatamente, sem disparar nova requisição.

**Cancelamento de requisições obsoletas**
O hook `useGeoSearch` usa uma flag `cancelled` por closure. Se o componente for desmontado ou a query mudar antes da resposta chegar, o resultado é descartado.

**Persistência total entre sessões**
Dois valores são gravados no AsyncStorage do aparelho: o nome da cidade atual (`@tempivis:current_city_name`) e os dados da última cidade (`@tempivis:last_city`). Ao abrir o app, ambos são restaurados. A cidade atual é rebuscada automaticamente na API para garantir dados frescos.

**Rotação correta de cidades**
Ao buscar uma nova cidade, a cidade atualmente exibida é salva como "última" antes da nova requisição ser feita. Assim, WeatherCard e LastCityCard nunca mostram a mesma cidade.

**Nome da pesquisa preservado**
O nome salvo em `lastCity` e em `currentCity` é o nome que veio da pesquisa do usuário ou da sugestão de geocodificação, não o nome retornado pela API de tempo. Isso evita inconsistências como salvar "Sao Paulo, BR" quando o usuário buscou "São Paulo, SP, Brazil".

**Escala tipográfica centralizada**
Toda a tipografia usa o objeto `TEXT` em `typography.js` com variantes nomeadas (display, heading, title, body, bodyStrong, caption, overline). O letterSpacing é calculado como -4% do tamanho de fonte em todos os estilos, seguindo o padrão da fonte Inter.

**Variáveis de ambiente**
A chave da API fica em `.env` com o prefixo `EXPO_PUBLIC_`, suportado nativamente pelo Metro bundler do Expo SDK 49+. O arquivo `.env.example` documenta as variáveis necessárias.

**testIDs para QA**
Todos os elementos interativos e informativos têm `testID` definido, permitindo testes automatizados com ferramentas como Detox ou consulta manual pelo React Native DevTools.

---

## Testes

O projeto usa Jest com o preset `jest-expo`. Para rodar:

```
npm test
```

O arquivo `src/services/__tests__/weatherService.test.js` testa a função `parseWeatherData`, que é responsável por transformar a resposta bruta da API em dados utilizáveis pelo app. O foco é garantir que o valor de temperatura exibido ao usuário seja sempre um número inteiro válido, independente do que a API retornar.

Os casos cobertos são:

- `temp` é do tipo `number` (não string, não undefined)
- `temp` é um inteiro sem casas decimais, pois a API retorna floats como `22.7`
- o arredondamento segue `Math.round`: `22.4` vira `22`, `22.5` vira `23`
- funciona corretamente com temperaturas negativas, como `-5.6` resultando em `-6`
- funciona com zero graus sem retornar `NaN` ou valor inválido

Cada teste usa uma função auxiliar `makeRawResponse(temp)` que monta uma resposta fictícia no formato exato da API da OpenWeatherMap. Isso permite testar o parser de forma isolada, sem depender de rede ou de chave de API.

---

## O que estudar para entender este projeto

**React Native e Expo**
Entender o ciclo de vida de componentes funcionais com hooks. Saber a diferença entre `View`, `ScrollView`, `FlatList` e quando usar cada um. Compreender `SafeAreaView` e `StatusBar`. Estudar `StyleSheet.create` e por que é preferível a estilos inline.

**Hooks do React**
`useState` para estado local. `useEffect` com array de dependências e função de limpeza (cleanup). `useCallback` para estabilizar referências de funções e evitar re-renders desnecessários. `useRef` para valores mutáveis que não causam re-render.

**Fetch API e async/await**
Como fazer requisições HTTP, tratar erros com `response.ok`, converter resposta com `.json()`. Entender por que erros de rede não rejeitam automaticamente a Promise do fetch.

**Debounce**
O que é e por que evita excesso de requisições. Como implementar com `setTimeout` e `clearTimeout` dentro de um `useEffect`.

**AsyncStorage**
API chave-valor assíncrona para persistência local no dispositivo. Diferença entre `setItem`, `getItem` e `removeItem`. Por que serializar com `JSON.stringify` e `JSON.parse`.

**Separação de responsabilidades**
Por que lógica de negócio não deve viver dentro de telas. A diferença entre um componente de apresentação (recebe props, renderiza) e um hook (gerencia estado e efeitos colaterais). Como um serviço (`weatherService.js`) isola a camada de comunicação com API.

**Variáveis de ambiente no Expo**
Como o prefixo `EXPO_PUBLIC_` expõe variáveis ao bundle do JavaScript. Por que chaves de API não devem ir para o controle de versão.

---

## Configuração

Copie `.env.example` para `.env` e adicione sua chave da OpenWeatherMap:

```
EXPO_PUBLIC_OWM_API_KEY=sua_chave_aqui
```

Chaves gratuitas estão disponíveis em openweathermap.org. Depois de cadastrar, aguarde até 2 horas para a chave ativar.

Para rodar:

```
npm install
npx expo start
```
