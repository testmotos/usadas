document.getElementById("myBtnPriminusa").addEventListener("click", calprimin)
document.getElementById("numero2").addEventListener("keydown",teclaEnter02);

function teclaEnter02(e){
    (e.key==="Enter") && calprimin()
}

function calprimin(){

    let num1, num2, primin, saldo, saldo1, precio, resctres, rescseis, rescdoce, rescdocho, rescvcuatro;
    
    num1 = document.getElementById('numero1').value;
    num2 = document.getElementById('numero2').value;
    precio = (parseFloat (num1)).toFixed(2);

    saldo1 = parseFloat(num1) - parseFloat(num2)

    if (num1 == "" || num1 <= "0") {
        
      //alert("Para calcular prima minima ingrese el precio de la motocicleta.....!")
      document.getElementById("numero2").value = "";
      document.getElementById("numero1").value = "";
      document.getElementById("numero1").focus();
        
    } else if (num2 =="") {

        //alert("Ingrese el valor de una prima minima.....!")
        document.getElementById("numero2").focus();

    } else if (num2 < "0") {

        //alert("La prima minima no puede ser menor a cero.....!")
        document.getElementById("numero2").value = "";
        document.getElementById("numero2").focus();

    } else if (saldo1 <= "0") {

        //alert("Su saldo es igual o menor a cero no se puede realizar un plan de pago.....!")
        document.getElementById("numero2").focus();
    
    } else {

        document.querySelector('.titulo-pago').style.display = 'block';
        document.querySelector('.tabla-container').style.display = 'block';
        document.querySelector('.input-grupo2').style.display = 'block';
        document.querySelector('.input-grupo3').style.display = 'flex';


        primin = (parseFloat(num2) + 10).toFixed(2);
        saldo = (parseFloat(num1) - parseFloat(num2)).toFixed(2);

        document.getElementById("lblprima").innerHTML= "Prima minima + papeleo";
        document.getElementById("lbltoprima1").innerHTML= "$" + primin;
        document.getElementById("lblsaldo").innerHTML= "Saldo $" + saldo;
        document.getElementById("lblpreciomo1").innerHTML= "Precio de la motocicleta $" + precio;

        rescseis = (((saldo1 * 0.04) * 6 + saldo1) / 6).toFixed(2)
        rescdoce = (((saldo1 * 0.04) * 12 + saldo1) / 12).toFixed(2)
        rescdocho = (((saldo1 * 0.04) * 18 + saldo1) / 18).toFixed(2)
        rescvcuatro = (((saldo1 * 0.04) * 24 + saldo1) / 24).toFixed(2)

        document.getElementById("lblCuota_06").innerHTML= "$" + rescseis;
        document.getElementById("lblCuota_12").innerHTML= "$" + rescdoce;
        document.getElementById("lblCuota_18").innerHTML= "$" + rescdocho;
        document.getElementById("lblCuota_24").innerHTML= "$" + rescvcuatro;

        const bodyElement = document.body;
        bodyElement.style.padding = "1rem";
    }         
}
