interface Food {
  id: number;
  name: string;
  price: number;
  category: string;
  available: boolean;
  image: string;
}

interface Course {
  id: number;
  title: string;
  teacher: string;
  students: number;
  image: string;
  price?: number;
}

const foods: Food[] = [
  {
    id: 1,
    name: "Burger",
    price: 25000,
    category: "Fast Food",
    available: true,
    image: "./images/burger.jpg",
  },
  {
    id: 2,
    name: "Lavash",
    price: 30000,
    category: "Fast Food",
    available: true,
    image: "./images/lavash.jpg",
  },
  {
    id: 3,
    name: "Pizza",
    price: 70000,
    category: "Italian",
    available: false,
    image: "./images/pizza.jpg",
  },
  {
    id: 4,
    name: "Sushi",
    price: 90000,
    category: "Japanese",
    available: true,
    image: "./images/sushi.jpg",
  },
  {
    id: 5,
    name: "Osh",
    price: 35000,
    category: "National",
    available: true,
    image: "./images/osh.jpg",
  },
  {
    id: 6,
    name: "Manti",
    price: 28000,
    category: "National",
    available: false,
    image: "./images/manti.jpg",
  },
];

const courses: Course[] = [
  {
    id: 1,
    title: "TypeScript",
    teacher: "Aziz",
    students: 120,
    price: 200000,
    image: "./images/typescript.png",
  },
  {
    id: 2,
    title: "NodeJS",
    teacher: "Nodirbek",
    students: 90,
    price: 250000,
    image: "./images/nodejs.png",
  },
  {
    id: 3,
    title: "React",
    teacher: "Sanjar",
    students: 180,
    price: 300000,
    image: "./images/react.png",
  },
  {
    id: 4,
    title: "HTML & CSS",
    teacher: "Sardor",
    students: 250,
    image: "./images/html css.jpg",
  },
  {
    id: 5,
    title: "Git & GitHub",
    teacher: "Jasur",
    students: 75,
    image: "./images/github.jpg",
  },
];


// FOOD FUNCTIONS/Food funksiyalari qismi

function showFoods(): Food[] {
  return foods;
}
function findAvailableFoods(): Food[] {
  return foods.filter(food => food.available);
}
function findFoodsByCategory(category: string): Food[] {
  return foods.filter(food => food.category === category);
}

function calculateTotalPrice(foodIds: number[]): number {
  return foods
    .filter(food => foodIds.includes(food.id))
    .reduce((sum, food) => sum + food.price, 0);
}

function getMostExpensiveFood(): Food {
  return foods.reduce((max, food) =>
    food.price > max.price ? food : max
  );
}


// COURSE FUNCTIONS/Kurs funksiyalari qismi

function showCourses(): Course[] {
  return courses;
}
function findPopularCourses(): Course[] {
  return courses.filter(course => course.students > 100);
}
function calculateTotalStudents(): number {
  return courses.reduce(
    (sum, course) => sum + course.students,
    0
  );
}
function findCourseByTeacher(teacher: string): Course[] {
  return courses.filter(
    course =>
      course.teacher.toLowerCase() ===
      teacher.toLowerCase()
  );
}

function getFreeCourses(): Course[] {
  return courses.filter(
    course => course.price === undefined
  );
}


// FRONTEND/Frontend qismi
const content = document.getElementById("content") as HTMLDivElement;

function renderFoods(foodList: Food[]): void {
  content.innerHTML = foodList
    .map(
      food => `
      <div class="card food-card">
        <img src="${food.image}" alt="${food.name}">
        <h3>${food.name}</h3>
        <p><strong>Price:</strong> ${food.price} so'm</p>
        <p><strong>Category:</strong> ${food.category}</p>
        <p class="${food.available ? "available" : "not-available"}">
            Status: ${food.available ? "Available" : "Not Available"}
        </p>
      </div>
    `
    )
    .join("");
}

