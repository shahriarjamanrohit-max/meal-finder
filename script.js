var allMeals = [];
var shownCount = 0;

function connect() {
  var mealtitle = document.getElementById("mealbox").value.trim();
  var url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${mealtitle}`;