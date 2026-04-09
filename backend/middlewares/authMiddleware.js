const { ClerkExpressRequireAuth } = require('@clerk/clerk-sdk-node');

const clerkMiddleware = ClerkExpressRequireAuth();

module.exports = { clerkMiddleware };
