var userName = ""

for(  var i = 0   ;  i < 20    ; i++    ){

if(i % 2 === 0){
    userName += '<h1 id=""  class="dark" > route </h1>'
} else{
    userName += '<h1 id=""  class="light" > route </h1>'
}


}

document.getElementById("demo").innerHTML =userName
console.log(userName);