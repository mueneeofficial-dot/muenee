import { Menu } from "@/lib/menu";

export const drinkMenus: Menu[] = [
  {
    id: "thai-milk-tea",
    name: "ชาไทยเย็น",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 45,
    time: "5 นาที",
    sweetness: "หวาน",
    calories: 220,
    difficulty: "ง่าย",
    tags: ["ชาไทย", "เย็น", "หวาน"],
    favorite: false,
    ingredients: ["ชาไทย", "นมข้นหวาน", "นมสด", "น้ำแข็ง"],
    recipe: [
      "ชงชาไทยด้วยน้ำร้อน",
      "เติมนมข้นหวานและนมสด",
      "คนให้เข้ากัน",
      "เทใส่น้ำแข็ง",
      "พร้อมเสิร์ฟ",
    ],
  },

  {
    id: "iced-coffee",
    name: "กาแฟเย็น",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 50,
    time: "5 นาที",
    sweetness: "หวาน",
    calories: 180,
    difficulty: "ง่าย",
    tags: ["กาแฟ", "เย็น", "คาเฟอีน"],
    favorite: false,
    ingredients: ["กาแฟ", "นมสด", "นมข้นหวาน", "น้ำแข็ง"],
    recipe: [
      "ชงกาแฟให้เข้มข้น",
      "เติมนมและความหวานตามชอบ",
      "เทใส่น้ำแข็ง",
      "พร้อมดื่ม",
    ],
  },

  {
    id: "green-tea-latte",
    name: "ชาเขียวเย็น",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 50,
    time: "5 นาที",
    sweetness: "หวาน",
    calories: 200,
    difficulty: "ง่าย",
    tags: ["ชาเขียว", "นม", "หวาน"],
    favorite: false,
    ingredients: ["ผงชาเขียว", "นมสด", "นมข้นหวาน", "น้ำแข็ง"],
    recipe: [
      "ชงชาเขียว",
      "เติมนมสด",
      "เติมความหวาน",
      "ใส่น้ำแข็ง",
    ],
  },

  {
    id: "iced-cocoa",
    name: "โกโก้เย็น",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 55,
    time: "5 นาที",
    sweetness: "หวาน",
    calories: 250,
    difficulty: "ง่าย",
    tags: ["โกโก้", "นม", "หวาน"],
    favorite: false,
    ingredients: ["ผงโกโก้", "นมสด", "นมข้นหวาน", "น้ำแข็ง"],
    recipe: [
      "ละลายผงโกโก้",
      "เติมนม",
      "คนให้เข้ากัน",
      "ใส่น้ำแข็ง",
    ],
  },

  {
    id: "iced-americano",
    name: "อเมริกาโน่เย็น",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 60,
    time: "5 นาที",
    sweetness: "ไม่หวาน",
    calories: 20,
    difficulty: "ง่าย",
    tags: ["กาแฟ", "ไม่หวาน", "สุขภาพ"],
    favorite: false,
    ingredients: ["กาแฟเอสเปรสโซ", "น้ำเย็น", "น้ำแข็ง"],
    recipe: [
      "ชงกาแฟ",
      "เติมน้ำเย็น",
      "ใส่น้ำแข็ง",
    ],
  },

  {
    id: "thai-lemon-tea-honey",
    name: "ชามะนาว",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 45,
    time: "5 นาที",
    sweetness: "หวาน",
    calories: 120,
    difficulty: "ง่าย",
    tags: ["ชา", "มะนาว", "สดชื่น"],
    favorite: false,
    ingredients: ["ชา", "มะนาว", "น้ำเชื่อม", "น้ำแข็ง"],
    recipe: [
      "ชงชา",
      "เติมน้ำมะนาว",
      "เติมน้ำเชื่อม",
      "ใส่น้ำแข็ง",
    ],
  },

  {
    id: "milk-tea-bubble",
    name: "ชานมไข่มุก",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 60,
    time: "15 นาที",
    sweetness: "หวาน",
    calories: 350,
    difficulty: "ปานกลาง",
    tags: ["ชา", "ไข่มุก", "นม"],
    favorite: false,
    ingredients: ["ชา", "นม", "ไข่มุก", "น้ำตาล"],
    recipe: [
      "ต้มไข่มุก",
      "ชงชา",
      "เติมนม",
      "ใส่ไข่มุก",
    ],
  },

  {
    id: "strawberry-smoothie",
    name: "สตรอว์เบอร์รีสมูทตี้",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 70,
    time: "10 นาที",
    sweetness: "หวาน",
    calories: 250,
    difficulty: "ง่าย",
    tags: ["สตรอว์เบอร์รี", "ผลไม้", "ปั่น"],
    favorite: false,
    ingredients: ["สตรอว์เบอร์รี", "นมสด", "น้ำแข็ง", "น้ำเชื่อม"],
    recipe: [
      "ล้างสตรอว์เบอร์รี",
      "ใส่ส่วนผสมลงเครื่องปั่น",
      "ปั่นจนละเอียด",
      "เทใส่แก้ว",
    ],
  },

  {
    id: "watermelon-smoothie",
    name: "แตงโมปั่น",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 50,
    time: "10 นาที",
    sweetness: "หวาน",
    calories: 150,
    difficulty: "ง่าย",
    tags: ["แตงโม", "ผลไม้", "สดชื่น"],
    favorite: false,
    ingredients: ["แตงโม", "น้ำแข็ง", "น้ำเชื่อม"],
    recipe: [
      "หั่นแตงโม",
      "ใส่เครื่องปั่น",
      "ปั่นให้ละเอียด",
    ],
  },

  {
    id: "orange-juice",
    name: "น้ำส้มคั้น",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 50,
    time: "10 นาที",
    sweetness: "หวานธรรมชาติ",
    calories: 130,
    difficulty: "ง่าย",
    tags: ["ส้ม", "ผลไม้", "วิตามิน"],
    favorite: false,
    ingredients: ["ส้มสด", "น้ำแข็ง"],
    recipe: [
      "คั้นน้ำส้ม",
      "กรองเมล็ดออก",
      "เติมน้ำแข็ง",
    ],
  },

  {
    id: "lime-soda",
    name: "มะนาวโซดา",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 45,
    time: "5 นาที",
    sweetness: "หวาน",
    calories: 80,
    difficulty: "ง่าย",
    tags: ["มะนาว", "โซดา", "สดชื่น"],
    favorite: false,
    ingredients: ["น้ำมะนาว", "โซดา", "น้ำเชื่อม", "น้ำแข็ง"],
    recipe: [
      "ผสมน้ำมะนาว",
      "เติมน้ำเชื่อม",
      "เติมโซดา",
      "ใส่น้ำแข็ง",
    ],
  },

  {
    id: "honey-lemon",
    name: "น้ำผึ้งมะนาว",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 55,
    time: "5 นาที",
    sweetness: "หวาน",
    calories: 100,
    difficulty: "ง่าย",
    tags: ["น้ำผึ้ง", "มะนาว", "สุขภาพ"],
    favorite: false,
    ingredients: ["น้ำผึ้ง", "มะนาว", "น้ำอุ่น"],
    recipe: [
      "ผสมน้ำผึ้ง",
      "เติมน้ำมะนาว",
      "คนให้เข้ากัน",
    ],
  },

  {
    id: "fresh-milk",
    name: "นมสดเย็น",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 45,
    time: "5 นาที",
    sweetness: "หวาน",
    calories: 180,
    difficulty: "ง่าย",
    tags: ["นม", "เย็น", "หวาน"],
    favorite: false,
    ingredients: ["นมสด", "น้ำแข็ง", "น้ำเชื่อม"],
    recipe: [
      "เทนมสด",
      "เติมความหวาน",
      "ใส่น้ำแข็ง",
    ],
  },

  {
    id: "matcha-latte",
    name: "มัทฉะลาเต้",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 75,
    time: "10 นาที",
    sweetness: "หวาน",
    calories: 220,
    difficulty: "ปานกลาง",
    tags: ["มัทฉะ", "ชาเขียว", "นม"],
    favorite: false,
    ingredients: ["ผงมัทฉะ", "นมสด", "น้ำแข็ง"],
    recipe: [
      "ละลายผงมัทฉะ",
      "เติมนมสด",
      "ใส่น้ำแข็ง",
    ],
  },

  {
    id: "banana-milk-smoothie",
    name: "กล้วยปั่นนมสด",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 60,
    time: "10 นาที",
    sweetness: "หวาน",
    calories: 280,
    difficulty: "ง่าย",
    tags: ["กล้วย", "นม", "ปั่น"],
    favorite: false,
    ingredients: ["กล้วย", "นมสด", "น้ำแข็ง"],
    recipe: [
      "หั่นกล้วย",
      "ใส่เครื่องปั่น",
      "เติมนม",
      "ปั่นจนละเอียด",
    ],
  },

  {
    id: "chocolate-frappe",
    name: "ช็อกโกแลตปั่น",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 70,
    time: "10 นาที",
    sweetness: "หวาน",
    calories: 350,
    difficulty: "ง่าย",
    tags: ["ช็อกโกแลต", "นม", "ปั่น"],
    favorite: false,
    ingredients: ["ผงช็อกโกแลต", "นม", "น้ำแข็ง"],
    recipe: [
      "ผสมช็อกโกแลต",
      "เติมนม",
      "ปั่นรวมกัน",
    ],
  },

  {
    id: "fresh-coconut-water",
    name: "น้ำมะพร้าวสด",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 50,
    time: "5 นาที",
    sweetness: "หวานธรรมชาติ",
    calories: 90,
    difficulty: "ง่าย",
    tags: ["มะพร้าว", "ธรรมชาติ", "สดชื่น"],
    favorite: false,
    ingredients: ["น้ำมะพร้าว", "เนื้อมะพร้าว", "น้ำแข็ง"],
    recipe: [
      "เปิดมะพร้าว",
      "เทน้ำมะพร้าว",
      "เติมน้ำแข็ง",
    ],
  },

  {
    id: "passionfruit-soda",
    name: "เสาวรสโซดา",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 55,
    time: "5 นาที",
    sweetness: "หวาน",
    calories: 100,
    difficulty: "ง่าย",
    tags: ["เสาวรส", "โซดา", "สดชื่น"],
    favorite: false,
    ingredients: ["น้ำเสาวรส", "โซดา", "น้ำแข็ง", "น้ำเชื่อม"],
    recipe: [
      "ผสมน้ำเสาวรส",
      "เติมน้ำเชื่อม",
      "เติมโซดา",
      "ใส่น้ำแข็ง",
    ],
  },

  {
    id: "peach-iced-tea",
    name: "ชาพีช",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 60,
    time: "5 นาที",
    sweetness: "หวาน",
    calories: 140,
    difficulty: "ง่าย",
    tags: ["ชา", "พีช", "ผลไม้"],
    favorite: false,
    ingredients: ["ชาดำ", "น้ำพีช", "น้ำแข็ง"],
    recipe: [
      "ชงชา",
      "เติมน้ำพีช",
      "ใส่น้ำแข็ง",
    ],
  },

  {
    id: "milk-honey",
    name: "นมสดน้ำผึ้ง",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 55,
    time: "5 นาที",
    sweetness: "หวาน",
    calories: 220,
    difficulty: "ง่าย",
    tags: ["นม", "น้ำผึ้ง", "หวาน"],
    favorite: false,
    ingredients: ["นมสด", "น้ำผึ้ง", "น้ำแข็ง"],
    recipe: [
      "เทนมสด",
      "เติมน้ำผึ้ง",
      "คนให้เข้ากัน",
      "ใส่น้ำแข็ง",
    ],
  },

  {
    id: "thai-herbal-drink",
    name: "น้ำเก๊กฮวย",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 40,
    time: "20 นาที",
    sweetness: "หวาน",
    calories: 120,
    difficulty: "ง่าย",
    tags: ["สมุนไพร", "เก๊กฮวย", "เย็น"],
    favorite: false,
    ingredients: ["ดอกเก๊กฮวย", "น้ำตาล", "น้ำแข็ง"],
    recipe: [
      "ต้มดอกเก๊กฮวย",
      "กรองน้ำ",
      "เติมน้ำตาล",
      "แช่เย็น",
    ],
  },

  {
    id: "roselle-juice",
    name: "น้ำกระเจี๊ยบ",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 40,
    time: "20 นาที",
    sweetness: "หวาน",
    calories: 130,
    difficulty: "ง่าย",
    tags: ["สมุนไพร", "กระเจี๊ยบ", "หวาน"],
    favorite: false,
    ingredients: ["ดอกกระเจี๊ยบ", "น้ำตาล", "น้ำแข็ง"],
    recipe: [
      "ต้มกระเจี๊ยบ",
      "กรองน้ำ",
      "เติมน้ำตาล",
    ],
  },

  {
    id: "soy-milk",
    name: "น้ำเต้าหู้",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 35,
    time: "15 นาที",
    sweetness: "หวาน",
    calories: 150,
    difficulty: "ปานกลาง",
    tags: ["ถั่วเหลือง", "สุขภาพ", "ร้อน"],
    favorite: false,
    ingredients: ["ถั่วเหลือง", "น้ำตาล"],
    recipe: [
      "บดถั่วเหลือง",
      "ต้มให้สุก",
      "กรองน้ำ",
    ],
  },

  {
    id: "black-coffee",
    name: "โอเลี้ยง",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 40,
    time: "5 นาที",
    sweetness: "หวาน",
    calories: 80,
    difficulty: "ง่าย",
    tags: ["กาแฟ", "ไทย", "เย็น"],
    favorite: false,
    ingredients: ["กาแฟโบราณ", "น้ำตาล", "น้ำแข็ง"],
    recipe: [
      "ชงกาแฟ",
      "เติมน้ำตาล",
      "เทใส่น้ำแข็ง",
    ],
  },

  {
    id: "cola-ice",
    name: "น้ำอัดลมเย็น",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 30,
    time: "2 นาที",
    sweetness: "หวาน",
    calories: 140,
    difficulty: "ง่าย",
    tags: ["โซดา", "เย็น", "หวาน"],
    favorite: false,
    ingredients: ["น้ำอัดลม", "น้ำแข็ง"],
    recipe: [
      "เทน้ำอัดลม",
      "เติมน้ำแข็ง",
    ],
  },

  {
    id: "ginger-tea",
    name: "น้ำขิง",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 40,
    time: "15 นาที",
    sweetness: "หวาน",
    calories: 100,
    difficulty: "ง่าย",
    tags: ["ขิง", "สมุนไพร", "ร้อน"],
    favorite: false,
    ingredients: ["ขิง", "น้ำตาล", "น้ำ"],
    recipe: [
      "ต้มขิง",
      "กรองน้ำ",
      "เติมน้ำตาล",
    ],
  },

  {
    id: "avocado-smoothie",
    name: "อะโวคาโดปั่น",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 80,
    time: "10 นาที",
    sweetness: "หวาน",
    calories: 300,
    difficulty: "ง่าย",
    tags: ["อะโวคาโด", "สุขภาพ", "ปั่น"],
    favorite: false,
    ingredients: ["อะโวคาโด", "นมสด", "น้ำผึ้ง"],
    recipe: [
      "หั่นอะโวคาโด",
      "ใส่เครื่องปั่น",
      "เติมนม",
      "ปั่นจนละเอียด",
    ],
  },

  {
    id: "fresh-mango-smoothie",
    name: "มะม่วงปั่น",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 70,
    time: "10 นาที",
    sweetness: "หวาน",
    calories: 260,
    difficulty: "ง่าย",
    tags: ["มะม่วง", "ผลไม้", "ปั่น"],
    favorite: false,
    ingredients: ["มะม่วงสุก", "นมสด", "น้ำแข็ง"],
    recipe: [
      "หั่นมะม่วง",
      "ใส่เครื่องปั่น",
      "เติมนม",
      "ปั่นจนละเอียด",
    ],
  },

  {
    id: "lychee-juice",
    name: "น้ำลิ้นจี่",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 50,
    time: "5 นาที",
    sweetness: "หวาน",
    calories: 120,
    difficulty: "ง่าย",
    tags: ["ลิ้นจี่", "ผลไม้", "เย็น"],
    favorite: false,
    ingredients: ["ลิ้นจี่", "น้ำเชื่อม", "น้ำแข็ง"],
    recipe: [
      "เตรียมน้ำลิ้นจี่",
      "เติมน้ำแข็ง",
      "พร้อมเสิร์ฟ",
    ],
  },

  {
    id: "pineapple-juice",
    name: "น้ำสับปะรด",
    category: "เครื่องดื่ม",
    image: "/images/default-food.jpg",
    price: 45,
    time: "10 นาที",
    sweetness: "หวานธรรมชาติ",
    calories: 110,
    difficulty: "ง่าย",
    tags: ["สับปะรด", "ผลไม้", "สดชื่น"],
    favorite: false,
    ingredients: ["สับปะรด", "น้ำแข็ง"],
    recipe: [
      "หั่นสับปะรด",
      "ปั่นหรือคั้นน้ำ",
      "เติมน้ำแข็ง",
    ],
  },

  {
    id: "green-milk-tea", name: "ชาเขียวนมเย็น", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 55, time: "10 นาที", sweetness: "หวาน", calories: 210, difficulty: "ง่าย", tags: ["ชาเขียว", "นม", "เย็น"], favorite: false,
    ingredients: ["ผงชาเขียว 2 ช้อนโต๊ะ", "น้ำร้อน 180 มล.", "นมข้นหวาน 2 ช้อนโต๊ะ", "นมข้นจืด 2 ช้อนโต๊ะ", "น้ำแข็ง 1 แก้ว"],
    recipe: ["ชงผงชาเขียวกับน้ำร้อนประมาณ 4 นาที", "กรองชาให้ได้น้ำชาที่ใส", "เติมนมข้นหวานแล้วคนจนละลาย", "เติมนมข้นจืดและคนให้เข้ากัน", "เทลงบนแก้วน้ำแข็งและเสิร์ฟทันที"]
  },
  {
    id: "thai-coffee", name: "กาแฟโบราณเย็น", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 50, time: "10 นาที", sweetness: "หวาน", calories: 190, difficulty: "ง่าย", tags: ["กาแฟโบราณ", "นม", "เย็น"], favorite: false,
    ingredients: ["กาแฟโบราณบด 2 ช้อนโต๊ะ", "น้ำร้อน 180 มล.", "น้ำตาล 1 ช้อนโต๊ะ", "นมข้นหวาน 1 ช้อนโต๊ะ", "นมข้นจืด 1 ช้อนโต๊ะ", "น้ำแข็ง 1 แก้ว"],
    recipe: ["ชงกาแฟโบราณด้วยน้ำร้อนแล้วกรองกากออก", "เติมน้ำตาลและนมข้นหวาน คนจนละลาย", "เติมนมข้นจืดเพื่อเพิ่มความหอมมัน", "พักกาแฟให้คลายร้อนเล็กน้อย", "เทลงบนแก้วน้ำแข็งและเสิร์ฟ"]
  },
  {
    id: "taro-milk", name: "นมเผือก", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 55, time: "10 นาที", sweetness: "หวาน", calories: 240, difficulty: "ง่าย", tags: ["เผือก", "นม", "เย็น"], favorite: false,
    ingredients: ["ผงเผือก 2 ช้อนโต๊ะ", "น้ำอุ่น 50 มล.", "นมสด 150 มล.", "น้ำเชื่อม 15 มล.", "น้ำแข็ง 1 แก้ว"],
    recipe: ["ละลายผงเผือกกับน้ำอุ่นจนเนียน", "เติมน้ำเชื่อมและคนให้เข้ากัน", "เติมนมสดแล้วคนจนสีและรสสม่ำเสมอ", "ชิมและปรับความหวาน", "เทลงแก้วที่ใส่น้ำแข็งแล้วเสิร์ฟ"]
  },
  {
    id: "pandan-juice", name: "น้ำใบเตย", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 40, time: "20 นาที", sweetness: "หวาน", calories: 90, difficulty: "ง่าย", tags: ["ใบเตย", "สมุนไพร", "ไทย"], favorite: false,
    ingredients: ["ใบเตยสด 8 ใบ", "น้ำ 1 ลิตร", "น้ำตาล 100 กรัม", "เกลือ 1 หยิบมือ"],
    recipe: ["ล้างใบเตยแล้วหั่นเป็นท่อน", "ต้มน้ำให้เดือดแล้วใส่ใบเตยลงไป", "เคี่ยวด้วยไฟอ่อนประมาณ 10–15 นาทีจนมีกลิ่นหอม", "กรองใบเตยออกแล้วเติมน้ำตาลและเกลือ", "คนให้ละลาย พักให้เย็นแล้วเสิร์ฟพร้อมน้ำแข็ง"]
  },
  {
    id: "bael-juice", name: "น้ำมะตูม", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 40, time: "25 นาที", sweetness: "หวาน", calories: 100, difficulty: "ง่าย", tags: ["มะตูม", "สมุนไพร", "ไทย"], favorite: false,
    ingredients: ["มะตูมแห้ง 50 กรัม", "น้ำ 1 ลิตร", "น้ำตาล 100 กรัม"],
    recipe: ["ล้างมะตูมแห้งให้สะอาด", "คั่วมะตูมในกระทะแห้งเล็กน้อยเพื่อเพิ่มกลิ่นหอม", "ต้มน้ำให้เดือดแล้วใส่มะตูมลงต้ม 15–20 นาที", "กรองกากออกแล้วเติมน้ำตาล", "คนจนละลาย พักให้เย็นและเสิร์ฟพร้อมน้ำแข็ง"]
  },
  {
    id: "lemongrass-juice", name: "น้ำตะไคร้", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 40, time: "20 นาที", sweetness: "หวาน", calories: 85, difficulty: "ง่าย", tags: ["ตะไคร้", "สมุนไพร", "สดชื่น"], favorite: false,
    ingredients: ["ตะไคร้ 5 ต้น", "น้ำ 1 ลิตร", "น้ำตาล 80 กรัม", "ใบเตย 2 ใบ"],
    recipe: ["ทุบตะไคร้ให้แตกและหั่นเป็นท่อน", "ต้มน้ำพร้อมตะไคร้และใบเตย 15 นาที", "กรองสมุนไพรออก", "เติมน้ำตาลแล้วคนให้ละลาย", "พักให้เย็นแล้วเสิร์ฟพร้อมน้ำแข็ง"]
  },
  {
    id: "butterfly-pea-juice", name: "น้ำอัญชัน", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 40, time: "15 นาที", sweetness: "หวาน", calories: 80, difficulty: "ง่าย", tags: ["อัญชัน", "สมุนไพร", "สีธรรมชาติ"], favorite: false,
    ingredients: ["ดอกอัญชันสด 20 ดอก", "น้ำ 700 มล.", "น้ำตาล 70 กรัม", "น้ำมะนาว 1 ช้อนโต๊ะ", "น้ำแข็งตามชอบ"],
    recipe: ["ล้างดอกอัญชันให้สะอาด", "ต้มน้ำให้เดือดแล้วใส่ดอกอัญชันลงไป 5–7 นาที", "กรองดอกออกและเติมน้ำตาล", "พักให้อุ่นแล้วเติมน้ำมะนาวเล็กน้อยเพื่อปรับรส", "เทใส่แก้วน้ำแข็งและเสิร์ฟ"]
  },
  {
    id: "chrysanthemum-lemon", name: "เก๊กฮวยมะนาว", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 45, time: "20 นาที", sweetness: "หวานอมเปรี้ยว", calories: 105, difficulty: "ง่าย", tags: ["เก๊กฮวย", "มะนาว", "สมุนไพร"], favorite: false,
    ingredients: ["ดอกเก๊กฮวยแห้ง 25 กรัม", "น้ำ 1 ลิตร", "น้ำตาล 90 กรัม", "น้ำมะนาว 1 ช้อนโต๊ะ", "น้ำแข็งตามชอบ"],
    recipe: ["ต้มน้ำให้เดือดแล้วใส่ดอกเก๊กฮวย", "เคี่ยวไฟอ่อน 10 นาทีแล้วกรองกากออก", "เติมน้ำตาลและคนให้ละลาย", "พักให้เย็นก่อนเติมน้ำมะนาว", "เสิร์ฟพร้อมน้ำแข็ง"]
  },
  {
    id: "strawberry-soda", name: "สตรอว์เบอร์รีโซดา", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 60, time: "5 นาที", sweetness: "หวาน", calories: 130, difficulty: "ง่าย", tags: ["สตรอว์เบอร์รี", "โซดา", "ผลไม้"], favorite: false,
    ingredients: ["สตรอว์เบอร์รีสด 100 กรัม", "น้ำเชื่อม 20 มล.", "โซดา 150 มล.", "น้ำแข็ง 1 แก้ว"],
    recipe: ["ล้างและหั่นสตรอว์เบอร์รี", "บดผลไม้บางส่วนกับน้ำเชื่อมให้มีเนื้อเล็กน้อย", "ใส่น้ำแข็งลงแก้ว", "เติมส่วนผสมสตรอว์เบอร์รีแล้วเติมโซดา", "ตกแต่งด้วยสตรอว์เบอร์รีและเสิร์ฟ"]
  },
  {
    id: "apple-smoothie", name: "แอปเปิลสมูทตี้", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 65, time: "10 นาที", sweetness: "หวานธรรมชาติ", calories: 180, difficulty: "ง่าย", tags: ["แอปเปิล", "ผลไม้", "ปั่น"], favorite: false,
    ingredients: ["แอปเปิล 1 ผล", "โยเกิร์ตรสธรรมชาติ 100 กรัม", "น้ำผึ้ง 1 ช้อนชา", "น้ำแข็ง 1 ถ้วย"],
    recipe: ["ล้างแอปเปิล ปอกเปลือกและเอาเมล็ดออก", "หั่นเป็นชิ้นเล็ก ๆ", "ใส่แอปเปิล โยเกิร์ต น้ำผึ้ง และน้ำแข็งลงเครื่องปั่น", "ปั่นจนเนื้อเนียนละเอียด", "เทใส่แก้วและเสิร์ฟทันที"]
  },
  {
    id: "banana-milk-smoothie-v2", name: "กล้วยปั่น", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 55, time: "7 นาที", sweetness: "หวานธรรมชาติ", calories: 210, difficulty: "ง่าย", tags: ["กล้วย", "นม", "ปั่น"], favorite: false,
    ingredients: ["กล้วยหอม 1 ผล", "นมสด 150 มล.", "น้ำผึ้ง 1 ช้อนชา", "น้ำแข็ง 1 ถ้วย"],
    recipe: ["ปอกกล้วยและหั่นเป็นชิ้น", "ใส่กล้วย นมสด น้ำผึ้ง และน้ำแข็งลงเครื่องปั่น", "ปั่นด้วยความเร็วสูงจนเนียน", "ชิมและปรับความหวานตามต้องการ", "เทใส่แก้วและเสิร์ฟทันที"]
  },
  {
    id: "fresh-mango-smoothie-v2", name: "มะม่วงสมูทตี้", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 65, time: "10 นาที", sweetness: "หวานธรรมชาติ", calories: 190, difficulty: "ง่าย", tags: ["มะม่วง", "ผลไม้", "ปั่น"], favorite: false,
    ingredients: ["มะม่วงสุก 150 กรัม", "โยเกิร์ตรสธรรมชาติ 100 กรัม", "น้ำผึ้ง 1 ช้อนชา", "น้ำแข็ง 1 ถ้วย"],
    recipe: ["ปอกมะม่วงและหั่นเนื้อเป็นชิ้น", "ใส่มะม่วง โยเกิร์ต น้ำผึ้ง และน้ำแข็งลงเครื่องปั่น", "ปั่นจนละเอียดและเนียน", "ชิมรสและปรับความหวานตามความสุกของมะม่วง", "เทใส่แก้วพร้อมเสิร์ฟ"]
  },
  {
    id: "pineapple-smoothie", name: "สับปะรดสมูทตี้", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 60, time: "10 นาที", sweetness: "หวานอมเปรี้ยว", calories: 170, difficulty: "ง่าย", tags: ["สับปะรด", "ผลไม้", "ปั่น"], favorite: false,
    ingredients: ["สับปะรด 150 กรัม", "โยเกิร์ตรสธรรมชาติ 80 กรัม", "น้ำผึ้ง 1 ช้อนชา", "น้ำแข็ง 1 ถ้วย"],
    recipe: ["ปอกและหั่นสับปะรดเป็นชิ้นเล็ก", "ใส่สับปะรด โยเกิร์ต น้ำผึ้ง และน้ำแข็งลงเครื่องปั่น", "ปั่นจนเนื้อเนียน", "ชิมและปรับความหวานตามความเปรี้ยวของผลไม้", "เทใส่แก้วและเสิร์ฟทันที"]
  },
  {
    id: "mixed-fruit-smoothie", name: "สมูทตี้ผลไม้รวม", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 70, time: "10 นาที", sweetness: "หวานธรรมชาติ", calories: 200, difficulty: "ง่าย", tags: ["ผลไม้รวม", "สมูทตี้", "สุขภาพ"], favorite: false,
    ingredients: ["กล้วยหอม 1/2 ผล", "สตรอว์เบอร์รี 50 กรัม", "มะม่วงสุก 70 กรัม", "โยเกิร์ตรสธรรมชาติ 100 กรัม", "น้ำแข็ง 1 ถ้วย"],
    recipe: ["ล้างและหั่นผลไม้ทุกชนิดเป็นชิ้นเล็ก", "ใส่ผลไม้และโยเกิร์ตลงเครื่องปั่น", "เติมน้ำแข็งแล้วปั่นจนละเอียด", "ชิมรสและเติมน้ำผึ้งได้หากต้องการ", "เทใส่แก้วและเสิร์ฟทันที"]
  },
  {
    id: "carrot-orange-juice", name: "น้ำแครอตส้ม", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 65, time: "10 นาที", sweetness: "หวานธรรมชาติ", calories: 140, difficulty: "ง่าย", tags: ["แครอต", "ส้ม", "ผลไม้"], favorite: false,
    ingredients: ["แครอต 1 หัว", "ส้ม 2 ผล", "น้ำเย็น 100 มล.", "น้ำแข็งตามชอบ"],
    recipe: ["ล้างและหั่นแครอตเป็นชิ้นเล็ก", "ปอกส้มและเอาเมล็ดออก", "ปั่นแครอตกับน้ำเย็นแล้วกรองถ้าต้องการเนื้อเนียน", "คั้นหรือปั่นส้มแล้วผสมกับน้ำแครอต", "เทใส่แก้วน้ำแข็งและเสิร์ฟ"]
  },
  {
    id: "coconut-milk-shake", name: "มะพร้าวนมสดปั่น", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 70, time: "10 นาที", sweetness: "หวาน", calories: 260, difficulty: "ง่าย", tags: ["มะพร้าว", "นมสด", "ปั่น"], favorite: false,
    ingredients: ["เนื้อมะพร้าวอ่อน 100 กรัม", "นมสด 150 มล.", "น้ำเชื่อม 15 มล.", "น้ำแข็ง 1 ถ้วย"],
    recipe: ["ตักเนื้อมะพร้าวอ่อนเป็นชิ้นเล็ก", "ใส่มะพร้าว นมสด น้ำเชื่อม และน้ำแข็งลงเครื่องปั่น", "ปั่นจนละเอียดและเป็นเนื้อเดียวกัน", "ชิมและปรับความหวาน", "เทใส่แก้วและเสิร์ฟทันที"]
  },
  {
    id: "yakult-lemon", name: "ยาคูลท์มะนาว", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 55, time: "5 นาที", sweetness: "หวานอมเปรี้ยว", calories: 130, difficulty: "ง่าย", tags: ["โยเกิร์ต", "มะนาว", "เย็น"], favorite: false,
    ingredients: ["เครื่องดื่มนมเปรี้ยว 1 ขวด", "น้ำมะนาว 1 ช้อนโต๊ะ", "น้ำเชื่อม 10 มล.", "น้ำแข็ง 1 แก้ว"],
    recipe: ["เทเครื่องดื่มนมเปรี้ยวลงแก้วผสม", "เติมน้ำมะนาวและน้ำเชื่อม", "คนให้ส่วนผสมเข้ากัน", "เติมน้ำแข็งในแก้วเสิร์ฟ", "เทเครื่องดื่มลงบนก้อนน้ำแข็งและเสิร์ฟทันที"]
  },
  {
    id: "milk-pink", name: "นมชมพู", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 50, time: "5 นาที", sweetness: "หวาน", calories: 220, difficulty: "ง่าย", tags: ["นม", "เฮลซ์บลูบอย", "เย็น"], favorite: false,
    ingredients: ["นมสด 180 มล.", "น้ำหวานกลิ่นสละ 30 มล.", "นมข้นหวาน 1 ช้อนโต๊ะ", "น้ำแข็ง 1 แก้ว"],
    recipe: ["เทนมสดลงในแก้วผสม", "เติมน้ำหวานกลิ่นสละและนมข้นหวาน", "คนจนสีสม่ำเสมอและนมข้นละลาย", "เติมน้ำแข็งลงแก้วเสิร์ฟ", "เทนมชมพูลงบนก้อนน้ำแข็งและเสิร์ฟ"]
  },
  {
    id: "thai-lemon-tea-honey-v2", name: "ชามะนาวน้ำผึ้ง", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 50, time: "8 นาที", sweetness: "หวานอมเปรี้ยว", calories: 115, difficulty: "ง่าย", tags: ["ชา", "น้ำผึ้ง", "มะนาว"], favorite: false,
    ingredients: ["ชาดำ 1 ซอง", "น้ำร้อน 180 มล.", "น้ำผึ้ง 1 ช้อนโต๊ะ", "น้ำมะนาว 1 ช้อนโต๊ะ", "น้ำแข็ง 1 แก้ว"],
    recipe: ["ชงชาดำกับน้ำร้อน 3–5 นาที", "นำถุงชาออกแล้วเติมน้ำผึ้งขณะชายังอุ่น", "คนให้น้ำผึ้งละลาย", "เติมน้ำมะนาวแล้วคนให้เข้ากัน", "เทใส่แก้วน้ำแข็งและเสิร์ฟ"]
  },
  {
    id: "mint-lime-soda", name: "มะนาวโซดามินต์", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 55, time: "5 นาที", sweetness: "หวานอมเปรี้ยว", calories: 90, difficulty: "ง่าย", tags: ["มะนาว", "มินต์", "โซดา"], favorite: false,
    ingredients: ["น้ำมะนาว 2 ช้อนโต๊ะ", "น้ำเชื่อม 20 มล.", "ใบสะระแหน่ 8 ใบ", "โซดา 150 มล.", "น้ำแข็ง 1 แก้ว"],
    recipe: ["ใส่ใบสะระแหน่ลงแก้วแล้วกดเบา ๆ ให้มีกลิ่นหอม", "เติมน้ำมะนาวและน้ำเชื่อม", "ใส่น้ำแข็งจนเต็มแก้ว", "เติมโซดาช้า ๆ เพื่อไม่ให้ฟองล้น", "คนเบา ๆ แล้วตกแต่งด้วยใบสะระแหน่"]
  },
  {
    id: "lychee-soda", name: "ลิ้นจี่โซดา", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 55, time: "5 นาที", sweetness: "หวาน", calories: 120, difficulty: "ง่าย", tags: ["ลิ้นจี่", "โซดา", "สดชื่น"], favorite: false,
    ingredients: ["ลิ้นจี่กระป๋อง 4 ผล", "น้ำลิ้นจี่ 40 มล.", "โซดา 150 มล.", "น้ำแข็ง 1 แก้ว"],
    recipe: ["หั่นลิ้นจี่เป็นชิ้นหรือผ่าครึ่งตามชอบ", "ใส่ลิ้นจี่และน้ำลิ้นจี่ลงแก้ว", "เติมน้ำแข็งจนเต็ม", "ค่อย ๆ เติมโซดา", "คนเบา ๆ และเสิร์ฟทันที"]
  },
  {
    id: "espresso-orange", name: "เอสเปรสโซส้ม", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 70, time: "7 นาที", sweetness: "หวานธรรมชาติ", calories: 90, difficulty: "ปานกลาง", tags: ["กาแฟ", "ส้ม", "เย็น"], favorite: false,
    ingredients: ["เอสเปรสโซ 1 ช็อต", "น้ำส้มคั้น 120 มล.", "น้ำแข็ง 1 แก้ว", "ไซรัป 5 มล. ตามชอบ"],
    recipe: ["คั้นน้ำส้มและกรองเมล็ดออก", "เติมน้ำแข็งลงแก้ว", "เทน้ำส้มลงก่อนประมาณสามในสี่ของแก้ว", "ชงเอสเปรสโซแล้วค่อย ๆ เทด้านบน", "เติมไซรัปได้ตามต้องการและเสิร์ฟทันที"]
  },
  {
    id: "americano-honey-lemon", name: "อเมริกาโน่น้ำผึ้งมะนาว", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 70, time: "7 นาที", sweetness: "หวานอมเปรี้ยว", calories: 80, difficulty: "ปานกลาง", tags: ["กาแฟ", "น้ำผึ้ง", "มะนาว"], favorite: false,
    ingredients: ["เอสเปรสโซ 1 ช็อต", "น้ำเย็น 120 มล.", "น้ำผึ้ง 15 มล.", "น้ำมะนาว 10 มล.", "น้ำแข็ง 1 แก้ว"],
    recipe: ["ผสมน้ำผึ้งกับน้ำมะนาวจนเข้ากัน", "เติมน้ำเย็นและคนให้เจือจาง", "ใส่น้ำแข็งลงแก้ว", "เทส่วนผสมน้ำผึ้งมะนาวลงไป", "ค่อย ๆ เติมเอสเปรสโซด้านบนและเสิร์ฟ"]
  },
  {
    id: "matcha-honey", name: "มัทฉะน้ำผึ้งมะนาว", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 70, time: "8 นาที", sweetness: "หวานอมเปรี้ยว", calories: 100, difficulty: "ปานกลาง", tags: ["มัทฉะ", "น้ำผึ้ง", "มะนาว"], favorite: false,
    ingredients: ["ผงมัทฉะ 1 ช้อนชา", "น้ำอุ่น 50 มล.", "น้ำผึ้ง 1 ช้อนโต๊ะ", "น้ำมะนาว 1 ช้อนโต๊ะ", "น้ำเย็น 100 มล.", "น้ำแข็ง 1 แก้ว"],
    recipe: ["ร่อนผงมัทฉะลงถ้วย", "เติมน้ำอุ่นแล้วตีจนผงชาละลายและมีฟองละเอียด", "ผสมน้ำผึ้งกับน้ำมะนาวและน้ำเย็น", "ใส่น้ำแข็งลงแก้วแล้วเทส่วนผสมน้ำผึ้งมะนาว", "ค่อย ๆ เทมัทฉะด้านบนแล้วเสิร์ฟ"]
  },
  {
    id: "dark-cocoa", name: "ดาร์กโกโก้เย็น", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 60, time: "7 นาที", sweetness: "หวานน้อย", calories: 170, difficulty: "ง่าย", tags: ["โกโก้", "เข้มข้น", "เย็น"], favorite: false,
    ingredients: ["ผงโกโก้เข้มข้น 2 ช้อนโต๊ะ", "น้ำร้อน 50 มล.", "นมสด 150 มล.", "น้ำเชื่อม 10 มล.", "น้ำแข็ง 1 แก้ว"],
    recipe: ["ละลายผงโกโก้กับน้ำร้อนจนเนียน", "เติมน้ำเชื่อมปริมาณเล็กน้อย", "เติมนมสดและคนให้เข้ากัน", "ชิมและปรับความหวานตามต้องการ", "เทใส่แก้วน้ำแข็งพร้อมเสิร์ฟ"]
  },
  {
    id: "thai-herbal-mixed-juice", name: "น้ำสมุนไพรรวม", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 45, time: "25 นาที", sweetness: "หวาน", calories: 95, difficulty: "ปานกลาง", tags: ["สมุนไพร", "ตะไคร้", "ใบเตย"], favorite: false,
    ingredients: ["ตะไคร้ 2 ต้น", "ใบเตย 3 ใบ", "ขิง 20 กรัม", "น้ำ 1 ลิตร", "น้ำตาล 80 กรัม"],
    recipe: ["ล้างและหั่นตะไคร้ ใบเตย และขิงให้สะอาด", "ต้มน้ำให้เดือดแล้วใส่สมุนไพรทั้งหมด", "เคี่ยวไฟอ่อนประมาณ 15 นาทีจนมีกลิ่นหอม", "กรองสมุนไพรออกแล้วเติมน้ำตาล", "พักให้เย็นและเสิร์ฟพร้อมน้ำแข็ง"]
  },
  {
    id: "tomato-juice", name: "น้ำมะเขือเทศ", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 50, time: "10 นาที", sweetness: "ธรรมชาติ", calories: 70, difficulty: "ง่าย", tags: ["มะเขือเทศ", "ผัก", "สุขภาพ"], favorite: false,
    ingredients: ["มะเขือเทศสุก 3 ผล", "น้ำเย็น 100 มล.", "เกลือ 1/8 ช้อนชา", "น้ำแข็งตามชอบ"],
    recipe: ["ล้างมะเขือเทศและหั่นเป็นชิ้น", "ใส่มะเขือเทศกับน้ำเย็นลงเครื่องปั่น", "ปั่นจนละเอียดแล้วกรองเมล็ดหากต้องการ", "เติมเกลือเล็กน้อยและคนให้เข้ากัน", "เทใส่แก้วน้ำแข็งและเสิร์ฟทันที"]
  },
  {
    id: "guava-juice", name: "น้ำฝรั่ง", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 50, time: "10 นาที", sweetness: "หวานธรรมชาติ", calories: 100, difficulty: "ง่าย", tags: ["ฝรั่ง", "ผลไม้", "สดชื่น"], favorite: false,
    ingredients: ["ฝรั่งสุก 1 ผล", "น้ำเย็น 150 มล.", "น้ำเชื่อม 10 มล. ตามชอบ", "น้ำแข็งตามชอบ"],
    recipe: ["ล้างฝรั่ง ปอกและเอาเมล็ดส่วนแข็งออก", "หั่นฝรั่งเป็นชิ้นเล็ก", "ปั่นกับน้ำเย็นจนละเอียด", "เติมน้ำเชื่อมเล็กน้อยหากต้องการความหวาน", "กรองกากตามชอบแล้วเสิร์ฟพร้อมน้ำแข็ง"]
  },
  {
    id: "dragon-fruit-smoothie", name: "แก้วมังกรสมูทตี้", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 65, time: "10 นาที", sweetness: "หวานธรรมชาติ", calories: 160, difficulty: "ง่าย", tags: ["แก้วมังกร", "ผลไม้", "ปั่น"], favorite: false,
    ingredients: ["แก้วมังกร 150 กรัม", "โยเกิร์ตรสธรรมชาติ 100 กรัม", "น้ำผึ้ง 1 ช้อนชา", "น้ำแข็ง 1 ถ้วย"],
    recipe: ["ปอกเปลือกแก้วมังกรและหั่นเป็นชิ้น", "ใส่แก้วมังกร โยเกิร์ต น้ำผึ้ง และน้ำแข็งลงเครื่องปั่น", "ปั่นจนเนียนละเอียด", "ชิมและปรับความหวานตามต้องการ", "เทใส่แก้วและเสิร์ฟทันที"]
  },
  {
    id: "coffee-caramel", name: "กาแฟคาราเมลเย็น", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 70, time: "8 นาที", sweetness: "หวาน", calories: 210, difficulty: "ปานกลาง", tags: ["กาแฟ", "คาราเมล", "เย็น"], favorite: false,
    ingredients: ["เอสเปรสโซ 1 ช็อต", "นมสด 150 มล.", "ซอสคาราเมล 20 มล.", "น้ำแข็ง 1 แก้ว"],
    recipe: ["ชงเอสเปรสโซให้ได้ 1 ช็อต", "ใส่ซอสคาราเมลลงแก้วแล้วเติมนมสด", "คนให้ซอสคาราเมลกระจายตัว", "เติมน้ำแข็งจนเต็มแก้ว", "เทเอสเปรสโซด้านบนและเสิร์ฟ"]
  },
  {
    id: "chocolate-banana-smoothie", name: "ช็อกโกแลตกล้วยปั่น", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 70, time: "10 นาที", sweetness: "หวาน", calories: 260, difficulty: "ง่าย", tags: ["ช็อกโกแลต", "กล้วย", "ปั่น"], favorite: false,
    ingredients: ["กล้วยหอม 1 ผล", "นมสด 150 มล.", "ผงโกโก้ 1 ช้อนโต๊ะ", "น้ำผึ้ง 1 ช้อนชา", "น้ำแข็ง 1 ถ้วย"],
    recipe: ["ปอกกล้วยและหั่นเป็นชิ้น", "ใส่กล้วย นมสด ผงโกโก้ น้ำผึ้ง และน้ำแข็งลงเครื่องปั่น", "ปั่นจนเนื้อเนียนละเอียด", "ชิมและปรับความหวานตามต้องการ", "เทใส่แก้วและเสิร์ฟทันที"]
  },
  {
    id: "cucumber-lime-juice", name: "น้ำแตงกวามะนาว", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 50, time: "10 นาที", sweetness: "หวานอมเปรี้ยว", calories: 65, difficulty: "ง่าย", tags: ["แตงกวา", "มะนาว", "สดชื่น"], favorite: false,
    ingredients: ["แตงกวา 2 ผล", "น้ำมะนาว 1.5 ช้อนโต๊ะ", "น้ำผึ้ง 1 ช้อนโต๊ะ", "น้ำเย็น 150 มล.", "น้ำแข็งตามชอบ"],
    recipe: ["ล้างแตงกวาและหั่นเป็นชิ้น", "ปั่นแตงกวากับน้ำเย็นจนละเอียด", "กรองกากตามต้องการ", "เติมน้ำมะนาวและน้ำผึ้งแล้วคนให้เข้ากัน", "เสิร์ฟพร้อมน้ำแข็งทันที"]
  },
  {
    id: "watermelon-lime-juice", name: "แตงโมมะนาวปั่น", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 55, time: "8 นาที", sweetness: "หวานอมเปรี้ยว", calories: 120, difficulty: "ง่าย", tags: ["แตงโม", "มะนาว", "ปั่น"], favorite: false,
    ingredients: ["แตงโม 200 กรัม", "น้ำมะนาว 1 ช้อนโต๊ะ", "น้ำแข็ง 1 ถ้วย", "น้ำเชื่อม 5 มล. ตามชอบ"],
    recipe: ["หั่นแตงโมและเอาเมล็ดออก", "ใส่แตงโม น้ำมะนาว และน้ำแข็งลงเครื่องปั่น", "ปั่นจนเนียนละเอียด", "ชิมและเติมน้ำเชื่อมหากแตงโมไม่หวานพอ", "เทใส่แก้วและเสิร์ฟทันที"]
  },
  {
    id: "coffee-honey", name: "กาแฟน้ำผึ้งเย็น", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 65, time: "7 นาที", sweetness: "หวาน", calories: 100, difficulty: "ง่าย", tags: ["กาแฟ", "น้ำผึ้ง", "เย็น"], favorite: false,
    ingredients: ["กาแฟดำเข้มข้น 120 มล.", "น้ำผึ้ง 1 ช้อนโต๊ะ", "น้ำเย็น 30 มล.", "น้ำแข็ง 1 แก้ว"],
    recipe: ["ชงกาแฟให้เข้มข้นแล้วพักให้คลายร้อน", "ผสมน้ำผึ้งกับน้ำเย็นเล็กน้อยเพื่อให้ละลายง่าย", "เทน้ำผึ้งลงในกาแฟแล้วคนให้เข้ากัน", "ใส่น้ำแข็งลงแก้ว", "เทกาแฟลงบนก้อนน้ำแข็งและเสิร์ฟ"]
  },
  {
    id: "herbal-soda", name: "โซดาสมุนไพร", category: "เครื่องดื่ม", image: "/images/default-food.jpg", price: 50, time: "5 นาที", sweetness: "หวาน", calories: 90, difficulty: "ง่าย", tags: ["สมุนไพร", "โซดา", "สดชื่น"], favorite: false,
    ingredients: ["น้ำสมุนไพรเข้มข้น 40 มล.", "น้ำเชื่อม 10 มล.", "โซดา 150 มล.", "น้ำแข็ง 1 แก้ว", "ใบสะระแหน่สำหรับตกแต่ง"],
    recipe: ["เทน้ำสมุนไพรเข้มข้นลงแก้ว", "เติมน้ำเชื่อมและคนให้เข้ากัน", "ใส่น้ำแข็งจนเต็มแก้ว", "ค่อย ๆ เติมโซดา", "คนเบา ๆ และตกแต่งด้วยใบสะระแหน่ก่อนเสิร์ฟ"]
  },
];
