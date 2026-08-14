
// ==========================================
// codigo para poder ejeutar una accion 
// ==========================================
//console.log("prueba ejecutar codigo con typescript");


// ==========================================
// 1. DECLARACIÓ de una variables
// ==========================================
//let userName: string = "jhon" 
//console.log(UserName);


// ==========================================
// 1. DECLARACIÓN DE varias  VARIABLES 
// ==========================================
//let age: number = 18 , Name: string = "Alejandro" , LastName: string = "Perez";
//console.log(age,Name,LastName)

// ==========================================
// 1. DECLARACIÓN DE VARIABLES 
// ==========================================
//let colors: string = "red" 
//console.log(colors);
//colors = "Black"
//console.log(colors);

// ==========================================
// 1. agregar al principio de el nombre de la variable (_ o $)
// ==========================================
//let _Movie: string = " nombre de la pelicula Frozen"
//console.log(_Movie);
//let $door: string = "Numero de puertas 29"
//console.log($door);

// ==========================================
// 1. DECLARACIÓN DE VARIABLES contante que no cambia a un largo plazo 
// ==========================================
//const age: Number = 11;
//console.log(age);

// ==========================================
// 1. compila numero entero o decimal
// ==========================================
//let integerNumber: number = -90;
//console.log(integerNumber);
//let floatNumber: number = 33.78;
//console.log(floatNumber);

// ==========================================
// 1. compila tipo de numero 
// ==========================================
//let number1: number = 3 / 0 ;
//console.log(number1);
//let number2: number = -3 / 0;
//console.log(number2);
//let number3: number =Number("abc")/3;
//console.log(number3);

// ==========================================
// 1. tipos de comillas
// ==========================================
//let language: string = 'English';
//console.log(language);
//let country: string = "USA";
//console.log(country);
//let result: string = `fail`;
//console.log(result);

// ==========================================
// 1. compila la palabra segun el numero 
// ==========================================
//let greeting: string = "pizza"
//let firstcharacter = greeting[0];
//console.log(firstcharacter);
//let secondcharacter: string = greeting[4]
//console.log(secondcharacter);

// ==========================================
// 1. se remplaza la variable 1 por a 2  
// ==========================================
//let message: string = "hello";
//message =  "Hello"
//console.log(message);

// ==========================================
// 1. se rompara si son iguales sale tru y son diferentes sale false 
// ==========================================
//let papel1: string = " color azul"
//let papel2: string = " color rojo"
//console.log(papel1 === papel2);

// ==========================================
// 1. suma, division, resta 
// ==========================================
//let num1: number = 1
//let num2: number = 9
//let sum: number = num1 + num2
//console.log(sum);

// ==========================================
// 1. se dclara que la variable sea null o undefined
// ==========================================
//let user: null;
//user = null;
//console.log(user);


// ==========================================
// matriz de typrscrpt, implementacion de arrays

// ==========================================
//let quantities: number  [] = [1,2,3,4,5];
//console.log(quantities);
//let colors: string [] = ["azul"," rojo", "morado", "amarillo", "naranja"];
//console.log(colors)

// ==========================================
// objectos, librerias 
// ==========================================
//let country: { country1: string; country2: number; country3:string[]} ={
   // country1: "colombia",
   // country2: 2,
    //country3:["paris"]
    
//};
//console.log(country);


// ==========================================
// tuplas
// ==========================================
//let person: [string,number,string,number] =["alejandro",23,"perez",88];
//console.log(person);


// ==========================================
// any tipo permite que una variable contenga cualquier tipo de valor
// ==========================================
//let anything: any = "holaaaaaa"
//console.log(anything);
//anything = 26
//console.log(anything);
//anything = "tohuifi"
//console.log(anything);


// ==========================================
// desconocido y es para seguridad
// ==========================================
//let Value: unknown = "prueba"
//if (typeof Value === "string" )
//{
 //   console.log(Value.toUpperCase());
//}


// ==========================================
// crear una funcion que no devuelve nada (void)
// ==========================================
//function Value(): void {
   // console.log("Prueba con void")
//}
//Value();

// ==========================================
// crear una funcion valores que nunca ocurren never)
// ==========================================

//function throwError(message: string ): never {
  // throw new Error(message);
//}
//try {
  // throwError("no sirve ");
//}
//catch ( error){
  // console.log((error as Error).message);
//}

// ==========================================
// operadores aritmeticos
// ==========================================

//let result: number = 3+5
//console.log(result);
//let operadores: number = 4/2
//console.log(operadores);

//let koko: number = 113 % 9
//console.log(koko);

// ==========================================
// operadores de asinacion
// ==========================================

//let num: number = 33  ;
//num += 4;
//console.log("after +=4:",num);
//num *=4;
//console.log("after *=4",num);
//num /=4;
//console.log("after /=4",num);

// ==========================================
// operadores de comparacion
// ==========================================

//let num0 : number = 89
//let num1 : number = 89
//let operador: boolean = num0 !== num1;
//console.log(operador);


// ==========================================
// operadores logicos ||, &&
// ==========================================

//let cod1 : boolean = true
//let cod2 : boolean = false
//let cod3 : boolean = cod1 && cod2;
//console.log(cod3);

// ==========================================
// operadores terniario
// ==========================================
//let age: number = 18 ;
//let  tercero: string = age >= 18 ? "si soy mayorcito ": "no soy mayorcito ";
//console.log(tercero);

// ==========================================
//tipo de operador
// ==========================================
//let xi = "hola"
//let xu = typeof xi;
//console.log( xu);