function renderCourses(courseList: Course[]): void {
  content.innerHTML = courseList
    .map(
      course => `
      <div class="card course-card">
        <img src="${course.image}" alt="${course.title}">
        <h3>${course.title}</h3>
        <p><strong>Teacher:</strong> ${course.teacher}</p>
        <p><strong>Students:</strong> ${course.students}</p>
        <p>
          <strong>Price:</strong>
          ${course.price ? course.price + " so'm" : "Free"}
        </p>
      </div>
    `
    )
    .join("");
}


// BUTTON EVENTS/Button hodisalari qismi
document.getElementById("showTask")?.addEventListener("click", () => {
  content.innerHTML = `
    <div class="task-card">
      <h2>1-Vazifa: Ovqat Yetkazib Berish Tizimi</h2>

      <p>
        TypeScript yordamida ovqat yetkazib berish tizimini yarating.
      </p>

      <h3>Interface yarating:</h3>

      <p>
        Food interface quyidagi maydonlardan iborat bo'lsin:
      </p>

      <ul>
        <li>id</li>
        <li>name</li>
        <li>price</li>
        <li>category</li>
        <li>available</li>
      </ul>

      <h3>Talablar:</h3>

      <p>Kamida 6 ta ovqatdan iborat array yarating.</p>

      <h3>Functionlar:</h3>

      <ol>
        <li>showFoods() – barcha ovqatlarni chiqarsin.</li>
        <li>findAvailableFoods() – faqat mavjud ovqatlarni qaytarsin.</li>
        <li>findFoodsByCategory(category) – berilgan kategoriya bo'yicha ovqatlarni qaytarsin.</li>
        <li>calculateTotalPrice(foodIds) – tanlangan ovqatlarning umumiy narxini hisoblasin.</li>
        <li>getMostExpensiveFood() – eng qimmat ovqatni topsin.</li>
      </ol>

      <h3>Majburiy:</h3>

      <ul>
        <li>interface</li>
        <li>array</li>
        <li>object</li>
        <li>function</li>
        <li>return type</li>
        <li>boolean</li>
      </ul>

      <hr>

      <h2>2-Vazifa: Online Kurslar Platformasi</h2>

      <p>
        TypeScript yordamida online kurslar tizimini yarating.
      </p>

      <h3>Interface yarating:</h3>

      <p>
        Course interface quyidagi maydonlardan iborat bo'lsin:
      </p>

      <ul>
        <li>id</li>
        <li>title</li>
        <li>teacher</li>
        <li>students</li>
        <li>price? (ixtiyoriy)</li>
      </ul>

      <h3>Talablar:</h3>

      <p>Kamida 5 ta kursdan iborat array yarating.</p>

      <h3>Functionlar:</h3>

      <ol>
        <li>showCourses() – barcha kurslarni chiqarsin.</li>
        <li>findPopularCourses() – 100 tadan ko'p o'quvchisi bor kurslarni qaytarsin.</li>
        <li>calculateTotalStudents() – barcha kurslardagi o'quvchilar sonini hisoblasin.</li>
        <li>findCourseByTeacher(teacher) – o'qituvchi nomi bo'yicha kurslarni topsin.</li>
        <li>getFreeCourses() – narxi ko'rsatilmagan kurslarni qaytarsin.</li>
      </ol>

      <h3>Majburiy:</h3>

      <ul>
        <li>interface</li>
        <li>optional property</li>
        <li>array</li>
        <li>object</li>
        <li>function</li>
      </ul>

    </div>
  `;
});
document.getElementById("showFoods")?.addEventListener("click", () => {
  renderFoods(showFoods());
});
document.getElementById("showCourses")?.addEventListener("click", () => {
  renderCourses(showCourses());
});


// Natijalarni tekshirish qismi
console.log(showFoods());
console.log(findAvailableFoods());
console.log(findFoodsByCategory("National"));
console.log(calculateTotalPrice([1, 2, 5]));
console.log(getMostExpensiveFood());

console.log(showCourses());
console.log(findPopularCourses());
console.log(calculateTotalStudents());
console.log(findCourseByTeacher("Sardor"));
console.log(getFreeCourses());
