use("drinks_db");

/* db.drinks.insertOne({
  "name": "Mojito",
  "type": "cocktail",
  "price": 450,
  "alcohol_percent": 12,
  "volume_ml": 300,
  "ingredients": ["rum", "mint", "lime", "sugar", "soda water"],
  "is_carbonated": true
}) */

/* db.drinks.insertMany([
    {
  "name": "Espresso",
  "type": "coffee",
  "price": 180,
  "alcohol_percent": 0,
  "volume_ml": 60,
  "ingredients": ["coffee beans", "water"],
  "is_hot": true
},
{
  "name": "Whiskey Sour",
  "type": "cocktail",
  "price": 520,
  "alcohol_percent": 20,
  "volume_ml": 250,
  "ingredients": ["whiskey", "lemon juice", "sugar syrup", "egg white"],
  "is_carbonated": false
},
{
  "name": "Green Tea",
  "type": "tea",
  "price": 200,
  "alcohol_percent": 0,
  "volume_ml": 300,
  "ingredients": ["green tea leaves", "water"],
  "is_hot": true
},
{
  "name": "IPA Craft Beer",
  "type": "beer",
  "price": 350,
  "alcohol_percent": 6.5,
  "volume_ml": 500,
  "ingredients": ["barley", "hops", "yeast", "water"],
  "is_carbonated": true
},
{
  "name": "Mango Smoothie",
  "type": "smoothie",
  "price": 400,
  "alcohol_percent": 0,
  "volume_ml": 400,
  "ingredients": ["mango", "milk", "ice", "honey"],
  "is_vegan": false
}
]); */

// 1). Выведите самый дорогой напиток:
db.drinks.find({},{_id:0}).sort({price:-1}).limit(1);

// 2). Выведите топ три самых дешевых напитка:
db.drinks.find({},{_id:0}).sort({price:1}).limit(3);

// 3). Выведите название самого крепкого напитка:
db.drinks.find({},{name:1,_id:0}).sort({alcohol_percent:-1}).limit(1);

// 4). Получите название напитков, в которых присутсвует искомый тег:
db.drinks.find({tags:"carbonated"},{name:1,tags:1,_id:0});



