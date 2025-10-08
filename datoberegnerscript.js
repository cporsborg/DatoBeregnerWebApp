function myFunction() {
  var x = new Date(document.getElementById("dato1_input").value);
  var y = new Date(document.getElementById("dato2_input").value);

  var Difference_In_Time = y.getTime() - x.getTime();
  var Difference_In_Days = Difference_In_Time / (1000 * 3600 * 24);
  
  if (Difference_In_Days > 0){
  document.getElementById("result").innerHTML = "Du har levet i " + Difference_In_Days + " dage";
  }
  else if (Difference_In_Days == 0){
  document.getElementById("result").innerHTML = "Du skal indtaste to forskellige datoer";
  }
  else if (Difference_In_Days < 0){
  document.getElementById("result").innerHTML = "Den er hel gal, klaphat";
  }
  }


