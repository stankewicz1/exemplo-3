function mikey() {
            let nomeUser = document.getElementById("chuva").value;
            console.log(nomeUser);
            if(nomeUser<12 ){
                console.log ("Você é uma criança.");
                alert("Você é uma criança.");
            }
             else if (nomeUser<18){
                console.log ("Você é um adolescente.");
                alert("Você é um adolescente.");
            }
                
             else if(nomeUser < 60){
                console.log("Voce é um adulto.");
                alert("Voce é um adulto.");
            }
            else{
                console.log("vc é um idoso");
                alert("vc é um idoso");
            }
        } 
function calculadora() {
    let num1 = parseInt(document.getElementById("num1").value);
    console.log(num1);
    let num2 = parseInt(document.getElementById("num2").value);
    console.log(num2);
    let resultado = num1 + num2 ;
    console.log( num1+num2);
    
    document.getElementById("resultado").innerText= "Resultado:" + resultado;

    document.getElementById("img1").innerHTML = '<img src="https://portais.univasf.edu.br/programadegestao/imagens/icon-whatsapp.png/@@images/image.png"> ';

    }
function luva(){
    let numero1 = document.getElementById("num1").value;
    console.log(numero1);

    if (numero1%2 == 0 ){
        document.getElementById("resultado").innerText ="Par";
        document.getElementById("img2").innerHTML ='<img src="https://png.pngtree.com/png-clipart/20231025/original/pngtree-wildcat-strays-and-jumps-around-tail-photo-png-image_13424925.png" style="width:500px;" >  <img src="https://media.tenor.com/GNBzgbKe2OEAAAAm/%D0%BA%D1%83%D0%B4%D0%B5%D0%BB%D1%8F%D1%87%D1%83%D1%80%D0%BA%D0%B0.webp" style="width:500px;" > <img src="https://png.pngtree.com/png-clipart/20231118/original/pngtree-happy-cartoon-emoji-with-smile-face-png-image_13623002.png" style="width:500px;">';
    }
    else {
    document.getElementById("resultado").innerText="IMPAR";
    document.getElementById("img2").innerHTML='<img src="https://png.pngtree.com/png-vector/20230905/ourmid/pngtree-cat-play-cats-background-png-image_9222451.png " ><img src="https://img2.lovecell.com.br/80b4299a7cb892fb99fd5c1ba64265078ba5b269009cb0eb71d8878dfe8d74a5.webp"> <img src="https://png.pngtree.com/png-clipart/20240927/original/pngtree-sad-emoji-png-image_16109987.png" style="width:500px;">';
    
    }
}

