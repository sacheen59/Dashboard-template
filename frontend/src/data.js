import firstUserImage from "@/assets/images/user1.jpg";
import secondUserImage from "@/assets/images/profile.jpg";

export const statData = [
  {
    id: 1,
    name: "Today's Sale",
    total: "$12,426",
    percentage: 36,
  },
  {
    id: 2,
    name: "Total Sales",
    total: "$2,38,485",
    percentage: -14,
  },
  {
    id: 3,
    name: "Total Orders",
    total: "84,382",
    percentage: 36,
  },
  {
    id: 4,
    name: "Total Customers",
    total: "33,493",
    percentage: 36,
  },
];

export const progressData = [
  {
    id: 1,
    name: "Direct",
    value: "1,43,382",
    percentage: 50,
  },
  {
    id: 2,
    name: "Refferal",
    value: "87,292",
    percentage: 20,
  },
  {
    id: 3,
    name: "Social Media",
    value: "21,220",
    percentage: 18,
  },
  {
    id: 4,
    name: "Twitter",
    value: "12,426",
    percentage: 12,
  },
];

export const transactionData = [
  {
    id: 1,
    status: "Completed",
    card: "Visa Card **** 4831",
    paymentMethod: "Card Payment",
    price: "$ 182.94",
    date: "Jan 17,2022",
    productName: "Amazon",
  },
  {
    id: 2,
    status: "Pending",
    card: "Account ****882",
    paymentMethod: "Bank Payment",
    price: "$ 249.94",
    date: "Jan 18,2022",
    productName: "Netflix",
  },
];

export const customerData = [
  {
    id: 1,
    image: firstUserImage,
    name: "Ram Karki",
    email: "ramkarki@gmail.com",
    susbscriptionPrice: 11.99,
    city: "Bharatpur",
  },
  {
    id: 2,
    image: secondUserImage,
    name: "Nelson Doe",
    email: " nelson@gmail.com",
    susbscriptionPrice: 49.99,
    city: "New York",
  },
];
