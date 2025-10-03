# JavaScript Map and Set - Tutorial

## Set - Podstawy

### Czym jest Set?

Set to kolekcja unikalnych wartości. Każda wartość może pojawić się tylko raz w Set.

### Tworzenie Set i usuwanie duplikatów

```javascript
const myArray = [1, 2, 3, 4, 5];
const mySet = new Set(myArray);
const uniqueArray = [...mySet];
console.log(uniqueArray); // [1, 2, 3, 4, 5]
```

**Zastosowanie:** Idealny sposób na usunięcie duplikatów z tablicy.

### Dodawanie elementów do Set

```javascript
const myArray = [1, 2, 3, 4, 5];
const mySet = new Set(myArray);
mySet.add({channelName: "JavaScript Mastery"});
mySet.add([1, 2, 3]);
console.log(mySet);
// Set zawiera: 1, 2, 3, 4, 5, {channelName: "JavaScript Mastery"}, [1, 2, 3]
```

**Ważne:** Set może przechowywać różne typy danych - liczby, stringi, obiekty, tablice.

### Usuwanie elementów z Set

```javascript
const myArray = [1, 2, 3, 4, 5];
const mySet = new Set(myArray);
mySet.delete(3);
console.log(mySet); // Set zawiera: 1, 2, 4, 5
```

### Czyszczenie Set

```javascript
mySet.clear(); // Usuwa wszystkie elementy z Set
```

### Sprawdzanie czy element istnieje

```javascript
const mySet = new Set([1, 2, 3, 4, 5]);
console.log(mySet.has(5)); // true
console.log(mySet.has(10)); // false
```

### Rozmiar Set

```javascript
const mySet = new Set([1, 2, 3, 4, 5]);
console.log(mySet.size); // 5
```

---

## Set - Podsumowanie metod

| Metoda | Opis |
|--------|------|
| `mySet.add(value)` | Dodaje nową wartość do Set |
| `mySet.delete(value)` | Usuwa wartość z Set |
| `mySet.clear()` | Usuwa wszystkie elementy |
| `mySet.has(value)` | Sprawdza czy wartość istnieje |
| `mySet.size` | Zwraca liczbę elementów |

---

## Map - Podstawy

### Czym jest Map?

Map to kolekcja par klucz-wartość. W przeciwieństwie do zwykłych obiektów, klucze w Map mogą być dowolnego typu (obiekty, funkcje, primitives).

### Tworzenie Map

```javascript
const myMap = new Map([['Name', 'John'], ['surname', 'Doe']]);
console.log(myMap);
// Map { 'Name' => 'John', 'surname' => 'Doe' }
```

### Problem z obiektem jako klucz

```javascript
const myObject = {};
const a = {};
const b = {};

myObject[a] = 'a';
myObject[b] = 'b';

console.log(myObject);
// { '[object Object]': 'b' }
```

**Problem:** Obiekty `a` i `b` są konwertowane na string `'[object Object]'`, więc druga wartość nadpisuje pierwszą.

### Rozwiązanie: Map z obiektami jako klucze

```javascript
const a = {};
const b = {};
const myMap = new Map([[a, 'a'], [b, 'b']]);
console.log(myMap);
// Map { {} => 'a', {} => 'b' }
```

**Zaleta:** Map przechowuje referencje do obiektów, więc każdy obiekt jest unikalnym kluczem.

### Operacje na Map

```javascript
const myMap = new Map([[1, 'one'], [2, 'two']]);

// Dodawanie elementu
myMap.set('a', 2);

// Usuwanie elementu
myMap.delete(1);

// Czyszczenie Map
// myMap.clear();

console.log(myMap);
// Map { 2 => 'two', 'a' => 2 }
```

### Sprawdzanie czy klucz istnieje

```javascript
const myMap = new Map([[1, 'one'], [2, 'two']]);
console.log(myMap.has(3)); // false
console.log(myMap.has(1)); // true
console.log(myMap.has('one')); // false (sprawdza klucz, nie wartość)
```

### Rozmiar Map

```javascript
const myMap = new Map([[1, 'one'], [2, 'two']]);
console.log(myMap.size); // 2
```

---

## Map - Podsumowanie metod

| Metoda | Opis |
|--------|------|
| `myMap.set(key, value)` | Dodaje lub aktualizuje parę klucz-wartość |
| `myMap.get(key)` | Pobiera wartość dla danego klucza |
| `myMap.delete(key)` | Usuwa parę klucz-wartość |
| `myMap.clear()` | Usuwa wszystkie elementy |
| `myMap.has(key)` | Sprawdza czy klucz istnieje |
| `myMap.size` | Zwraca liczbę par klucz-wartość |

---

## Kiedy używać Set vs Map?

### Użyj **Set** gdy:
- Potrzebujesz przechowywać unikalne wartości
- Chcesz szybko sprawdzić czy wartość istnieje
- Musisz usunąć duplikaty z tablicy

### Użyj **Map** gdy:
- Potrzebujesz par klucz-wartość
- Klucze mogą być obiektami lub innymi typami niż string
- Potrzebujesz zachować kolejność dodawania elementów
- Często dodajesz i usuwasz pary klucz-wartość

---

## Różnice: Map vs Obiekt

| Cecha | Map | Obiekt |
|-------|-----|--------|
| Klucze | Dowolny typ | String lub Symbol |
| Kolejność | Zachowana | Nie gwarantowana (z wyjątkami) |
| Rozmiar | `map.size` | `Object.keys(obj).length` |
| Iteracja | Wbudowane metody | Wymaga `Object.keys()` |
| Performance | Lepszy dla częstych dodawań/usuwań | Lepszy dla prostych struktur |