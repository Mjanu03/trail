let cardDetalis=[
    {
        Imgsrc:"https://frontends.udemycdn.com/frontends-homepage/…ticx/udemy/images/cert-prep/comptia-thumbnail.png",
       ImgAlt:"Card-1", Title:"Ultimate AWS Certified Solutions Architect Associate 2026",
       Description:"Full Practice Exam | Learn Cloud Computing | Pass the AWS Certified Solutions Architect Associate Certification SAA-C03!"

    },
    {
        Imgsrc:"https://frontends.udemycdn.com/frontends-homepage/staticx/udemy/images/cert-prep/aws-thumbnail.png",
       ImgAlt:"Card-2", Title:" AWS Certified Solutions Architect Associate 2025",
       Description:"Full Practice Exam | Learn Cloud Computing | Pass the AWS Certified Solutions Architect Associate Certification SAA-C03!"
    },
    {
        Imgsrc:"https://frontends.udemycdn.com/frontends-homepage/staticx/udemy/images/cert-prep/pmi-thumbnail.png",
       ImgAlt:"Card-2", Title:" AWS Certified Solutions Architect Associate 2024",
       Description:"Full Practice Exam | Learn Cloud Computing | Pass the AWS Certified Solutions Architect Associate Certification SAA-C03!"
    }
];



let Foodcards=[
    {
        FoodImg:"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/FOOD_CATALOG/IMAGES/CMS/2025/10/13/9d4313dc-e72c-4915-a52d-ae411890ae62_9ae0f4a1-e997-43c2-8140-6716ad568024.jpg",
        FoodAlt:"food-1",
        FoodTitle:"Briyani"
        
    },
    {
        FoodImg:"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2025/9/1/80f0c98a-9559-4aa7-a69c-4d500799fbbc_408177.JPG",
        FoodAlt:"food-1",
        FoodTitle:"Pizza"

    }
    ,
    {
        FoodImg:"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/qc76bb5szsysvhfhemto",
        FoodAlt:"food-1",
        FoodTitle:"Cake"

    }
]
 {/*export default Foodcards*/}



 let hotelCards = [
  {
    id: 1,
    imgSrc: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    title: "Ocean View Resort",
    description: "Sea-facing luxury stay",
    location: "Goa",
    pricePerNight: 6500,
    rating: 4.6,
    amenities: ["Pool", "WiFi", "Beach View"]
  },
  {
    id: 2,
    imgSrc: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
    title: "Mountain Inn",
    description: "Peaceful stay in the hills",
    location: "Manali",
    pricePerNight: 4200,
    rating: 4.4,
    amenities: ["Heater", "Balcony", "WiFi"]
  },
  {
    id: 3,
    imgSrc: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb",
    title: "City Palace Hotel",
    description: "Premium rooms in city center",
    location: "Bangalore",
    pricePerNight: 5800,
    rating: 4.5,
    amenities: ["Gym", "Parking", "Restaurant"]
  },
  {
    id: 4,
    imgSrc: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    title: "Royal Heritage",
    description: "Traditional luxury experience",
    location: "Jaipur",
    pricePerNight: 7200,
    rating: 4.7,
    amenities: ["Spa", "Pool", "Heritage View"]
  }
]; 



let foodCards = [
  {
    id: 1,
    imgSrc: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
    title: "Cheese Pizza",
    description: "Loaded with extra cheese",
    category: "Italian",
    price: 299,
    rating: 4.5,
    isVeg: true
  },
  {
    id: 2,
    imgSrc: "https://images.unsplash.com/photo-1550547660-d9450f859349",
    title: "Veg Burger",
    description: "Crispy patty with veggies",
    category: "Fast Food",
    price: 179,
    rating: 4.3,
    isVeg: true
  },
  {
    id: 3,
    imgSrc: "data:image/jpeg;base64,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",
    title: "Chicken Biryani",
    description: "Spicy and flavorful",
    category: "Indian",
    price: 349,
    rating: 4.7,
    isVeg: false
  },
  {
    id: 4,
    imgSrc: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe",
    title: "Pasta",
    description: "Creamy white sauce pasta",
    category: "Italian",
    price: 259,
    rating: 4.4,
    isVeg: true
  }
];



let productCards = [
  {
    id: 1,
    imgSrc: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    title: "Smartphone",
    description: "128GB | 5G | AMOLED",
    brand: "Samsung",
    price: 28999,
    rating: 4.6,
    inStock: true
  },
  {
    id: 2,
    imgSrc: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04",
    title: "Laptop",
    description: "16GB RAM | SSD",
    brand: "Dell",
    price: 68999,
    rating: 4.5,
    inStock: false
  },
  {
    id: 3,
    imgSrc: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    title: "Headphones",
    description: "Noise Cancelling",
    brand: "Sony",
    price: 12999,
    rating: 4.4,
    inStock: true
  },
  {
    id: 4,
    imgSrc: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
    title: "Smart Watch",
    description: "Fitness & Health Tracking",
    brand: "Apple",
    price: 41999,
    rating: 4.7,
    inStock: true
  }
]; 


let movieCards = [
  {
    id: 1,
    imgSrc: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba",
    title: "Inception",
    description: "Mind-bending sci-fi",
    genre: ["Sci-Fi", "Thriller"],
    releaseYear: 2010,
    rating: 8.8,
    duration: "2h 28m"
  },
  {
    id: 2,
    imgSrc: "https://images.unsplash.com/photo-1517602302552-471fe67acf66",
    title: "Avengers",
    description: "Superhero action",
    genre: ["Action", "Fantasy"],
    releaseYear: 2012,
    rating: 8.0,
    duration: "2h 23m"
  },
  {
    id: 3,
    imgSrc: "https://images.unsplash.com/photo-1505685296765-3a2736de412f",
    title: "Interstellar",
    description: "Space exploration drama",
    genre: ["Sci-Fi", "Drama"],
    releaseYear: 2014,
    rating: 8.6,
    duration: "2h 49m"
  },
  {
    id: 4,
    imgSrc: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4",
    title: "Joker",
    description: "Psychological thriller",
    genre: ["Crime", "Drama"],
    releaseYear: 2019,
    rating: 8.5,
    duration: "2h 2m"
  }
];
export {hotelCards,cardDetalis,foodCards,productCards,movieCards}