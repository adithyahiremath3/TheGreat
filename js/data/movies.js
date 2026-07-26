// Offline movie database. Add ~600 per genre for full coverage.
// Format: {title, language, genre, year}
const MOVIES_DATA = {
  action: [
    {title:"Baahubali 2", language:"Telugu", genre:"action", year:2017},
    {title:"KGF Chapter 2", language:"Kannada", genre:"action", year:2022},
    {title:"War", language:"Hindi", genre:"action", year:2019},
    {title:"John Wick", language:"English", genre:"action", year:2014},
    {title:"Vikram", language:"Tamil", genre:"action", year:2022},
    {title:"Pathaan", language:"Hindi", genre:"action", year:2023},
    {title:"RRR", language:"Telugu", genre:"action", year:2022},
    {title:"Mad Max: Fury Road", language:"English", genre:"action", year:2015}
    // ... add up to 600
  ],
  comedy: [
    {title:"3 Idiots", language:"Hindi", genre:"comedy", year:2009},
    {title:"Hera Pheri", language:"Hindi", genre:"comedy", year:2000},
    {title:"Chupke Chupke", language:"Hindi", genre:"comedy", year:1975},
    {title:"The Hangover", language:"English", genre:"comedy", year:2009},
    {title:"Andaz Apna Apna", language:"Hindi", genre:"comedy", year:1994},
    {title:"F2: Fun and Frustration", language:"Telugu", genre:"comedy", year:2019}
    // ...
  ],
  romance: [
    {title:"DDLJ", language:"Hindi", genre:"romance", year:1995},
    {title:"Jab We Met", language:"Hindi", genre:"romance", year:2007},
    {title:"Titanic", language:"English", genre:"romance", year:1997},
    {title:"The Notebook", language:"English", genre:"romance", year:2004},
    {title:"Geetha Govindam", language:"Telugu", genre:"romance", year:2018},
    {title:"Mungaru Male", language:"Kannada", genre:"romance", year:2006},
    {title:"96", language:"Tamil", genre:"romance", year:2018}
    // ...
  ],
  drama: [
    {title:"Taare Zameen Par", language:"Hindi", genre:"drama", year:2007},
    {title:"Kantara", language:"Kannada", genre:"drama", year:2022},
    {title:"The Shawshank Redemption", language:"English", genre:"drama", year:1994},
    {title:"Forrest Gump", language:"English", genre:"drama", year:1994},
    {title:"Jersey", language:"Telugu", genre:"drama", year:2019}
    // ...
  ],
  thriller: [
    {title:"Drishyam", language:"Hindi", genre:"thriller", year:2015},
    {title:"Kahaani", language:"Hindi", genre:"thriller", year:2012},
    {title:"Se7en", language:"English", genre:"thriller", year:1995},
    {title:"U-Turn", language:"Kannada", genre:"thriller", year:2016},
    {title:"HIT: The First Case", language:"Telugu", genre:"thriller", year:2020}
    // ...
  ],
  "sci-fi": [
    {title:"Interstellar", language:"English", genre:"sci-fi", year:2014},
    {title:"Inception", language:"English", genre:"sci-fi", year:2010},
    {title:"Ra.One", language:"Hindi", genre:"sci-fi", year:2011},
    {title:"2.0", language:"Tamil", genre:"sci-fi", year:2018},
    {title:"Adhipurush", language:"Hindi", genre:"sci-fi", year:2023}
    // ...
  ],
  animation: [
    {title:"Toy Story", language:"English", genre:"animation", year:1995},
    {title:"Spirited Away", language:"Japanese", genre:"animation", year:2001},
    {title:"Inside Out", language:"English", genre:"animation", year:2015},
    {title:"Frozen", language:"English", genre:"animation", year:2013}
    // ...
  ],
  adventure: [
    {title:"Zindagi Na Milegi Dobara", language:"Hindi", genre:"adventure", year:2011},
    {title:"Yeh Jawaani Hai Deewani", language:"Hindi", genre:"adventure", year:2013},
    {title:"Indiana Jones", language:"English", genre:"adventure", year:1981}
    // ...
  ],
  fantasy: [
    {title:"Harry Potter", language:"English", genre:"fantasy", year:2001},
    {title:"Lord of the Rings", language:"English", genre:"fantasy", year:2001},
    {title:"Eega", language:"Telugu", genre:"fantasy", year:2012}
    // ...
  ],
  mystery: [
    {title:"Andhadhun", language:"Hindi", genre:"mystery", year:2018},
    {title:"Talvar", language:"Hindi", genre:"mystery", year:2015},
    {title:"Gone Girl", language:"English", genre:"mystery", year:2014}
    // ...
  ],
  family: [
    {title:"Bajrangi Bhaijaan", language:"Hindi", genre:"family", year:2015},
    {title:"Hum Aapke Hain Koun", language:"Hindi", genre:"family", year:1994},
    {title:"Kabhi Khushi Kabhie Gham", language:"Hindi", genre:"family", year:2001}
    // ...
  ],
  musical: [
    {title:"Rockstar", language:"Hindi", genre:"musical", year:2011},
    {title:"Aashiqui 2", language:"Hindi", genre:"musical", year:2013},
    {title:"La La Land", language:"English", genre:"musical", year:2016}
    // ...
  ]
};