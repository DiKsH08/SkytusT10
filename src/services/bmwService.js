const CARS = [
  {
    id: 1,
    name: "BMW M3 Competition",
    series: "3 Series",
    price: 7500000,
    hp: 510,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/The_frontview_of_BMW_M3_Competition_M_xDrive_%28G80%29.jpg/960px-The_frontview_of_BMW_M3_Competition_M_xDrive_%28G80%29.jpg"
  },
  {
    id: 2,
    name: "BMW M5 CS",
    series: "5 Series",
    price: 11000000,
    hp: 635,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/2022-05_bmw_M5-CS_front.jpg/960px-2022-05_bmw_M5-CS_front.jpg"
  },
  {
    id: 3,
    name: "BMW X5 M",
    series: "X Series",
    price: 9500000,
    hp: 600,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/BMW_X5_M_Competition_%28G05%29_front.jpg/960px-BMW_X5_M_Competition_%28G05%29_front.jpg"
  },
  {
    id: 4,
    name: "BMW i7 xDrive60",
    series: "7 Series",
    price: 13500000,
    hp: 544,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/BMW_i7_xDrive60_1X7A6236.jpg/960px-BMW_i7_xDrive60_1X7A6236.jpg"
  },
  {
    id: 5,
    name: "BMW M8 Gran Coupé",
    series: "8 Series",
    price: 15000000,
    hp: 625,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/BMW_M8_Gran_Coupe%2C_front.jpg/960px-BMW_M8_Gran_Coupe%2C_front.jpg"
  },
  {
    id: 6,
    name: "BMW M4 Competition",
    series: "4 Series",
    price: 9000000,
    hp: 510,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/2021_BMW_M4_Competition_G82_front.jpg/960px-2021_BMW_M4_Competition_G82_front.jpg"
  }
]

export async function getCars() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(CARS.slice()), 800)
  })
}
