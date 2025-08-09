const { PrismaClient } = require('@prisma/client');

let prisma;

if (!global.prisma) {
  console.log("cree una nueva");
  global.prisma = new PrismaClient();
}

prisma = global.prisma;

module.exports = prisma;