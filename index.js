// THIS

// Завдання 1. Виклик функції з правильним this

const hero = {
  name: 'Link',
};

function sayName() {
  console.log('Hero:', this.name);
}

sayName.call(hero);

// Завдання 2. Call із передаванням аргументів

const player = {
  nickname: 'Shadow',
};

function introduce(level, rank) {
  console.log(`${this.nickname} — level ${level}, rank ${rank}`);
}

introduce.call(player, 27, 'Gold');

// Завдання 3. Apply із масивом аргументів

const calc = {
  name: 'calc1',
};

function sum(a, b, c) {
  console.log(`${this.name} result =`, a + b + c);
}

const nums = [4, 2, 10];

sum.apply(calc, nums);

// Завдання 4. Bind для збереження контексту this

const robot = {
  id: 'RX-77',
  start() {
    console.log('Robot', this.id, 'started');
  },
};

const startFn = robot.start;

const correctStart = robot.start.bind(robot);

correctStart();

//  Завдання 5. Зміна контексту виклику функції

const shop = {
  title: 'GigaShop',
  price: 100,
  showPrice() {
    console.log(this.title + ' price:', this.price);
  },
};

function applyDiscount(percent) {
  this.price = this.price - this.price * (percent / 100);
}

const discountFn = applyDiscount;

discountFn.apply(shop, [20]);

shop.showPrice();

// CLASSES

const currentYear = 2026;

class Vehicle {
  #maxSpeed;
  static vehicleTypes = {};

  constructor({ brand, model, year, speed = 0, maxSpeed = 200, type = 'car' }) {
    this.brand = brand;
    this.model = model;
    this.year = year;
    this.speed = speed;
    this.#maxSpeed = maxSpeed;
    this.type = type;

    if (!Vehicle.vehicleTypes[type]) {
      Vehicle.vehicleTypes[type] = 0;
    }
    Vehicle.vehicleTypes[type] += 1;
  }

  static getVehicleCount(type) {
    return Vehicle.vehicleTypes[type] ?? 0;
  }

  accelerate(value) {
    if (this.speed + value > this.#maxSpeed) {
      console.warn('Швидкість перевищено');
    } else {
      this.speed += value;
    }
  }

  brake(value) {
    this.speed -= value;
    if (this.speed < 0) {
      this.speed = 0;
    }
  }

  showInfo() {
    console.log(
      `Транспортний засіб: ${this.brand} ${this.model} ${this.year} швидкість ${this.speed}`
    );
  }

  get vehicleAge() {
    return currentYear - this.year;
  }

  set productionYear(value) {
    if (Number.isInteger(value) && value > 0 && value <= currentYear) {
      this.year = value;
    } else {
      console.warn('Некоректний рік випуску');
    }
  }
}

// Завдання 1

const bmw = new Vehicle({ brand: 'BMW', model: 'X5', year: 2018 });

bmw.showInfo();
bmw.accelerate(140);
bmw.showInfo();
bmw.brake(150);
bmw.showInfo();

const ford = new Vehicle({
  brand: 'Ford',
  model: 'Mustang',
  year: 2020,
  speed: 150,
});

ford.showInfo();
ford.accelerate(60);
ford.showInfo();
ford.brake(40);
ford.showInfo();

// Завдання 2

const toyota = new Vehicle({
  brand: 'Toyota',
  model: 'Corolla',
  year: 2015,
  maxSpeed: 180,
});

toyota.showInfo();
toyota.accelerate(100);
toyota.showInfo();
toyota.accelerate(90);
toyota.showInfo();
toyota.brake(100);
toyota.showInfo();

// console.log(toyota.#maxSpeed); // SyntaxError
// toyota.#maxSpeed = 500; // SyntaxError

// Завдання 3

const volvo = new Vehicle({
  brand: 'Volvo',
  model: 'FH16',
  year: 2019,
  maxSpeed: 120,
  type: 'truck',
});

const yamaha = new Vehicle({
  brand: 'Yamaha',
  model: 'R1',
  year: 2021,
  type: 'moto',
});

console.log(Vehicle.vehicleTypes);
console.log(Vehicle.getVehicleCount('car'));
console.log(Vehicle.getVehicleCount('truck'));
console.log(Vehicle.getVehicleCount('moto'));
console.log(Vehicle.getVehicleCount('bus'));

// Завдання 4

console.log(bmw.vehicleAge);

