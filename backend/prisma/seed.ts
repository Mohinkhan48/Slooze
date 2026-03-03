import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log("Starting seed...");
  // Clear existing data to avoid duplicates/conflicts
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.menuItem.deleteMany();
  await prisma.restaurant.deleteMany();
  await prisma.user.deleteMany();
  await prisma.paymentMethod.deleteMany();

  console.log("Cleared existing data");

  await prisma.user.createMany({
    data: [
      { name: 'Admin India', email: 'admin@slooze.com', password: 'password123', role: 'ADMIN', country: 'INDIA' },
      { name: 'Manager USA', email: 'manager@slooze.com', password: 'password123', role: 'MANAGER', country: 'USA' },
      { name: 'Member India', email: 'member@slooze.com', password: 'password123', role: 'MEMBER', country: 'INDIA' },
      { name: 'Guest', email: 'guest@slooze.com', password: 'password123', role: 'MEMBER', country: 'INDIA' },
    ],
  });

  const indianSpice = await prisma.restaurant.create({
    data: { name: 'Indian Spice', country: 'INDIA' },
  });
  console.log("Created restaurant: Indian Spice");

  const burgerHouse = await prisma.restaurant.create({
    data: { name: 'Burger House', country: 'USA' },
  });
  console.log("Created restaurant: Burger House");

  await prisma.menuItem.createMany({
    data: [
      { name: 'Butter Chicken', price: 15.99, restaurantId: indianSpice.id },
      { name: 'Naan', price: 3.50, restaurantId: indianSpice.id },
      { name: 'Cheeseburger', price: 12.50, restaurantId: burgerHouse.id },
      { name: 'Fries', price: 4.00, restaurantId: burgerHouse.id },
    ],
  });

  await prisma.paymentMethod.createMany({
    data: [
      { name: 'Credit Card', type: 'CARD' },
      { name: 'Cash on Delivery', type: 'CASH' },
    ],
  });

  console.log("Seed data inserted successfully");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
