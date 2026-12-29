// q(sual, variantlar, düzgün variantın indeksi, izah)
const q = (text, options, answer, explanation) => ({ text, options, answer, explanation });

const quizzes = [
  { id: "english", title: "English", questions: [
    q("She ___ to school every day.", ["go", "goes", "going", "gone"], 1, "With he/she/it the verb takes -es."),
    q("What is the past form of 'buy'?", ["buyed", "buys", "bought", "buying"], 2, "'Buy' is irregular: buy, bought, bought."),
    q("I have lived here ___ 2020.", ["since", "for", "from", "at"], 0, "'Since' is used with a starting point."),
    q("Choose the opposite of 'expensive'.", ["rich", "cheap", "heavy", "large"], 1, "'Cheap' means low in price."),
    q("This is ___ apple.", ["a", "the", "an", "no article"], 2, "Use 'an' before a vowel sound."),
  ]},
  { id: "csharp", title: "C#", questions: [
    q("Which type stores whole numbers?", ["string", "bool", "int", "double"], 2, "int holds integers."),
    q("Which keyword creates an object?", ["new", "make", "create", "object"], 0, "new creates an instance."),
    q("How do you print to the console?", ["print()", "Console.WriteLine()", "echo()", "printf()"], 1, "Console.WriteLine writes a line."),
    q("Which symbol means inheritance in a class declaration?", ["->", "=>", "::", ":"], 3, "Example: class Dog : Animal."),
    q("Which collection can grow in size?", ["array", "List<T>", "const", "enum"], 1, "List<T> resizes automatically."),
  ]},
  { id: "math", title: "Math", questions: [
    q("A train passes a platform in 36 seconds and a man standing on it in 20 seconds. Its speed is 54 km/hr. What is the length of the platform?", ["120 m", "240 m", "300 m", "None of these"], 1, "Speed is 15 m/s. Train = 15×20 = 300 m. Platform = 15×36 − 300 = 240 m."),
    q("What is 15% of 200?", ["15", "20", "30", "35"], 2, "200 × 0.15 = 30."),
    q("Solve: 2x + 6 = 14", ["x = 4", "x = 5", "x = 8", "x = 10"], 0, "2x = 8, so x = 4."),
    q("What is 7 × 8?", ["54", "56", "64", "48"], 1, "7 × 8 = 56."),
    q("Area of a 5 × 9 rectangle?", ["14", "28", "40", "45"], 3, "Area = width × height = 45."),
  ]},
];

export default quizzes;