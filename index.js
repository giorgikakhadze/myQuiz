const h3 = document.querySelector(".h3");
const input = document.querySelector(".input");
const btn = document.querySelector(".button");
const ul = document.querySelector(".ul");
const reset = document.querySelector(".reset")


  
  
  h3.textContent = "რამდენი წლის ვარ?";
  let sav = localStorage.getItem("savem")
    if(sav){
      ul.innerHTML = sav;
    }
  btn.addEventListener("click", () =>{
    let value = input.value
    let li = document.createElement("li")
    if(h3.textContent === "რამდენი წლის ვარ?"){
        if(value === "21"){
          li.innerHTML = value;
          h3.textContent = "სად ვცხოვრობ?"
          input.value = ""
          localStorage.setItem("saveme", "20")
        }else{
          li.innerHTML = "არასწორია!!"
          h3.textContent = "სად ვცხოვრობ?"
          input.value = ""
        }
    }
    else if(h3.textContent === "სად ვცხოვრობ?"){
        if(value === "ბათუმი" || value === "ბათუმში"){
         li.innerHTML = value;
         h3.textContent = "რომელი ფერი მომწონს?"
         input.value = ""
        }else{
         li.innerHTML = "არასწორია!!"
         h3.textContent = "რომელი ფერი მომწონს?"
         input.value = ""
        }
    }
    else if(h3.textContent === "რომელი ფერი მომწონს?"){
        if(value === "შავი" || value === "თეთრი"){
         li.innerHTML = value;
         h3.textContent = "რისი გაკეთება მიყვარს თავისუფალ დროს?";
         input.value = ""
        }else{
         li.innerHTML = "არასწორია!! კიდევ შეცდი ბრროოო";
         h3.textContent = "რისი გაკეთება მიყვარს თავისუფალ დროს?";
         input.value = ""
        }
    }
    else if(h3.textContent === "რისი გაკეთება მიყვარს თავისუფალ დროს?"){
        if(value === "ფილმების ყურება" || value === "ფილმის ყურება"){
           li.innerHTML = value;
           h3.textContent = "რომელი ტრანსპორტი მომწონს?"
           input.value = ""
        }else{
          li.innerHTML = "არასწორია ბროოო"
          h3.textContent = "რომელი ტრანსპორტი მომწონს?"
          input.value = ""  
        }
    }
    else if(h3.textContent === "რომელი ტრანსპორტი მომწონს?"){
        if(value === "მოტოები" || value === "მოტო"){
            li.innerHTML = value;
            h3.textContent = "მითხარი გიყვარვარ თუ არა? დდ";
            input.value = ""
        }else{
             h3.textContent = "მითხარი გიყვარვარ თუ არა? დდ";
            li.innerHTML = "არასწორია მეზიზღება ეგ ტრანსპორტი პრავას ვერ ვაბარებ !!"
            input.value = ""
        }
    }
    else if( h3.textContent === "მითხარი გიყვარვარ თუ არა? დდ"){
        if(value === "კი" || value === "მიყვარხარ" || value === "კი მიყვარხარ"){
            li.innerHTML = "მეც მიყვარხარ";
            h3.textContent = "გილოცავ უგულო არხარ დდ"
            input.value = ""
        }else{
             li.innerHTML = "არც მე";
             h3.textContent = "შენ გული არ გქონია დდ";
             input.value = ""
        }
    }
      
      if (li.innerHTML !== "") {
        ul.appendChild(li);
        
        localStorage.setItem("savem", ul.innerHTML);
    }
  })

  reset.addEventListener("click",() =>{
    localStorage.clear()
    ul.innerHTML = ""
  })




  








  