bmw.productionYear = 2020;
console.log(bmw.year);
console.log(bmw.vehicleAge);

bmw.productionYear = 2035;
bmw.productionYear = '2015';
bmw.productionYear = -5; 
bmw.productionYear = 2015.5;
console.log(bmw.year);

// Завдання 5

class Car extends Vehicle {
  constructor({
    brand,
    model,
    year,
    speed,
    maxSpeed,
    fuelType,
    numberOfDoors,
  }) {
    super({ brand, model, year, speed, maxSpeed });
    this.fuelType = fuelType;
    this.numberOfDoors = numberOfDoors;
  }

  showInfo() {
    super.showInfo();
    console.log(`Пальне: ${this.fuelType}, дверей: ${this.numberOfDoors}`);
  }
  honk() {
    console.log(`${this.brand} ${this.model}: звуковий сигнал`);
  }
}

const audi = new Car({
  brand: 'Audi',
  model: 'A4',
  year: 2019,
  fuelType: 'Бензин',
  numberOfDoors: 4,
});

const golf = new Car({
  brand: 'Volkswagen',
  model: 'Golf',
  year: 2016,
  speed: 30,
  fuelType: 'Дизель',
  numberOfDoors: 2,
});

audi.showInfo();
audi.honk();
audi.accelerate(100);
audi.showInfo();

golf.showInfo();
golf.honk();
golf.brake(50);
golf.showInfo();

// Завдання 6

class ElectricCar extends Car {
  constructor({
    brand,
    model,
    year,
    speed,
    maxSpeed,
    numberOfDoors,
    batteryCapacity,
    batteryLevel = 0,
  }) {
    super({
      brand,
      model,
      year,
      speed,
      maxSpeed,
      numberOfDoors,
      fuelType: 'Електрика',
    });

    this.batteryCapacity = batteryCapacity;
    this.batteryLevel = batteryLevel;
  }
  chargeBattery(value) {
    if (value < 0) {
      console.warn('Некоректне значення заряду');
      return;
    }
    this.batteryLevel += value;
    if (this.batteryLevel > 100) {
      this.batteryLevel = 100;
    }
  }

  showInfo() {
    super.showInfo();
    console.log(
      `Ємність акумулятора: ${this.batteryCapacity}, заряд: ${this.batteryLevel}%`
    );
  }
}

const tesla = new ElectricCar({
  brand: 'Tesla',
  model: 'Model 3',
  year: 2022,
  numberOfDoors: 4,
  batteryCapacity: 75,
  batteryLevel: 40,
});

const nissan = new ElectricCar({
  brand: 'Nissan',
  model: 'Leaf',
  year: 2019,
  numberOfDoors: 5,
  batteryCapacity: 40,
});

tesla.showInfo();
tesla.chargeBattery(30);
tesla.showInfo();
tesla.chargeBattery(50);
tesla.showInfo();

tesla.honk();
tesla.accelerate(120);
tesla.showInfo();

nissan.showInfo();
nissan.chargeBattery(80);
nissan.showInfo();
nissan.chargeBattery(-200); 
nissan.showInfo();

// Завдання 7

class Motorcycle extends Vehicle {
  constructor({ brand, model, year, speed, maxSpeed, hasSidecar = false }) {
    super({ brand, model, year, speed, maxSpeed, type: 'moto' });
    this.hasSidecar = hasSidecar;
  }

  accelerate(value) {
    console.warn('Motorcycle is accelerating!');
    super.accelerate(value);
  }

  wheelie() {
    console.log(`${this.brand} ${this.model} робить трюк!`);
  }

  showInfo() {
    super.showInfo();
    console.log(`Боковий причіп: ${this.hasSidecar ? 'є' : 'немає'}`);
  }
}

const harley = new Motorcycle({
  brand: 'Harley-Davidson',
  model: 'Sportster',
  year: 2020,
  maxSpeed: 180,
  hasSidecar: true,
});

const honda = new Motorcycle({
  brand: 'Honda',
  model: 'CBR600RR',
  year: 2022,
  maxSpeed: 250,
});

harley.showInfo();
harley.accelerate(100);
harley.showInfo();
harley.accelerate(100);
harley.showInfo();
harley.brake(30);
harley.showInfo();
harley.wheelie();

honda.showInfo();
honda.accelerate(150);
honda.showInfo();
honda.wheelie();

console.log(Vehicle.getVehicleCount('moto'));
