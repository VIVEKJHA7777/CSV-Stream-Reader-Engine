-- CreateTable
CREATE TABLE "Feed" (
    "id" TEXT NOT NULL,
    "item_id" TEXT NOT NULL,
    "sku_id" TEXT NOT NULL,
    "product_name" TEXT NOT NULL,
    "brand_name" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "current_price" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Feed_pkey" PRIMARY KEY ("id")
);
