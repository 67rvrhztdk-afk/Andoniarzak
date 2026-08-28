const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('assert');
const calculadora = require('../support/calculadora');

Given('que tengo el valor {int} y el valor {int}', function (valorA, valorB) {
  this.valorA = valorA;
  this.valorB = valorB;
});

When('sumo los dos valores', function () {
  this.resultado = calculadora.sumar(this.valorA, this.valorB);
});

When('resto el segundo valor del primero', function () {
  this.resultado = calculadora.restar(this.valorA, this.valorB);
});

When('multiplico los dos valores', function () {
  this.resultado = calculadora.multiplicar(this.valorA, this.valorB);
});

When('divido el primer valor entre el segundo', function () {
  this.resultado = calculadora.dividir(this.valorA, this.valorB);
});

Then('el resultado debe ser {int}', function (resultadoEsperado) {
  assert.strictEqual(this.resultado, resultadoEsperado);
});
