
// ==========================================
// Declaración if...else 
// ==========================================
//let Declaración: number = 0;
//if (Declaración> 9) {
  //  console.log("number positive");
//}
//else if (Declaración < 1 ){
  //  console.log("negative number");
//}
//else{
  //  console.log("zero");
//}

// ==========================================
//Declaración else 
// ==========================================
//let score: number =99;
//if(score <=30){
 //   console.log("Si es menor que")
//}
//else
  //  console.log("si es mayor que ")
//console.log("program executed!");

// ==========================================
//declaracion de else if 
// ==========================================
//let DeclaraciónElseIf: number = 67
//if(DeclaraciónElseIf <= 90){
  //  console.log("si es menor el six seven");
//}
//else if (DeclaraciónElseIf >=90){
  //  console.log("es mayor el six seven")
//}
//else {
  //  console.log("fue exitoso la copilacion")
//}

// ==========================================
//Sentencia if...else anidada
// ==========================================
//let Sentencia : number = 60
//if(Sentencia >= 40 ){
 //   if(Sentencia =80){
   //     console.log("distintion");
    //}
    //lse{
    //    console.log("pased");
    //}
//}
//else{
  //  console.log("falled");
//}

// ==========================================
//operador ternario
// ==========================================
//let años: number = 18
//let resultado: string = (años >=18)? "si es adulto" : "no es adulto"
//console.log(resultado);
//let menor: number = 17
//let result: string = (menor >=17)? "es menor" : "no es menor"
//console.log(result);
//let par: number = 2
//if(par % 2 == 0) console.log("es par");
//else console.log("es impar ");
// ==========================================
//utilzar prompt para capturar el innput de usuario
// ==========================================

    //let contraseña: string = "HolA"
    //let contraseñaUser: string = prompt("Ingresa tu contraseña:") || "";
    //if(contraseña.toLowerCase() == contraseñaUser.toLowerCase())
    //console.log("si es correcto");
    //else console.log("no es correcto");

    // ==========================================
//operador terniario con  prompt 
// ==========================================
//let nota: string | null = prompt("nota:");
//if (typeof nota === "string") {
  //let  ciencia = Number(nota);
  //let resultado : string = (ciencia >= 40)? "aprobaste" : " reprobaste";
  //console.log(`tu ${resultado} el examen`);
//}
//else{
  //console.log("no es valido")
//}

  // ==========================================
//ejercicios 
// ==========================================

//let numero1: number = Number (prompt("digite el primer nummero"));
//let numero2: number  = Number  (prompt("digita el segundo numero"));
//let respuesta: number = numero1 / numero2 
//if(numero1 == 0 || numero2 == 0 ) console.log("error");
//console.log(respuesta);


//let años: number= Number (prompt("digite su edad"));
//let Ingresos : number = Number (prompt("digite sus ingresos mensuales"));
 //let resultado : string = (años >= 16 && Ingresos >=1000)? "puedes atributar" : "no puedes atributar";
 //console.log(`tu ${resultado} `)

//let nombre: string | null = (prompt("digite su nombre"));
//let sexo: string | null = (prompt("digite se genero"));
//  if( typeof nombre === "string" && typeof sexo === "string") {
 //   let nombreM = nombre?.toLowerCase();
   // let sexom = sexo?.toLowerCase();  

    //let mujer: boolean = sexom.startsWith("F") || sexom.startsWith("m");
    //let hombre: boolean = sexom.startsWith("M"); 

    //let grupoA: boolean = (mujer && nombreM <"m") || (hombre && nombreM >"n");
     //let result: string = grupoA ?  "grupo A" : "grupo B";

//    console.log(`usted pertenece a el ${result}`)        
  //} else{
    //console.log("datos no valios");
  //}


    // ==========================================
//Operadores ternarios anidados
// ==========================================

//let a:number = 3;
//let result: string = (a >= 0)? (a == 0? " zero" : " positivo  "): "negative";
//console.log(`el numero es ${result}`);

    // ==========================================
//bucle for
// ==========================================
//for (let  bucle: number = 0; bucle <3; bucle++){
 // console.log("hola mundo");
//}

//for ( let la: number = 0; la <3; la++){
  //console.log("se pudo ejecuar el for ")
//}

  // ==========================================
