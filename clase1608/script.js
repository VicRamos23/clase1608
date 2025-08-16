const suma=(num1, num2)=>num1+num2;

function calcularSuma(){
    const valor1=Number(document.getElementById("num1").value);
    const valor2=Number(document.getElementById("num2").value);
    document.getElementById("resultado").innerHTML="La suma es "+suma(valor1,valor2);
}

const cuadrado=(num1)=>num1*num1; 

function calcularCuadrado(){
    const valor1=Number(document.getElementById("num1").value);
    document.getElementById("resultado").innerHTML="El cudrado es "+cuadrado(valor1);
}

const cuadrado2=(num1)=>{
    const valor1=Number(document.getElementById("num1").value);
    const resultado=valor1*valor1;
    document.getElementById("resultado").innerHTML=`El cuadrado es ${resultado}`;
}

//+++++++++Función flecha para número 2 Par
const num2Par=()=>{
    const valor2=Number(document.getElementById("num2").value);
    if((valor2%2)==0){
        document.getElementById('resultado').innerHTML=`El número ${valor2} es par`;
    }else{
        document.getElementById('resultado').innerHTML=`El número ${valor2} es impar`;
    }
}