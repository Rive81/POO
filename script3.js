let a = [8,2,3];
console.log(a[1]);
let b = {
    dato1: 3,
    "dato 2": true,
    "dato3": "Hola",
    dato4:[true,34, {a:6, b:345}],
    dato5:{b:45, c:"Davinia", array:[0,0,1,]},

};
console.log(b["dato1"]);
console.log(b.dato1);
console.log(b["dato 2"]);
console.log(b.dato3);
b.dato3 = "AdiÃ³s";
console.log(b.dato3);
console.log(b.dato4[2].a);
console.log(b.dato5.c);


console.log(c3.rojo);
console.log(c3.verde);
console.log(c2.arrayColores[0].rojo);

let i = 0;
/*while(){
    if(c1.arrayColores[i].nombreColor=="rojo"){
        console.log();
    }
    
}*/
console.log(c1.arrayColores[0].valorHexadec);
console.log(c1.arrayColores[1].valorHexadec);
console.log(c1.arrayColores[2].valorHexadec);
