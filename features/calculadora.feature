Feature: Calculadora
  Como estudiante de Study Mate
  Quiero realizar operaciones matematicas basicas
  Para poder resolver ejercicios rapidamente

  Scenario: Suma de dos valores
    Given que tengo el valor 5 y el valor 3
    When sumo los dos valores
    Then el resultado debe ser 8

  Scenario: Resta de dos valores
    Given que tengo el valor 10 y el valor 4
    When resto el segundo valor del primero
    Then el resultado debe ser 6

  Scenario: Multiplicacion de dos valores
    Given que tengo el valor 6 y el valor 7
    When multiplico los dos valores
    Then el resultado debe ser 42

  Scenario: Division de dos valores
    Given que tengo el valor 20 y el valor 4
    When divido el primer valor entre el segundo
    Then el resultado debe ser 5