//Sintaxis del bucle for 
// ==========================================
//for (let num: number = 1; num <20; num++ )
//console.log(num);

//let sum: number  = 0;   
//const n: number  = 100

//for (let i: number =1 ; i <=n; i++){
  //sum += i;
//}
//console.log(`la suma es ${sum}`  );

 // ==========================================
//Iterar a través de un array
// ==========================================
//const frutas: string[] =["manzana","pera","frijol"]
//for (let i: number = 0; i < frutas.length; i++) {
//  console.log(frutas[i]);
//}

 // ==========================================
//IMPRIME LA PALABRA 11 VECES
// ==========================================
//let palabra: string | null = (prompt("ingrese la palabra"))
//for (let num: number = 0 ; num <= 11 ; num ++)
//console.log(palabra);

 // ==========================================
//Bucle while 
// ==========================================
//let numero: number = 1
//while (numero <10){
 //   console.log(numero)
   // numero += 1;
//}

//let  num1: number =0;
//let num2 : number = 0;
//let pregun : string |null ;
//while (num1 >=0 ){
  //num2 += num1;
  //pregun = prompt("ingrese el numero");
  //num1 = Number(pregun);
//}
//console.log(`el resultado de la suma es: ${num2}`);

// ==========================================
//Bucle do...while 
// ==========================================

//let num1: number = 8;
//do{
  //console.log(num1);
    //num1--;

//}
//while(num1 >0 );

// ==========================================
//forEach Loop
// ==========================================

//let num1: number[] =[1,2,3,4,5];
 //function printNumber(arg : number): void  {
  // console.log(arg);
 //}
 //num1.forEach(printNumber);

 // ==========================================
//ejercicio bucle for
// ==========================================

//for (let multi: number = 1 ; multi <=10 ; multi++ )
//{
//  for ( let result: number = 1 ; result <=10 ; result++)
 // {
 //   console.log(`${multi} x ${result} = ${multi * result}`);
  
 //}

 // ==========================================
//Actualizando elementos de la matriz
// ==========================================
//let students: string[] = ["jhon","angelo","juliano"]
//function texto(students: string, index: number, arr: string[]){
  //arr[index] = "hholis :" + students;
//} students.forEach(texto);
//console.log(students);

 // ==========================================
//forEach con función flecha
// ==========================================
//let estudiante:  string [] = ["laure","juliano","samanto"];
//estudiante.forEach(elemento => {
 // console.log(elemento);
//})

 // ==========================================
//Declaración break 
//para que el bucle se detenga cuando el usuario ingrese 0
// ==========================================
        
  //while (true){
   // let usuario: string | null =prompt("ingrese el numero");
    //let numero: number = Number(usuario)
    //if (numero == 0){
      //break;
    //}
    //console.log(numero);
  //}

   // ==========================================
//Declaración break con for
//se utiliza bucle for para inprimir los numeros del 1 al 7 
// ==========================================
      
  //for ( let i : number  = 1; i <= 7; i++){
    //if (i == 9){
      //break;
    //}
    //console.log(i);
  //}
    // ==========================================
//Declaración break con bucle whilw
//Si el valor de entrada es negativo, numInput < 0se convierte en true, y la breakinstrucción finaliza el bucle.
//De lo contrario, el valor de entrada se agrega alsumavariable.
// ==========================================

//7let suma  : number = 0;
//while (true) {
  //let ingresa : string | null = prompt("ingrese el numero ");
  //let  num1 : number = Number (ingresa);

  //if (num1 < 0 ) {
    //break;
  //}
  //else{
    // suma += num1;
   //}
//}
//console.log(`la suma de los numeros es: ${suma}`);

   // ==========================================
//break instrucción dentro de una instrucción switch para terminar un caso.
// ==========================================

//let fruit: string = "apple";

//switch (fruit) {
    //case "Banana":
       // console.log("Banana is good!");
        //break;
   // case "Apple":
       // console.log("Apple is tasty!");
       // break;
   // default:
        //console.log("Unknown fruit!");
//}

 // ==========================================
//Usando break con etiquetas
//
// ==========================================

bucleexterior: for (let o : number = 1; 2 <=3;  o ++){
  bucleinterior : for (let a : number = 1; a <= 3; a++ ){
    if (a ===3){
      break bucleexterior;
    }
    console.log(`o = ${o}, a = ${a} `);
  } 
}