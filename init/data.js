const sampleListings = [
  {
    title: "Cozy Mountain Retreat",
    description:
      "Escape to this peaceful cabin in the hills with breathtaking views.",
    location: "Manali",
    price: 2200,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=400&h=250",
    },
  },
  {
    title: "Beachside Bungalow",
    description: "Feel the ocean breeze in this sunny coastal hideaway.",
    location: "Goa",
    price: 4500,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
    },
  },
  {
    title: "Urban Studio",
    description:
      "Minimalist studio in the heart of the city with modern amenities.",
    location: "Mumbai",
    price: 3200,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6",
    },
  },
  {
    title: "Royal Palace Stay",
    description:
      "Live like royalty in this heritage haveli turned boutique hotel.",
    location: "Jaipur",
    price: 5000,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1613977257222-1fd3c0d156d1",
    },
  },
  {
    title: "Himalayan Homestay",
    description: "Authentic mountain experience with local food and culture.",
    location: "Leh",
    price: 2500,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba",
    },
  },
  {
    title: "Luxury Desert Camp",
    description: "Glamorous tents in the middle of Thar Desert.",
    location: "Jaisalmer",
    price: 4000,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1572120360610-e6346b5e31d3",
    },
  },
  {
    title: "Colonial Cottage",
    description: "Vintage charm meets comfort in this colonial-era bungalow.",
    location: "Shimla",
    price: 2900,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1618773928121-c47f233c0476",
    },
  },
  {
    title: "Modern Apartment",
    description:
      "Sleek design and tech-enabled living in a high-rise apartment.",
    location: "Bengaluru",
    price: 3400,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1572290039443-96e1e4dfb9ba",
    },
  },
  {
    title: "Heritage Fort Stay",
    description: "Stay inside a renovated fort with rich history.",
    location: "Udaipur",
    price: 5200,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1599940824395-43d4dd4a6fae",
    },
  },
  {
    title: "Jungle Treehouse",
    description: "A treehouse in the wilderness, perfect for adventurers.",
    location: "Wayanad",
    price: 3600,
    country: "India",
    image: "https://images.unsplash.com/photo-1599423300746-b62533397364",
  },
  {
    title: "Lakeside Villa",
    description: "Tranquil views and peaceful mornings await you here.",
    location: "Nainital",
    price: 4800,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914",
    },
  },
  {
    title: "Bohemian Loft",
    description: "A stylish loft with an artsy vibe for creatives.",
    location: "Pondicherry",
    price: 3100,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1600585154340-682d98aa2aa0",
    },
  },
  {
    title: "Vintage Farmhouse",
    description: "Experience rural charm and green landscapes.",
    location: "Punjab",
    price: 2700,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1600585152220-90363fe7e115",
    },
  },
  {
    title: "Cliffside Villa",
    description: "Spectacular cliff views and sunsets.",
    location: "Kerala",
    price: 5300,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1526040652367-ac003a0475fe",
    },
  },
  {
    title: "Eco Bamboo House",
    description: "Sustainable living surrounded by nature.",
    location: "Auroville",
    price: 2800,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c",
    },
  },
  {
    title: "Minimal White Cottage",
    description: "Scandinavian-inspired interiors in the hills.",
    location: "Mussoorie",
    price: 3200,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1560184897-bacb5c71f849",
    },
  },
  {
    title: "Luxury Penthouse",
    description: "Skyline views and a rooftop jacuzzi.",
    location: "Hyderabad",
    price: 6000,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1625225233840-695456021c49",
    },
  },
  {
    title: "Rustic Stone Cabin",
    description: "Stone walls and cozy fireplaces in a quiet spot.",
    location: "Kasauli",
    price: 3000,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=400&h=250",
    },
  },
  {
    title: "Houseboat Stay",
    description: "Sleep on water in this floating paradise.",
    location: "Alleppey",
    price: 4200,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1625225233840-695456021c49",
    },
  },
  {
    title: "Modern Glass Villa",
    description: "Fully glass walls with forest views.",
    location: "Dehradun",
    price: 5500,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1599423300746-b62533397364",
    },
  },
  {
    title: "Art Deco Room",
    description: "Colorful, geometric style perfect for photos.",
    location: "Chandigarh",
    price: 2900,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1618773928121-c47f233c0476",
    },
  },
  {
    title: "Tiny Forest Cabin",
    description: "Off-grid retreat deep in the forest.",
    location: "Coorg",
    price: 2700,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1580587772087-17c33bcd49b5",
    },
  },
  {
    title: "Colorful Heritage Room",
    description: "Burst of colors and traditional decor.",
    location: "Lucknow",
    price: 2600,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1568605114967-c0c4ad2c9f7e",
    },
  },
  {
    title: "Hilltop Swiss Cottage",
    description: "Alpine-style comfort with Indian warmth.",
    location: "Dalhousie",
    price: 3700,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
    },
  },
  {
    title: "Elegant Marble Villa",
    description: "Spacious villa with marble interiors and gardens.",
    location: "Indore",
    price: 4600,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811",
    },
  },
  {
    title: "Island Cottage",
    description: "Private island-like feel surrounded by water.",
    location: "Andaman",
    price: 4900,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
    },
  },
  {
    title: "Lake View Apartment",
    description: "Perfect for sunsets and birdwatching.",
    location: "Bhopal",
    price: 3100,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1580587772087-17c33bcd49b5",
    },
  },
  {
    title: "Countryside Escape",
    description: "Disconnect from city life in this peaceful escape.",
    location: "Rishikesh",
    price: 2800,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    },
  },
  {
    title: "Farm Retreat",
    description: "Organic farm living with fresh food.",
    location: "Haryana",
    price: 3000,
    country: "India",
    image: {
      filename: "listingImage",
      url: "https://images.unsplash.com/photo-1600585154340-1b123f77c5d2",
    },
  },
];

module.exports = { data: sampleListings };
