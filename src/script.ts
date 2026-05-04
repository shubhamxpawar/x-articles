import { prisma } from "./lib/prisma";

async function main() {
  // Create a new user with a post
  const user = await prisma.user.create({
    data: {
      name: "Alice",
      email: "alice@prisma.io",
      posts: {
        create: {
          title: "Hello World",
          content: "This is my first post!",
          published: true,
        },
      },
    },
    include: {
      posts: true,
    },
  });
  console.log("Created user:", user);

  // Fetch all users with their posts
  const allUsers = await prisma.user.findMany({
    include: {
      posts: true,
    },
  });
  console.log("All users:", JSON.stringify(allUsers, null, 2));
}

async function newUser(name: string, email: string) {
  // Create a new user
  const user = await prisma.user.create({
    data: {
      name: name,
      email: email,
    },
  });

  console.log("Created user:", user);
}

async function newPost(title: string, content: string, published: boolean, userId: number) {
  // Create a new post
  const post = await prisma.user.create({
    title: title,
    content: content,
    published: published,
  });

  console.log("Created post:", post);
}



main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });