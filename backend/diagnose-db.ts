import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    console.log('--- USERS ---');
    const users = await prisma.user.findMany();
    console.log(JSON.stringify(users, null, 2));

    console.log('\n--- RESTAURANTS ---');
    const restaurants = await prisma.restaurant.findMany();
    console.log(JSON.stringify(restaurants, null, 2));

    console.log('\n--- ORDERS (Recently created) ---');
    const orders = await prisma.order.findMany({
        take: 5,
        orderBy: { id: 'desc' },
        include: { user: true, restaurant: true }
    });
    console.log(JSON.stringify(orders, null, 2));
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
