const lengthFactors = {
    milimiter: 0.001,
    centimeter: 0.01,
    meter: 1,
    kilometer: 1000,
    inch: 0.0254,
    foot: 0.3048,
    yard: 0.9144,
    mile: 1609.34
};

const weightFactors = {
    miligram: 0.001,  
    gram: 1,           
    kilogram: 1000,    
    ounce: 28.3495,    
    pound: 453.592     
};

const toCelsius = {
    celsius: (val) => val,
    fahrenheit: (val) => (val - 32) * 5 / 9,
    kelvin: (val) => val - 273.15
};

const fromCelsius = {
    celsius: (val) => val,
    fahrenheit: (val) => (val * 9 / 5) + 32,
    kelvin: (val) => val + 273.15
};




function convert_button(convert)
{
    let unit = Number(document.getElementById("input_" + convert).value);
    let convert_from_element = document.querySelector(`input[name="${convert}_convert_from"]:checked`);
    let convert_to_element = document.querySelector(`input[name="${convert}_convert_to"]:checked`);
    let convert_from = convert_from_element ? convert_from_element.value : null;
    let convert_to = convert_to_element ? convert_to_element.value : null;
    let final_result;

    if (!convert_from || !convert_to) {
        return;
    }

    if (convert == "length")
    {
        let value_meters = unit * lengthFactors[convert_from];
        final_result = value_meters / lengthFactors[convert_to];
        let insert = document.getElementById('result_length');
        if (insert){
            insert.style.display = "inline";
            insert.innerHTML = "The result is: " + final_result + " " + convert_to;
            document.getElementById('history_length').innerHTML += `<td>${convert_from}</td> <td>${convert_to}</td> <td>${final_result}</td>`
        }
        
    }
    else if(convert == "weight")
    {
        let value_gram = unit * weightFactors[convert_from];
        final_result = value_gram/ weightFactors[convert_to];
        let insert = document.getElementById('result_weight');
        if(insert){
            insert.style.display = "inline";
            insert.innerHTML = "The result is: " + final_result + " " +  convert_to;
            document.getElementById('history_weight').innerHTML += `<td>${convert_from}</td> <td>${convert_to}</td> <td>${final_result}</td>`
        }        
    }
    else if( convert == "temperature")
    {
        let value_celsius = toCelsius[convert_from](unit);
        final_result = fromCelsius[convert_to](value_celsius);
        let insert = document.getElementById('result_temperature');
        if (insert){
            insert.style.display = "inline";
            insert.innerHTML = "The result is: " + final_result + " " + convert_to;
            document.getElementById('history_temperature').innerHTML += `<td>${convert_from}</td> <td>${convert_to}</td> <td>${final_result}</td>`
        }   
    }
}

function button_links(evt, convertor)
{
    let i, tab_content, tab_links;
    tab_content = document.getElementsByClassName("content_container");
    for(i=0; i < tab_content.length; i++){
        tab_content[i].style.display = "none";
    } 

    tab_links = document.getElementsByClassName("link_button");
    for(i=0; i < tab_links.length; i++){
        tab_links[i].className = tab_links[i].className.replace(" active", "");
    }

    document.getElementById(convertor).style.display = "block";
    evt.currentTarget.className += " active";

    let targetInput = document.getElementById("input_" + convertor);
    if (targetInput){
        targetInput.focus();
    }
    
}

document.getElementById('default_item').click()

