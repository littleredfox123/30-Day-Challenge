const score = Number(prompt("Enter your Score:"));
if (score>=70){
    console.log("Grade A");
}
else if(score>=60){
    console.log("Grade B!");
} else if(score>=50){
    console.log("Grade C! Do Better!")
}
else{
    console.log("Keep Practising");
}