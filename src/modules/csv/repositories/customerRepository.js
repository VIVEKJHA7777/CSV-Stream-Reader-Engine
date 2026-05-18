import { prisma } from '../../../infrastructure/database/prisma.js';

export async function insertFeedBatch(feed){
  await prisma.feed.createMany({
    data: feed,

    skipDuplicates: true,
  });
}