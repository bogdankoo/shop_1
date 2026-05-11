import "dotenv/config";
import { getPrisma } from "../src/lib/prisma";

async function main() {
  await getPrisma().product.updateMany({
    where: { title: "Jordan 1 Retro High OG" },
    data: {
      image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800&auto=format&fit=crop",
    },
  });
  console.log("✅ Jordan image updated");
}

main().finally(() => getPrisma().$disconnect());
