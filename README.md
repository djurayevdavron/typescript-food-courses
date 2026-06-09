# TypeScript Homework

## About Project | Loyiha haqida

This project was built using TypeScript and consists of two main systems: Food Delivery System and Online Courses Platform.

Ushbu loyiha TypeScript yordamida yaratilgan bo'lib, Food Delivery System va Online Courses Platform qismlaridan tashkil topgan.

---

## Technologies | Texnologiyalar

* TypeScript
* JavaScript
* HTML5
* CSS3

---

## Food Delivery System | Ovqat Yetkazib Berish Tizimi

### Interface

Food interface contains the following properties:

Food interfeysi quyidagi maydonlardan iborat:

* id
* name
* price
* category
* available

### Functions | Funksiyalar

* showFoods() – Displays all foods | Barcha ovqatlarni chiqaradi
* findAvailableFoods() – Returns available foods | Mavjud ovqatlarni qaytaradi
* findFoodsByCategory(category) – Filters foods by category | Kategoriya bo'yicha filtrlaydi
* calculateTotalPrice(foodIds) – Calculates total price | Umumiy narxni hisoblaydi
* getMostExpensiveFood() – Finds the most expensive food | Eng qimmat ovqatni topadi

---

## Online Courses Platform | Online Kurslar Platformasi

### Interface

Course interface contains the following properties:

Course interfeysi quyidagi maydonlardan iborat:

* id
* title
* teacher
* students
* price? (optional)

### Functions | Funksiyalar

* showCourses() – Displays all courses | Barcha kurslarni chiqaradi
* findPopularCourses() – Returns courses with more than 100 students | 100 tadan ko'p o'quvchisi bor kurslarni qaytaradi
* calculateTotalStudents() – Calculates total students | Umumiy o'quvchilar sonini hisoblaydi
* findCourseByTeacher(teacher) – Finds courses by teacher | O'qituvchi bo'yicha kurslarni topadi
* getFreeCourses() – Returns free courses | Bepul kurslarni qaytaradi

---

## Features | Imkoniyatlar

* TypeScript Interfaces
* Arrays and Objects
* Functions with Return Types
* Optional Properties
* Boolean Values
* Responsive Frontend Design
* Food Images and Course Logos

---

## Run Project | Loyihani Ishga Tushirish

### 1. Compile TypeScript

```bash
tsc script.ts
```

### 2. Open Project

Open `index.html` in your browser or run it using Live Server.

`index.html` faylini brauzerda oching yoki Live Server orqali ishga tushiring.

---

## Author

**Davron Jurayev**
