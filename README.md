# Teste de Carga Automatizado com k6

## Sobre o Projeto

Este projeto demonstra a implementação de testes automatizados de carga utilizando o k6 em uma API simples desenvolvida com Node.js e Express.

O objetivo é simular múltiplos usuários acessando a aplicação simultaneamente e validar automaticamente o desempenho da API através de thresholds.

---

# Tecnologias Utilizadas

* Node.js
* Express
* k6

---

# Objetivo

Demonstrar como testes de carga automatizados podem identificar problemas de desempenho antes que afetem os usuários finais em produção.

---

# Estrutura do Projeto

```txt
teste-carga-k6/
│
├── server.js
├── load-test.js
├── package.json
```

---

# Instalação

## Instalar dependências do projeto

```bash
npm install
```

---

# Executando a API

```bash
node server.js
```

A API ficará disponível em:

```txt
http://localhost:3000/users
```

---

# Executando o Teste de Carga

```bash
k6 run load-test.js
```

---

# Configuração do Teste

O arquivo `load-test.js` define:

* usuários virtuais simultâneos
* duração do teste
* thresholds de desempenho

Exemplo:

```js
export const options = {
  vus: 20,
  duration: '10s',

  thresholds: {
    http_req_duration: ['p(95)<500'],
  },
};
```

---

# Explicação do Threshold

O threshold configurado exige que:

* 95% das requisições respondam em menos de 500 milissegundos.

Caso esse limite seja ultrapassado, o teste falha automaticamente.

---

# Simulação de Lentidão

Para demonstrar degradação de desempenho, foi adicionada uma lentidão artificial utilizando:

```js
setTimeout(resolve, 700)
```

Isso permite validar o funcionamento automático do threshold.

---

# Resultados Esperados

## Cenário 1 — API rápida

Resultado esperado:

```txt
✓ 'p(95)<500'
```

---

## Cenário 2 — API lenta

Resultado esperado:

```txt
✗ 'p(95)<500'
```

---

# Conclusão

Com testes automatizados de carga é possível:

* identificar gargalos de desempenho
* validar requisitos de performance
* automatizar critérios de qualidade
* aumentar a confiabilidade da aplicação

---


